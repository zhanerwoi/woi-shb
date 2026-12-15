// WOI Worker v8 = v6 + әкімші (admin) рөлі. v6-дағы барлық аккаунт, сынып, прогресс өзгеріссіз қалады.
//   users.role = 'admin' болса: барлық сыныпты көреді, мұғалімдерді басқарады, /admin/* маршруттары ашылады.
//   Бұғаттау үшін users кестесіне disabled бағаны керек (woi-schema-v8.sql тек осы бір бағанды қосады).
//   Баған әлі жоқ болса да Worker жұмыс істей береді, тек «Бұғаттау» need_migration қайтарады.
//   Күндік статистика Алматы уақытымен (TZ_HOURS, әдепкі 5).
//
// WOI Worker v6: логин + құпиясөзбен кіру. Оқушыларды мұғалім тіркейді (логин мен құпиясөзді өзі енгізеді),
// оқушылар сол логинмен кіреді; кірмесе — қонақ режимі (серверге ештеңе жіберілмейді).
// Мұғалім аккаунтын тек иесі ашады: TEACHER_KEY құпия кілті арқылы (оқушыларға ешқандай код керек емес).
// Бұлттық прогресс, есептер журналы, кіру уақыты + Gemini көмекші (Cloudflare D1)
//
// Керек өзгерткіштер (Settings → Variables and Secrets):
//   TEACHER_KEY (Secret)      — мұғалім аккаунтын ашуға арналған құпия кілт (тек сізге керек)
//   GEMINI_KEY (Secret), MODEL (Text), ALLOWED_ORIGIN (Text)
//   DB — D1 базасының binding аты
//   SALT (Secret) — IP хэшіне; AI_DAILY_USER (әдепкі 60), AI_DAILY_ANON (әдепкі 10)
//   GOOGLE_CLIENT_ID енді керек емес (Google арқылы кіру алынды)
//   v6 іске қосудан БҰРЫН woi-schema-v6.sql базада орындалуы керек (users кестесіне login, pw_hash, pw_salt)
const MAX_STUDENTS = 100, MAX_CLASSES = 20, SESSION_DAYS = 30, CREATE_BATCH = 40;
const MAX_JOURNAL = 5000, EVENTS_PER_SYNC = 50, MAX_BLOB = 800000;
const ALPH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

const J = (o, s, c) => new Response(JSON.stringify(o), { status: s || 200, headers: { ...c, 'Content-Type': 'application/json' } });
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const clean = (x, n) => String(x == null ? '' : x).trim().replace(/\s+/g, ' ').slice(0, n);
const num = (x, max) => Math.max(0, Math.min(max, Math.floor(Number(x) || 0)));
const sha = async t => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
const newCode = () => 'GEO-' + [...crypto.getRandomValues(new Uint8Array(4))].map(x => ALPH[x % ALPH.length]).join('');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || 'null',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST,OPTIONS',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || origin !== env.ALLOWED_ORIGIN) return new Response('forbidden', { status: 403, headers: cors });
    let b;
    try { b = await req.json(); } catch { return new Response('bad', { status: 400, headers: cors }); }
    const p = new URL(req.url).pathname;
    try {
      if (p === '/' || p === '') return await ai(b, env, cors, req);
      if (!env.DB) return J({ error: 'no_db' }, 500, cors);
      if (p === '/auth/login') return await loginPw(b, env, cors, req);
      if (p === '/auth/teacher/register') return await teacherRegister(b, env, cors, req);
      const h = ROUTES[p];
      if (!h) return J({ error: 'not_found' }, 404, cors);
      const u = await authUser(b, env);
      if (!u) return J({ error: 'bad_session' }, 401, cors);
      if (p.startsWith('/teacher/') && u.role !== 'teacher' && u.role !== 'admin') return J({ error: 'not_teacher' }, 403, cors);
      if (p.startsWith('/admin/') && u.role !== 'admin') return J({ error: 'not_admin' }, 403, cors);
      return await h(b, env, cors, u);
    } catch (e) {
      return J({ error: 'server' }, 500, cors);
    }
  }
};

// ---------- Gemini көмекші ----------
const AI_USER_LIMIT = 60, AI_ANON_LIMIT = 10;
// күніне неше AI сұрауға болады: кірген оқушы — uid бойынша, кірмеген — IP хэші бойынша
async function aiGate(b, env, req) {
  if (!env.DB) return true;
  try {
    const day = new Date().toISOString().slice(0, 10);
    const u = b.session ? await authUser(b, env) : null;
    let who, limit;
    if (u) { who = 'u:' + u.id; limit = Number(env.AI_DAILY_USER) || AI_USER_LIMIT; }
    else { who = 'ip:' + (await sha((req.headers.get('CF-Connecting-IP') || '0') + (env.SALT || ''))).slice(0, 16); limit = Number(env.AI_DAILY_ANON) || AI_ANON_LIMIT; }
    const row = await env.DB.prepare('INSERT INTO ai_usage(day,who,n) VALUES(?,?,1) ON CONFLICT(day,who) DO UPDATE SET n=n+1 RETURNING n').bind(day, who).first();
    if (Math.random() < 0.02) await env.DB.prepare("DELETE FROM ai_usage WHERE day < date('now','-30 day')").run();
    return row.n <= limit;
  } catch (e) { return true; } // кесте әлі жоқ болса, сайт тоқтап қалмасын (алдымен схеманы орындаңыз)
}
async function ai(b, env, cors, req) {
  if (!(await aiGate(b, env, req))) return J({ text: '', error: 'limit' }, 429, cors);
  const system = String(b.system || '').slice(0, 4000);
  const msgs = (Array.isArray(b.messages) ? b.messages : []).slice(-12).map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.content || '').slice(0, 800) }]
  }));
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return new Response('bad', { status: 400, headers: cors });
  if (!env.GEMINI_KEY || !env.MODEL) return J({ text: '', error: 'no_config' }, 500, cors); // GEMINI_KEY немесе MODEL қойылмаған
  const model = encodeURIComponent(String(env.MODEL).trim().replace(/^models\//, '')); // 'models/' префиксі мен бос орындарды өздігінен тазалайды
  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent';
  const gem = cfg => fetch(url, {
    signal: AbortSignal.timeout(30000), // 30 секундта жауап келмесе, күтпей тоқтатамыз
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: msgs, ...(cfg ? { generationConfig: cfg } : {}) })
  });
  // жылдам жауап үшін «ойлануды» минимумға түсіреміз; модель бұл параметрді білмесе, жай сұраумен қайталаймыз
  let r;
  try {
    r = await gem({ thinkingConfig: { thinkingLevel: 'minimal' }, maxOutputTokens: 1500 });
    if (r.status === 400) r = await gem(null);
    else if (r.status === 503) r = await gem({ thinkingConfig: { thinkingLevel: 'minimal' }, maxOutputTokens: 1500 }); // Google бос емес болса, бір рет қайталаймыз
  } catch (e) { return J({ text: '', error: 'timeout' }, 504, cors); }
  if (!r.ok) { let m = ''; try { m = (await r.json()).error.message; } catch (e) {} return J({ text: '', error: 'gemini_' + r.status, detail: String(m).slice(0, 160) }, 502, cors); }
  const d = await r.json();
  return J({ text: d.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '' }, 200, cors);
}

// ---------- Құпиясөз (PBKDF2-SHA256) ----------
const LOGIN_RE = /^[a-z0-9][a-z0-9._-]{2,29}$/;
const FAIL_IP = 10, FAIL_LOGIN = 40; // күніне қате әрекет шегі: (логин+IP) және логин бойынша
const normLogin = x => String(x == null ? '' : x).trim().toLowerCase();
const goodPw = p => typeof p === 'string' && p.length >= 6 && p.length <= 100;
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
async function pwHash(pw, saltHex) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const salt = Uint8Array.from(saltHex.match(/../g).map(h => parseInt(h, 16)));
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, key, 256));
}
async function failKeys(req, env, login) {
  const ip = (await sha((req.headers.get('CF-Connecting-IP') || '0') + (env.SALT || ''))).slice(0, 12);
  const lg = (await sha('l:' + login)).slice(0, 12);
  return ['lf:' + ip + lg, 'lg:' + lg];
}
async function failLocked(env, keys) {
  try {
    const day = new Date().toISOString().slice(0, 10);
    const { results } = await env.DB.prepare('SELECT who, n FROM ai_usage WHERE day=? AND who IN (?,?)').bind(day, keys[0], keys[1]).all();
    const n = Object.fromEntries(results.map(r => [r.who, r.n]));
    return (n[keys[0]] || 0) >= FAIL_IP || (n[keys[1]] || 0) >= FAIL_LOGIN;
  } catch (e) { return false; }
}
async function failAdd(env, keys) {
  try {
    const day = new Date().toISOString().slice(0, 10);
    await env.DB.batch(keys.map(k => env.DB.prepare('INSERT INTO ai_usage(day,who,n) VALUES(?,?,1) ON CONFLICT(day,who) DO UPDATE SET n=n+1').bind(day, k)));
  } catch (e) { /* кесте жоқ болса, шек жұмыс істемейді, бірақ сайт тоқтамайды */ }
}
async function startSession(env, u, cors) {
  const now = Date.now(), session = rnd(24);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM auth_sessions WHERE exp<?').bind(now),
    env.DB.prepare('UPDATE users SET last_login=? WHERE id=?').bind(now, u.id),
    env.DB.prepare('INSERT INTO auth_sessions(token_hash,uid,exp) VALUES(?,?,?)').bind(await sha(session), u.id, now + SESSION_DAYS * 864e5)
  ]);
  return J({ session, user: await userView(env, u) }, 200, cors);
}
// ---------- Кіру ----------
async function loginPw(b, env, cors, req) {
  const login = normLogin(b.login), pw = String(b.password == null ? '' : b.password);
  if (!login || login.length > 40 || !pw || pw.length > 100) return J({ error: 'bad_login' }, 401, cors);
  const keys = await failKeys(req, env, login);
  if (await failLocked(env, keys)) return J({ error: 'locked' }, 429, cors);
  const u = await env.DB.prepare('SELECT * FROM users WHERE login=?').bind(login).first();
  const h = await pwHash(pw, u && u.pw_salt ? u.pw_salt : '00'.repeat(16)); // логин жоқ болса да уақыт бірдей кетеді
  if (!u || !u.pw_hash || !same(h, u.pw_hash)) { await failAdd(env, keys); return J({ error: 'bad_login' }, 401, cors); }
  if (u.disabled) return J({ error: 'disabled' }, 403, cors); // әкімші бұғаттаған аккаунт
  return await startSession(env, u, cors);
}
// мұғалім аккаунтын ашу: тек TEACHER_KEY білетін адам
async function teacherRegister(b, env, cors, req) {
  const login = normLogin(b.login), pw = String(b.password == null ? '' : b.password), name = clean(b.name, 60);
  const keys = await failKeys(req, env, 'teacher-register');
  if (await failLocked(env, keys)) return J({ error: 'locked' }, 429, cors);
  if (!env.TEACHER_KEY || !same(String(b.key || ''), env.TEACHER_KEY)) { await failAdd(env, keys); return J({ error: 'bad_key' }, 401, cors); }
  if (!LOGIN_RE.test(login) || !goodPw(pw) || name.length < 2) return J({ error: 'bad_input' }, 400, cors);
  if (await env.DB.prepare('SELECT 1 AS x FROM users WHERE login=?').bind(login).first()) return J({ error: 'login_taken' }, 409, cors);
  const [st, id] = await userInsert(env, 'teacher', login, name, pw, 0);
  await st.run();
  return await startSession(env, await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(id).first(), cors);
}
async function userInsert(env, role, login, name, pw, grade) {
  const id = rnd(8), salt = rnd(16), h = await pwHash(pw, salt);
  return [env.DB.prepare('INSERT INTO users(id,gsub,email,name,picture,role,created_at,last_login,login,pw_hash,pw_salt,grade) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)')
    .bind(id, 'x:' + id, login + '@woi.local', name, '', role, Date.now(), 0, login, h, salt, grade || 0), id];
}
async function authUser(b, env) {
  const now = Date.now();
  const u = await env.DB.prepare('SELECT u.* FROM auth_sessions s JOIN users u ON u.id=s.uid WHERE s.token_hash=? AND s.exp>?')
    .bind(await sha(String(b.session || '')), now).first();
  return u && !u.disabled ? u : null; // disabled бағаны жоқ болса, мәні undefined: бәрі бұрынғыдай
}
async function userView(env, u) {
  const c = await env.DB.prepare('SELECT c.code, c.name, t.name AS teacher FROM class_members m JOIN classrooms c ON c.code=m.code JOIN users t ON t.id=c.teacher_uid WHERE m.uid=?').bind(u.id).first();
  return { id: u.id, login: u.login, name: u.name, role: u.role, grade: u.grade, cls: c ? { name: c.name, teacher: c.teacher } : null };
}

// ---------- Оқушы / жалпы ----------
async function me(b, env, cors, u) {
  await env.DB.prepare('UPDATE auth_sessions SET exp=? WHERE token_hash=?').bind(Date.now() + SESSION_DAYS * 864e5, await sha(String(b.session))).run();
  return J({ user: await userView(env, u) }, 200, cors);
}
async function meUpdate(b, env, cors, u) {
  const name = b.name == null ? u.name : clean(b.name, 60);
  const grade = b.grade == null ? u.grade : num(b.grade, 11);
  if (name.length < 2) return J({ error: 'bad_input' }, 400, cors);
  await env.DB.prepare('UPDATE users SET name=?, grade=? WHERE id=?').bind(name, grade, u.id).run();
  return J({ user: await userView(env, { ...u, name, grade }) }, 200, cors);
}
async function progressGet(b, env, cors, u) {
  const r = await env.DB.prepare('SELECT blob, updated FROM user_progress WHERE uid=?').bind(u.id).first();
  return J(r ? { blob: r.blob, updated: r.updated } : { blob: null, updated: 0 }, 200, cors);
}
async function progressPut(b, env, cors, u) {
  const blob = typeof b.blob === 'string' ? b.blob : '';
  if (!blob || blob.length > MAX_BLOB) return J({ error: 'too_big' }, 413, cors);
  const upd = num(b.updated, 9e15) || Date.now();
  await env.DB.prepare('INSERT INTO user_progress(uid,blob,updated) VALUES(?,?,?) ON CONFLICT(uid) DO UPDATE SET blob=excluded.blob, updated=excluded.updated WHERE excluded.updated>=user_progress.updated')
    .bind(u.id, blob, upd).run();
  const r = await env.DB.prepare('SELECT updated FROM user_progress WHERE uid=?').bind(u.id).first();
  return J({ updated: r.updated }, 200, cors);
}
// прогресс қорытындысы + есептер журналы
async function meSync(b, env, cors, u) {
  const topics = {};
  if (b.topics && typeof b.topics === 'object') {
    for (const k of Object.keys(b.topics).slice(0, 40)) {
      const t = b.topics[k] || {};
      topics[clean(k, 40)] = { s: num(t.s, 100000), c: num(t.c, 100000) };
    }
  }
  const tj = JSON.stringify(topics);
  if (tj.length > 4000) return J({ error: 'too_big' }, 413, cors);
  const now = Date.now();
  const stmts = [env.DB.prepare('UPDATE users SET solved=?, correct=?, topics=?, last_active=? WHERE id=?')
    .bind(num(b.solved, 1e6), num(b.correct, 1e6), tj, now, u.id)];
  const evs = Array.isArray(b.events) ? b.events.slice(0, EVENTS_PER_SYNC) : [];
  if (evs.length) {
    const cnt = await env.DB.prepare('SELECT COUNT(*) AS n FROM journal WHERE uid=?').bind(u.id).first();
    let room = MAX_JOURNAL - cnt.n;
    for (const e of evs) {
      if (room <= 0) break;
      const eid = clean(e && e.eid, 40);
      if (!eid) continue;
      const ts = Math.floor(Math.min(now, Math.max(now - 400 * 864e5, Number(e.ts) || now)));
      stmts.push(env.DB.prepare('INSERT OR IGNORE INTO journal(uid,eid,ts,kind,ref,title,q,lv,ok,ans,cor,ms,hints) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)')
        .bind(u.id, eid, ts, e.k === 'b' ? 'b' : 't', clean(e.ref, 60), clean(e.t, 60), clean(e.q, 200), num(e.lv, 9), e.ok ? 1 : 0,
          clean(e.ans, 80), clean(e.cor, 80), num(e.ms, 36e5), num(e.h, 9)));
      room--;
    }
  }
  await env.DB.batch(stmts);
  return J({ ok: true }, 200, cors);
}
// кіру уақытын есептеу (бет ашық және көрінетін кезде 60 сек сайын) + ашылған сабақ
async function mePing(b, env, cors, u) {
  const vid = clean(b.vid, 40), now = Date.now();
  if (!vid) return J({ error: 'bad_input' }, 400, cors);
  const v = await env.DB.prepare('SELECT uid, last FROM visits WHERE id=?').bind(vid).first();
  if (v && v.uid !== u.id) return J({ error: 'bad_input' }, 400, cors);
  const stmts = [];
  if (!v) stmts.push(env.DB.prepare('INSERT INTO visits(id,uid,started,last,active,pings) VALUES(?,?,?,?,0,1)').bind(vid, u.id, now, now));
  else if (now - v.last >= 20000) stmts.push(env.DB.prepare('UPDATE visits SET active=active+?, last=?, pings=pings+1 WHERE id=?').bind(Math.min(now - v.last, 120000), now, vid));
  const lesson = num(b.lesson, 99);
  if (lesson) stmts.push(env.DB.prepare('INSERT INTO lesson_views(uid,lesson,first_ts,last_ts,n) VALUES(?,?,?,?,1) ON CONFLICT(uid,lesson) DO UPDATE SET last_ts=excluded.last_ts, n=n+1').bind(u.id, lesson, now, now));
  stmts.push(env.DB.prepare('UPDATE users SET last_active=? WHERE id=?').bind(now, u.id));
  await env.DB.batch(stmts);
  return J({ ok: true }, 200, cors);
}
// аккаунтты және барлық деректі өшіру
async function meDelete(b, env, cors, u) {
  if (b.confirm !== true) return J({ error: 'bad_input' }, 400, cors);
  const stmts = [];
  if (u.role === 'admin' && await lastAdmin(env, u.id)) return J({ error: 'last_admin' }, 409, cors);
  if (u.role === 'teacher' || u.role === 'admin') {
    stmts.push(env.DB.prepare('DELETE FROM class_members WHERE code IN (SELECT code FROM classrooms WHERE teacher_uid=?)').bind(u.id));
    stmts.push(env.DB.prepare('DELETE FROM classrooms WHERE teacher_uid=?').bind(u.id));
  }
  for (const t of ['class_members', 'user_progress', 'journal', 'visits', 'lesson_views', 'auth_sessions']) stmts.push(env.DB.prepare('DELETE FROM ' + t + ' WHERE uid=?').bind(u.id));
  stmts.push(env.DB.prepare('DELETE FROM users WHERE id=?').bind(u.id));
  await env.DB.batch(stmts);
  return J({ ok: true }, 200, cors);
}

// ---------- Мұғалім ----------
// әкімші кез келген сыныпты ашады, мұғалім тек өзінікін
const ownClass = (env, u, code) => u.role === 'admin'
  ? env.DB.prepare('SELECT * FROM classrooms WHERE code=?').bind(clean(code, 12).toUpperCase()).first()
  : env.DB.prepare('SELECT * FROM classrooms WHERE code=? AND teacher_uid=?').bind(clean(code, 12).toUpperCase(), u.id).first();

async function tClasses(b, env, cors, u) {
  const sel = 'SELECT c.code, c.name, c.archived, c.teacher_uid AS teacher_id, t.name AS teacher_name, (SELECT COUNT(*) FROM class_members m WHERE m.code=c.code) AS students FROM classrooms c LEFT JOIN users t ON t.id=c.teacher_uid';
  const { results } = u.role === 'admin'
    ? await env.DB.prepare(sel + ' ORDER BY c.archived, (c.teacher_uid=?) DESC, t.name, c.created_at DESC').bind(u.id).all()
    : await env.DB.prepare(sel + ' WHERE c.teacher_uid=? ORDER BY c.archived, c.created_at DESC').bind(u.id).all();
  return J({ classes: results }, 200, cors);
}
async function tClassCreate(b, env, cors, u) {
  const name = clean(b.name, 40);
  if (!name) return J({ error: 'bad_input' }, 400, cors);
  const cnt = await env.DB.prepare('SELECT COUNT(*) AS n FROM classrooms WHERE teacher_uid=?').bind(u.id).first();
  if (cnt.n >= MAX_CLASSES) return J({ error: 'too_many_classes' }, 409, cors);
  for (let i = 0; i < 6; i++) {
    const code = newCode();
    try {
      await env.DB.prepare('INSERT INTO classrooms(code,name,teacher_uid,created_at) VALUES(?,?,?,?)').bind(code, name, u.id, Date.now()).run();
      return J({ code, name }, 200, cors);
    } catch (e) { /* код қайталанса, жаңасын жасаймыз */ }
  }
  return J({ error: 'server' }, 500, cors);
}
async function tClassReport(b, env, cors, u) {
  const cl = await ownClass(env, u, b.code);
  if (!cl) return J({ error: 'no_class' }, 404, cors);
  const wk = Date.now() - 7 * 864e5, IN = '(SELECT uid FROM class_members WHERE code=?)';
  const mem = await env.DB.prepare('SELECT u.id, u.name, u.login, u.grade, u.solved, u.correct, u.topics, u.last_active, u.last_login FROM class_members m JOIN users u ON u.id=m.uid WHERE m.code=? ORDER BY u.name').bind(cl.code).all();
  const jr = await env.DB.prepare("SELECT uid, SUM(CASE WHEN kind='b' THEN 1 ELSE 0 END) AS bank_n, COUNT(DISTINCT CASE WHEN kind='b' AND ok=1 THEN ref END) AS bank_ok, COUNT(*) AS att, SUM(CASE WHEN ts>=? THEN 1 ELSE 0 END) AS att7, SUM(CASE WHEN ok=0 THEN 1 ELSE 0 END) AS wrong FROM journal WHERE uid IN " + IN + ' GROUP BY uid').bind(wk, cl.code).all();
  const vs = await env.DB.prepare('SELECT uid, COUNT(*) AS n, SUM(active) AS tot, SUM(CASE WHEN started>=? THEN active ELSE 0 END) AS wk FROM visits WHERE uid IN ' + IN + ' GROUP BY uid').bind(wk, cl.code).all();
  const ls = await env.DB.prepare('SELECT uid, lesson FROM lesson_views WHERE uid IN ' + IN + ' ORDER BY lesson').bind(cl.code).all();
  const by = (rows, k = 'uid') => Object.fromEntries(rows.map(r => [r[k], r]));
  const J1 = by(jr.results), V1 = by(vs.results), L1 = {};
  for (const r of ls.results) (L1[r.uid] = L1[r.uid] || []).push(r.lesson);
  const students = mem.results.map(s => {
    const j = J1[s.id] || {}, v = V1[s.id] || {};
    return {
      ...s, topics: JSON.parse(s.topics || '{}'),
      bank_n: j.bank_n || 0, bank_ok: j.bank_ok || 0, att: j.att || 0, att7: j.att7 || 0, wrong: j.wrong || 0,
      visits: v.n || 0, active_ms: v.tot || 0, active_ms7: v.wk || 0, lessons: L1[s.id] || []
    };
  });
  return J({ code: cl.code, name: cl.name, archived: cl.archived, students }, 200, cors);
}
async function tArchive(b, env, cors, u) {
  const cl = await ownClass(env, u, b.code);
  if (!cl) return J({ error: 'no_class' }, 404, cors);
  await env.DB.prepare('UPDATE classrooms SET archived=? WHERE code=?').bind(b.archived ? 1 : 0, cl.code).run();
  return J({ ok: true }, 200, cors);
}
// есептер журналы: қай есепті қашан, қандай жауап, қанша уақыт
async function tAttempts(b, env, cors, u) {
  const cl = await ownClass(env, u, b.code);
  if (!cl) return J({ error: 'no_class' }, 404, cors);
  const limit = Math.max(1, Math.min(5000, Math.floor(Number(b.limit)) || 100));
  let sql = 'SELECT j.uid, s.name, j.ts, j.kind, j.ref, j.title, j.q, j.lv, j.ok, j.ans, j.cor, j.ms, j.hints FROM journal j JOIN class_members m ON m.uid=j.uid JOIN users s ON s.id=j.uid WHERE m.code=?';
  const args = [cl.code];
  if (b.uid) { sql += ' AND j.uid=?'; args.push(clean(b.uid, 32)); }
  if (b.before) { sql += ' AND j.ts<?'; args.push(num(b.before, 9e15)); }
  sql += ' ORDER BY j.ts DESC LIMIT ?'; args.push(limit);
  const { results } = await env.DB.prepare(sql).bind(...args).all();
  return J({ attempts: results }, 200, cors);
}
// оқушының соңғы кірулері
async function tVisits(b, env, cors, u) {
  const cl = await ownClass(env, u, b.code);
  if (!cl) return J({ error: 'no_class' }, 404, cors);
  const { results } = await env.DB.prepare('SELECT v.started, v.last, v.active FROM visits v JOIN class_members m ON m.uid=v.uid WHERE m.code=? AND v.uid=? ORDER BY v.started DESC LIMIT 30').bind(cl.code, clean(b.uid, 32)).all();
  return J({ visits: results }, 200, cors);
}

// ---------- Оқушы аккаунттарын мұғалім басқарады ----------
const ownStudent = (env, u, uid) => u.role === 'admin'
  ? env.DB.prepare("SELECT * FROM users WHERE id=? AND role='student'").bind(clean(uid, 32)).first()
  : env.DB.prepare("SELECT s.* FROM users s JOIN class_members m ON m.uid=s.id JOIN classrooms c ON c.code=m.code WHERE s.id=? AND c.teacher_uid=? AND s.role='student'").bind(clean(uid, 32), u.id).first();
const wipeUser = (env, uid) => [...['class_members', 'user_progress', 'journal', 'visits', 'lesson_views', 'auth_sessions'].map(t => env.DB.prepare('DELETE FROM ' + t + ' WHERE uid=?').bind(uid)), env.DB.prepare('DELETE FROM users WHERE id=?').bind(uid)];
// students: [{name, login, password, grade?}] — мұғалім логин мен құпиясөзді өзі енгізеді
async function tStudentCreate(b, env, cors, u) {
  const cl = await ownClass(env, u, b.code);
  if (!cl) return J({ error: 'no_class' }, 404, cors);
  const rows = Array.isArray(b.students) ? b.students.slice(0, CREATE_BATCH) : [];
  if (!rows.length) return J({ error: 'bad_input' }, 400, cors);
  const cnt = await env.DB.prepare('SELECT COUNT(*) AS n FROM class_members WHERE code=?').bind(cl.code).first();
  let room = MAX_STUDENTS - cnt.n;
  const out = { created: [], errors: [] }, seen = new Set();
  for (const r of rows) {
    const name = clean(r && r.name, 60), login = normLogin(r && r.login), pw = String(r && r.password != null ? r.password : '');
    if (name.length < 2 || !LOGIN_RE.test(login)) { out.errors.push({ login, error: 'bad_input' }); continue; }
    if (!goodPw(pw)) { out.errors.push({ login, error: 'bad_password' }); continue; }
    if (seen.has(login) || await env.DB.prepare('SELECT 1 AS x FROM users WHERE login=?').bind(login).first()) { out.errors.push({ login, error: 'login_taken' }); continue; }
    if (room <= 0) { out.errors.push({ login, error: 'class_full' }); continue; }
    const [st, id] = await userInsert(env, 'student', login, name, pw, num(r && r.grade, 11));
    await env.DB.batch([st, env.DB.prepare('INSERT INTO class_members(uid,code,joined_at) VALUES(?,?,?)').bind(id, cl.code, Date.now())]);
    seen.add(login); room--; out.created.push({ id, login, name });
  }
  return J(out, 200, cors);
}
async function tStudentReset(b, env, cors, u) {
  const s = await ownStudent(env, u, b.uid);
  if (!s) return J({ error: 'no_student' }, 404, cors);
  const pw = String(b.password == null ? '' : b.password);
  if (!goodPw(pw)) return J({ error: 'bad_input' }, 400, cors);
  const salt = rnd(16);
  await env.DB.batch([
    env.DB.prepare('UPDATE users SET pw_hash=?, pw_salt=? WHERE id=?').bind(await pwHash(pw, salt), salt, s.id),
    env.DB.prepare('DELETE FROM auth_sessions WHERE uid=?').bind(s.id)
  ]);
  return J({ ok: true }, 200, cors);
}
async function tStudentDelete(b, env, cors, u) {
  const s = await ownStudent(env, u, b.uid);
  if (!s) return J({ error: 'no_student' }, 404, cors);
  await env.DB.batch(wipeUser(env, s.id));
  return J({ ok: true }, 200, cors);
}
async function tClassDelete(b, env, cors, u) {
  const cl = await ownClass(env, u, b.code);
  if (!cl) return J({ error: 'no_class' }, 404, cors);
  const { results } = await env.DB.prepare('SELECT uid FROM class_members WHERE code=?').bind(cl.code).all();
  for (let i = 0; i < results.length; i += 10) await env.DB.batch(results.slice(i, i + 10).flatMap(r => wipeUser(env, r.uid)));
  await env.DB.prepare('DELETE FROM classrooms WHERE code=?').bind(cl.code).run();
  return J({ ok: true }, 200, cors);
}
// оқушы өз құпиясөзін ауыстырады
async function mePassword(b, env, cors, u) {
  const pw = String(b.password == null ? '' : b.password);
  if (!goodPw(pw)) return J({ error: 'bad_input' }, 400, cors);
  const h = await pwHash(String(b.old == null ? '' : b.old).slice(0, 100), u.pw_salt || '00'.repeat(16));
  if (!u.pw_hash || !same(h, u.pw_hash)) return J({ error: 'bad_login' }, 401, cors);
  const salt = rnd(16);
  await env.DB.prepare('UPDATE users SET pw_hash=?, pw_salt=? WHERE id=?').bind(await pwHash(pw, salt), salt, u.id).run();
  return J({ ok: true }, 200, cors);
}

const ROUTES = {
  '/me': me, '/me/update': meUpdate, '/me/password': mePassword,
  '/me/progress/get': progressGet, '/me/progress/put': progressPut,
  '/me/sync': meSync, '/me/ping': mePing, '/me/delete': meDelete,
  '/teacher/classes': tClasses, '/teacher/class/create': tClassCreate, '/teacher/class/report': tClassReport,
  '/teacher/class/archive': tArchive, '/teacher/class/delete': tClassDelete,
  '/teacher/student/create': tStudentCreate, '/teacher/student/reset': tStudentReset, '/teacher/student/delete': tStudentDelete,
  '/teacher/attempts': tAttempts, '/teacher/visits': tVisits,
  '/admin/overview': aOverview, '/admin/users': aUsers, '/admin/students': aStudents,
  '/admin/user/create': aUserCreate, '/admin/user/reset': aUserReset, '/admin/user/update': aUserUpdate,
  '/admin/user/delete': aUserDelete, '/admin/class/assign': aClassAssign
};

// ---------- Әкімші (admin) ----------
const STAFF = "role IN ('teacher','admin')";
// белсенді (бұғатталмаған) басқа әкімші жоқ па
async function lastAdmin(env, uid) {
  const { results } = await env.DB.prepare("SELECT * FROM users WHERE role='admin' AND id<>?").bind(uid).all();
  return !results.some(x => !x.disabled);
}
const staffById = (env, uid) => env.DB.prepare('SELECT * FROM users WHERE id=? AND ' + STAFF).bind(clean(uid, 32)).first();
const dayExpr = (col, env) => "date(" + col + "/1000,'unixepoch','" + (Number(env.TZ_HOURS) || 5) + " hours')";

async function aOverview(b, env, cors, u) {
  const now = Date.now(), wk = now - 7 * 864e5, d14 = now - 14 * 864e5;
  const c = await env.DB.prepare("SELECT (SELECT COUNT(*) FROM users WHERE role='student') AS students, (SELECT COUNT(*) FROM users WHERE " + STAFF + ") AS teachers, (SELECT COUNT(*) FROM classrooms WHERE archived=0) AS classes, (SELECT COUNT(*) FROM users WHERE role='student' AND last_active>=?) AS active7").bind(wk).first();
  const a = await env.DB.prepare('SELECT COUNT(*) AS n, SUM(ok) AS ok FROM journal WHERE ts>=?').bind(wk).first();
  const days = await env.DB.prepare('SELECT d AS day, COUNT(DISTINCT uid) AS users FROM (SELECT uid, ' + dayExpr('ts', env) + ' AS d FROM journal WHERE ts>=? UNION ALL SELECT uid, ' + dayExpr('started', env) + ' AS d FROM visits WHERE started>=?) GROUP BY d ORDER BY d').bind(d14, d14).all();
  const top = await env.DB.prepare('SELECT c.code, c.name, t.name AS teacher_name, COUNT(*) AS n FROM journal j JOIN class_members m ON m.uid=j.uid JOIN classrooms c ON c.code=m.code LEFT JOIN users t ON t.id=c.teacher_uid WHERE j.ts>=? GROUP BY c.code ORDER BY n DESC LIMIT 5').bind(wk).all();
  return J({ ...c, attempts7: a.n || 0, correct7: a.ok || 0, days: days.results, top: top.results }, 200, cors);
}
// мұғалімдер мен әкімшілер тізімі
async function aUsers(b, env, cors, u) {
  const { results } = await env.DB.prepare('SELECT u.*, (SELECT COUNT(*) FROM classrooms c WHERE c.teacher_uid=u.id) AS classes, (SELECT COUNT(*) FROM class_members m JOIN classrooms c ON c.code=m.code WHERE c.teacher_uid=u.id) AS students FROM users u WHERE ' + STAFF + ' ORDER BY (u.role=\'admin\') DESC, u.name').all();
  return J({ users: results.map(x => ({ id: x.id, name: x.name, login: x.login, role: x.role, disabled: x.disabled ? 1 : 0, classes: x.classes, students: x.students, created_at: x.created_at, last_login: x.last_login })) }, 200, cors);
}
// барлық оқушыны аты/логині бойынша іздеу (ең көбі 200)
async function aStudents(b, env, cors, u) {
  const q = clean(b.q, 40).toLowerCase();
  let sql = "SELECT s.id, s.name, s.login, s.grade, s.solved, s.correct, s.last_active, s.last_login, c.code AS class_code, c.name AS class_name, t.name AS teacher_name FROM users s LEFT JOIN class_members m ON m.uid=s.id LEFT JOIN classrooms c ON c.code=m.code LEFT JOIN users t ON t.id=c.teacher_uid WHERE s.role='student'";
  sql += ' ORDER BY s.last_active DESC, s.name LIMIT 5000';
  const { results } = await env.DB.prepare(sql).all();
  // SQLite lower() кирилл әріптерін білмейді, сондықтан іздеу JS-те
  const hit = q ? results.filter(s => String(s.name || '').toLowerCase().includes(q) || String(s.login || '').includes(q)) : results;
  return J({ students: hit.slice(0, 200) }, 200, cors);
}
// жаңа мұғалім немесе әкімші (TEACHER_KEY керек емес)
async function aUserCreate(b, env, cors, u) {
  const login = normLogin(b.login), pw = String(b.password == null ? '' : b.password), name = clean(b.name, 60);
  const role = b.role === 'admin' ? 'admin' : 'teacher';
  if (!LOGIN_RE.test(login) || !goodPw(pw) || name.length < 2) return J({ error: 'bad_input' }, 400, cors);
  if (await env.DB.prepare('SELECT 1 AS x FROM users WHERE login=?').bind(login).first()) return J({ error: 'login_taken' }, 409, cors);
  const [st, id] = await userInsert(env, role, login, name, pw, 0);
  await st.run();
  return J({ id, login, name, role }, 200, cors);
}
async function aUserReset(b, env, cors, u) {
  const s = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(clean(b.uid, 32)).first();
  if (!s) return J({ error: 'no_user' }, 404, cors);
  if (s.id === u.id) return J({ error: 'self' }, 400, cors); // өз құпиясөзі Профиль бетінде ауыстырылады
  const pw = String(b.password == null ? '' : b.password);
  if (!goodPw(pw)) return J({ error: 'bad_input' }, 400, cors);
  const salt = rnd(16);
  await env.DB.batch([
    env.DB.prepare('UPDATE users SET pw_hash=?, pw_salt=? WHERE id=?').bind(await pwHash(pw, salt), salt, s.id),
    env.DB.prepare('DELETE FROM auth_sessions WHERE uid=?').bind(s.id)
  ]);
  return J({ ok: true }, 200, cors);
}
// {uid, disabled?, role?('teacher'|'admin'), name?}
async function aUserUpdate(b, env, cors, u) {
  const s = await staffById(env, b.uid);
  if (!s) return J({ error: 'no_user' }, 404, cors);
  if (s.id === u.id && (b.disabled != null || b.role != null)) return J({ error: 'self' }, 400, cors);
  const sets = [], args = [], stmts = [];
  if (b.name != null) { const n = clean(b.name, 60); if (n.length < 2) return J({ error: 'bad_input' }, 400, cors); sets.push('name=?'); args.push(n); }
  if (b.role != null) {
    const r = b.role === 'admin' ? 'admin' : 'teacher';
    if (s.role === 'admin' && r !== 'admin' && await lastAdmin(env, s.id)) return J({ error: 'last_admin' }, 409, cors);
    sets.push('role=?'); args.push(r);
  }
  if (b.disabled != null) {
    if (!('disabled' in s)) return J({ error: 'need_migration' }, 409, cors);
    const d = b.disabled ? 1 : 0;
    if (d && s.role === 'admin' && await lastAdmin(env, s.id)) return J({ error: 'last_admin' }, 409, cors);
    sets.push('disabled=?'); args.push(d);
    if (d) stmts.push(env.DB.prepare('DELETE FROM auth_sessions WHERE uid=?').bind(s.id));
  }
  if (!sets.length) return J({ error: 'bad_input' }, 400, cors);
  await env.DB.batch([env.DB.prepare('UPDATE users SET ' + sets.join(', ') + ' WHERE id=?').bind(...args, s.id), ...stmts]);
  return J({ ok: true }, 200, cors);
}
// мұғалімді өшіру: сыныптары (оқушыларымен бірге) басқа мұғалімге беріледі, оқушылар өшпейді
async function aUserDelete(b, env, cors, u) {
  const s = await staffById(env, b.uid);
  if (!s) return J({ error: 'no_user' }, 404, cors);
  if (s.id === u.id) return J({ error: 'self' }, 400, cors);
  if (s.role === 'admin' && await lastAdmin(env, s.id)) return J({ error: 'last_admin' }, 409, cors);
  const cnt = await env.DB.prepare('SELECT COUNT(*) AS n FROM classrooms WHERE teacher_uid=?').bind(s.id).first();
  const stmts = [];
  if (cnt.n) {
    const to = b.transfer ? await staffById(env, b.transfer) : null;
    if (!to || to.id === s.id || to.disabled) return J({ error: 'need_transfer' }, 409, cors);
    stmts.push(env.DB.prepare('UPDATE classrooms SET teacher_uid=? WHERE teacher_uid=?').bind(to.id, s.id));
  }
  await env.DB.batch([...stmts, ...wipeUser(env, s.id)]);
  return J({ ok: true }, 200, cors);
}
async function aClassAssign(b, env, cors, u) {
  const cl = await env.DB.prepare('SELECT * FROM classrooms WHERE code=?').bind(clean(b.code, 12).toUpperCase()).first();
  if (!cl) return J({ error: 'no_class' }, 404, cors);
  const to = await staffById(env, b.teacher_id);
  if (!to || to.disabled) return J({ error: 'no_user' }, 404, cors);
  await env.DB.prepare('UPDATE classrooms SET teacher_uid=? WHERE code=?').bind(to.id, cl.code).run();
  return J({ ok: true }, 200, cors);
}

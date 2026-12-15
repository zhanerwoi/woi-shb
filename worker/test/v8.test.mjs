import { DatabaseSync } from 'node:sqlite';
const SCHEMA = `CREATE TABLE users (id TEXT PRIMARY KEY, gsub TEXT NOT NULL UNIQUE, email TEXT NOT NULL, name TEXT NOT NULL, picture TEXT NOT NULL DEFAULT '', role TEXT NOT NULL DEFAULT 'student', grade INTEGER NOT NULL DEFAULT 0, solved INTEGER NOT NULL DEFAULT 0, correct INTEGER NOT NULL DEFAULT 0, topics TEXT NOT NULL DEFAULT '{}', created_at INTEGER NOT NULL, last_login INTEGER NOT NULL, last_active INTEGER NOT NULL DEFAULT 0 , login TEXT, pw_hash TEXT, pw_salt TEXT);
CREATE UNIQUE INDEX idx_users_login ON users(login) WHERE login IS NOT NULL;
CREATE TABLE auth_sessions (token_hash TEXT PRIMARY KEY, uid TEXT NOT NULL, exp INTEGER NOT NULL);
CREATE TABLE classrooms (code TEXT PRIMARY KEY, name TEXT NOT NULL, teacher_uid TEXT NOT NULL, archived INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL);
CREATE TABLE class_members (uid TEXT PRIMARY KEY, code TEXT NOT NULL, joined_at INTEGER NOT NULL);
CREATE TABLE user_progress (uid TEXT PRIMARY KEY, blob TEXT NOT NULL, updated INTEGER NOT NULL);
CREATE TABLE journal (id INTEGER PRIMARY KEY AUTOINCREMENT, uid TEXT NOT NULL, eid TEXT NOT NULL, ts INTEGER NOT NULL, kind TEXT NOT NULL, ref TEXT NOT NULL DEFAULT '', title TEXT NOT NULL DEFAULT '', q TEXT NOT NULL DEFAULT '', lv INTEGER NOT NULL DEFAULT 0, ok INTEGER NOT NULL DEFAULT 0, ans TEXT NOT NULL DEFAULT '', cor TEXT NOT NULL DEFAULT '', ms INTEGER NOT NULL DEFAULT 0, hints INTEGER NOT NULL DEFAULT 0);
CREATE UNIQUE INDEX idx_journal_eid ON journal(uid, eid);
CREATE TABLE visits (id TEXT PRIMARY KEY, uid TEXT NOT NULL, started INTEGER NOT NULL, last INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 0, pings INTEGER NOT NULL DEFAULT 1);
CREATE TABLE lesson_views (uid TEXT NOT NULL, lesson INTEGER NOT NULL, first_ts INTEGER NOT NULL, last_ts INTEGER NOT NULL, n INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (uid, lesson));`;
function mkDB(){const db=new DatabaseSync(':memory:');db.exec(SCHEMA);
 const st=(sql,args=[])=>({bind:(...a)=>st(sql,a),first:async()=>db.prepare(sql).get(...args)??null,all:async()=>({results:db.prepare(sql).all(...args)}),run:async()=>{db.prepare(sql).run(...args);return{}},_x(){const s=db.prepare(sql);return /^\s*(SELECT|INSERT.*RETURNING)/i.test(sql)?s.all(...args):s.run(...args)}});
 return {raw:db,prepare:sql=>st(sql),batch:async a=>{db.exec('BEGIN');try{const r=a.map(x=>x._x());db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}}}}
const O='https://zhanerwoi.github.io';
async function run(file){
 const W=(await import(file)).default, DB=mkDB(), env={DB,ALLOWED_ORIGIN:O,TEACHER_KEY:'tk'};
 const call=async(p,b)=>{const r=await W.fetch(new Request('https://w.dev'+p,{method:'POST',headers:{Origin:O,'Content-Type':'application/json'},body:JSON.stringify(b)}),env);return {s:r.status,d:await r.json().catch(()=>null)}};
 return {call,DB,env};
}
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
// 1) v6 creates data, then v8 runs on the same DB (simulates deploy)
const v6=await run('../woi-worker-v6.js');
const T=[];for(const [l,n] of [['zhanerkeberik','Жанерке Берік'],['serikmarzhan','Маржан Серік'],['shalkaraknur','Ақнұр Шалқар']]){const r=await v6.call('/auth/teacher/register',{key:'tk',login:l,password:'secret1',name:n});T.push(r.d)}
ok(T.every(x=>x&&x.session),'v6 teachers registered');
const c1=await v6.call('/teacher/class/create',{session:T[0].session,name:'11A'});const c2=await v6.call('/teacher/class/create',{session:T[1].session,name:'10B'});
await v6.call('/teacher/student/create',{session:T[1].session,code:c2.d.code,students:[{name:'Оқушы Бір',login:'oqushy1',password:'secret1'}]});
const sl=await v6.call('/auth/login',{login:'oqushy1',password:'secret1'});
await v6.call('/me/sync',{session:sl.d.session,solved:3,correct:2,events:[{eid:'e1',k:'b',ref:'X',ok:1},{eid:'e2',k:'t',ok:0}]});
await v6.call('/me/ping',{session:sl.d.session,vid:'v1',lesson:3});
const before=JSON.stringify(v6.DB.raw.prepare('SELECT * FROM users ORDER BY id').all());
// switch to v8 with the same DB
const W8=(await import('../woi-worker-v8.js')).default;const env=v6.env;
const call=async(p,b)=>{const r=await W8.fetch(new Request('https://w.dev'+p,{method:'POST',headers:{Origin:O,'Content-Type':'application/json'},body:JSON.stringify(b)}),env);return {s:r.status,d:await r.json().catch(()=>null)}};
let r=await call('/auth/login',{login:'serikmarzhan',password:'secret1'});ok(r.s===200&&r.d.user.role==='teacher','v8: old teacher logs in');
const tS=r.d.session;
r=await call('/teacher/classes',{session:tS});ok(r.d.classes.length===1&&r.d.classes[0].students===1,'teacher sees only own class');
r=await call('/admin/overview',{session:tS});ok(r.s===403&&r.d.error==='not_admin','teacher blocked from /admin');
r=await call('/auth/login',{login:'oqushy1',password:'secret1'});ok(r.s===200&&r.d.user.cls&&r.d.user.cls.name==='10B','old student logs in, class kept');
r=await call('/me/progress/get',{session:r.d.session});ok(r.s===200,'student progress route works');
ok(JSON.stringify(env.DB.raw.prepare('SELECT * FROM users ORDER BY id').all().map(u=>({...u,last_login:0})))===JSON.stringify(JSON.parse(before).map(u=>({...u,last_login:0}))),'no user rows changed by v8 (except last_login)');
// promote her (the one SQL line) and test admin
env.DB.raw.exec("UPDATE users SET role='admin' WHERE login='zhanerkeberik'");
r=await call('/auth/login',{login:'zhanerkeberik',password:'secret1'});ok(r.d.user.role==='admin','admin login');const A=r.d.session;
r=await call('/admin/overview',{session:A});ok(r.s===200&&r.d.students===1&&r.d.teachers===3&&r.d.classes===2&&r.d.attempts7===2&&r.d.correct7===1&&r.d.days.length>=1&&r.d.top.length===1,'overview '+JSON.stringify(r.d));
r=await call('/teacher/classes',{session:A});ok(r.d.classes.length===2&&r.d.classes[0].teacher_id&&r.d.classes.some(c=>c.teacher_name==='Маржан Серік'),'admin sees all classes with teacher');
r=await call('/teacher/class/report',{session:A,code:c2.d.code});ok(r.s===200&&r.d.students.length===1,'admin opens other teacher class report');
r=await call('/teacher/attempts',{session:A,code:c2.d.code});ok(r.d.attempts.length===2,'admin reads journal');
r=await call('/admin/users',{session:A});ok(r.d.users.length===3&&r.d.users[0].role==='admin'&&r.d.users.find(u=>u.login==='serikmarzhan').students===1,'users list');
const mar=r.d.users.find(u=>u.login==='serikmarzhan'),ak=r.d.users.find(u=>u.login==='shalkaraknur'),me=r.d.users[0];
r=await call('/admin/students',{session:A,q:'оқушы'});ok(r.d.students.length===1&&r.d.students[0].teacher_name==='Маржан Серік','student search cyrillic');
r=await call('/admin/students',{session:A,q:'oqu'});ok(r.d.students.length===1,'student search login');
r=await call('/admin/user/create',{session:A,name:'Жаңа Мұғалім',login:'janamugalim',password:'abc123',role:'teacher'});ok(r.s===200,'create teacher');
r=await call('/auth/login',{login:'janamugalim',password:'abc123'});ok(r.s===200&&r.d.user.role==='teacher','new teacher logs in');
r=await call('/admin/user/reset',{session:A,uid:mar.id,password:'newpw12'});ok(r.s===200,'reset pw');
r=await call('/auth/login',{login:'serikmarzhan',password:'newpw12'});ok(r.s===200,'login with reset pw');
r=await call('/teacher/classes',{session:tS});ok(r.s===401,'old session revoked after reset');
r=await call('/admin/user/update',{session:A,uid:ak.id,disabled:true});ok(r.s===409&&r.d.error==='need_migration','disable w/o column -> need_migration');
env.DB.raw.exec('ALTER TABLE users ADD COLUMN disabled INTEGER NOT NULL DEFAULT 0');
r=await call('/auth/login',{login:'shalkaraknur',password:'secret1'});ok(r.s===200,'login after ALTER');const akS=r.d.session;
r=await call('/admin/user/update',{session:A,uid:ak.id,disabled:true});ok(r.s===200,'disable teacher');
r=await call('/auth/login',{login:'shalkaraknur',password:'secret1'});ok(r.s===403&&r.d.error==='disabled','disabled cannot log in');
r=await call('/teacher/classes',{session:akS});ok(r.s===401,'disabled session dropped');
r=await call('/admin/users',{session:A});ok(r.d.users.find(u=>u.id===ak.id).disabled===1,'list shows disabled');
r=await call('/admin/user/update',{session:A,uid:ak.id,disabled:false});ok(r.s===200,'enable again');
r=await call('/admin/user/update',{session:A,uid:me.id,disabled:true});ok(r.d.error==='self','cannot disable self');
r=await call('/admin/user/delete',{session:A,uid:me.id});ok(r.d.error==='self','cannot delete self');
r=await call('/me/delete',{session:A,confirm:true});ok(r.d.error==='last_admin','last admin cannot self-delete');
r=await call('/admin/class/assign',{session:A,code:c2.d.code,teacher_id:ak.id});ok(r.s===200,'assign class');
r=await call('/admin/user/delete',{session:A,uid:ak.id});ok(r.d.error==='need_transfer','delete w/ classes needs transfer');
r=await call('/admin/user/delete',{session:A,uid:ak.id,transfer:mar.id});ok(r.s===200,'delete with transfer');
r=await call('/auth/login',{login:'oqushy1',password:'secret1'});ok(r.s===200&&r.d.user.cls&&r.d.user.cls.teacher==='Маржан Серік','student survives teacher deletion, moved class');
ok(env.DB.raw.prepare('SELECT COUNT(*) n FROM journal').get().n===2,'journal kept');
r=await call('/admin/user/create',{session:A,name:'Екінші Әкім',login:'adm2',password:'abc123',role:'admin'});ok(r.d.role==='admin','create admin');
r=await call('/admin/user/update',{session:A,uid:r.d.id,role:'teacher'});ok(r.s===200,'demote other admin');
r=await call('/admin/user/update',{session:A,uid:me.id,role:'teacher'});ok(r.d.error==='self','cannot demote self');
// a teacher still cannot touch other classes
r=await call('/auth/login',{login:'janamugalim',password:'abc123'});const jS=r.d.session;
r=await call('/teacher/class/report',{session:jS,code:c2.d.code});ok(r.s===404,'teacher cannot open others class');
r=await call('/teacher/student/delete',{session:jS,uid:sl.d.user.id});ok(r.s===404,'teacher cannot delete others student');
r=await call('/admin/students',{session:jS});ok(r.s===403,'teacher blocked /admin/students');
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);

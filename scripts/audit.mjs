#!/usr/bin/env node
// WOI: мазмұнды автоматты тексеру — тақырып беттері, есептер қоры, тренажер генераторлары.
//   node scripts/audit.mjs [index.html] [--json dump.json]
// Нәтиже: docs/AUDIT.md (адамға арналған есеп). Қате табылса да сайт жиналады — бұл тек тізім.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { loadSite } from './load-site.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), ji = args.indexOf('--json');
const jsonOut = ji >= 0 ? args.splice(ji, 2)[1] : null;
const file = path.resolve(args[0] || path.join(ROOT, 'index.html'));
const { w, d, errors } = await loadSite(file);
const BAD = /\b(undefined|NaN|Infinity)\b|\[object /;
// тек мәтіндерді тексереміз (бос өрістер JSON-да null болып шығады, ол қате емес)
const strs = (o, out = []) => { if (typeof o === 'string') out.push(o); else if (Array.isArray(o)) o.forEach(x => strs(x, out)); else if (o && typeof o === 'object') Object.values(o).forEach(x => strs(x, out)); else if (typeof o === 'number' && !Number.isFinite(o)) out.push(String(o)); return out; };
const bad = o => strs(o).some(x => BAD.test(x.replace(/<[^>]*>/g, ' ')));
const nums = s => (String(s).replace(/−/g, '-').replace(/(\d)\s(?=\d{3}\b)/g, '$1').match(/-?\d+(?:[.,]\d+)?/g) || []).map(x => +x.replace(',', '.'));
const near = (a, b) => Math.abs(a - b) <= 1e-6 + 0.011 * Math.max(1, Math.abs(b));
const rep = { pages: [], bank: [], gen: [], summary: {} }, dump = { pages: [], bank: [], gen: [] };

// 1. Тақырып беттері
const TP = w.eval('TOPIC_PAGES'), pages = Object.values(TP);
w.showSection('topics');
// мәзір = оқу бағдарламасы (CUR): бөлім → сынып → тақырыпша → бет нөмірі
const menuItems = w.eval('CUR').flatMap(P => P[2].flatMap(g => g[2].map(x => [g[0], x[0], x[1]])));
const menuIds = new Set(menuItems.filter(x => x[2]).map(x => x[2]));
const titles = {};
for (const p of pages) {
  const f = [];
  (titles[p.t] = titles[p.t] || []).push(p.id);
  if (!p.t) f.push('атауы жоқ');
  if (!(p.notes || []).length) f.push('қысқа теория (notes) жоқ');
  if (!(p.ex || []).length) f.push('мысал (ex) жоқ');
  (p.ex || []).forEach((e, i) => { if (!Array.isArray(e) || !e[0] || !e[1]) f.push(`мысал ${i + 1}: сұрағы не жауабы бос`); });
  if (bad([p.t, p.notes, p.ex, p.formulas, p.deep, p.proofs])) f.push('мәтінде undefined/NaN бар');
  if (!menuIds.has(p.id)) f.push('бағдарлама мәзірінде жоқ (тек сілтеме арқылы ашылады)');
  let html = '';
  try { w.tpOpen(p.id); html = (d.getElementById('topics') || d.body).textContent; } catch (e) { f.push('ашқанда қате: ' + e.message); }
  if (/\bundefined\b|\bNaN\b/.test(html)) f.push('ашылған бетте undefined/NaN көрінеді');
  if (f.length) rep.pages.push([p.id, p.t, f]);
  dump.pages.push({ id: p.id, t: p.t, notes: p.notes, ex: p.ex, formulas: p.formulas, deep: p.deep, proofs: p.proofs });
}
for (const [t, ids] of Object.entries(titles)) if (ids.length > 1) rep.pages.push([ids.join(','), t, ['атауы қайталанады']]);
[...menuIds].filter(id => !pages.some(p => p.id === id)).forEach(id => rep.pages.push([id, '?', ['мәзірде бар, бірақ беті жоқ']]));
// бір бет мәзірде екі түрлі атаумен тұрса — бағдарламадағы бір тақырыпша бетсіз қалған болуы мүмкін
const byId = {}; menuItems.filter(x => x[2]).forEach(x => (byId[x[2]] = byId[x[2]] || []).push(x[0] + ': ' + x[1]));
for (const [id, l] of Object.entries(byId)) if (l.length > 1) rep.pages.push([id, l.join(' / '), ['мәзірде бір бет бірнеше тақырыпшаға берілген']]);
dump.menu = menuItems;

// 2. Есептер қоры
const bank = w.WOI_BANK ? w.WOI_BANK() : [], seenQ = {};
for (const x of bank) {
  const f = [], code = x.code || x.id;
  if (!x.q) f.push('шарты жоқ'); if (!x.hint) f.push('көмек (hint) жоқ'); if (!(x.st || []).length) f.push('шешу жолы жоқ');
  if (bad([x.q, x.hint, x.st, x.o, x.ad])) f.push('мәтінде undefined/NaN бар');
  if (x.type === 'choice') {
    if (!(x.a >= 0 && x.a < (x.o || []).length)) f.push('дұрыс нұсқа нөмірі қате');
    if (new Set(x.o).size !== (x.o || []).length) f.push('нұсқалар қайталанады');
  } else {
    const A = Array.isArray(x.a) ? x.a : [x.a];
    if (A.some(v => !Number.isFinite(+v))) f.push('жауап сан емес: ' + x.a);
    else if (!x.ad && !x.pi && !Array.isArray(x.a)) {
      const last = nums((x.st || []).slice(-1)[0] || '');
      if (last.length && !last.some(v => near(v, +x.a))) f.push(`соңғы қадамдағы сан (${last.slice(-1)[0]}) жауаппен (${x.a}) сәйкес емес`);
    }
    (x.fb || []).forEach(([v]) => { if (A.some(a => near(+v, +a))) f.push(`қате жауапқа арналған кеңес дұрыс жауапқа (${v}) тиеді`); });
    try { if (!w.WOI_BANK_JUDGE(x, Array.isArray(x.a) ? x.a.map(String) : String(x.a)).ok) f.push('өз жауабын дұрыс деп қабылдамайды'); } catch (e) { f.push('тексеру қатесі: ' + e.message); }
  }
  const k = String(x.q).replace(/\s+/g, ' ').trim(); if (seenQ[k]) f.push('шарты ' + seenQ[k] + ' есебімен бірдей'); else seenQ[k] = code;
  if (f.length) rep.bank.push([code, x.n || '', f]);
  dump.bank.push({ code, n: x.n, lv: x.lv, type: x.type, q: x.q, o: x.o, a: x.a, ad: x.ad, unit: x.unit, hint: x.hint, st: x.st, lab: ((x.d || {}).n || []).map(n => n[2]) });
}

// 3. Тренажер генераторлары (кездейсоқ есептер): әрқайсысы 40 рет жасалады
const N = w.eval('N'); let gN = 0;
for (const [topic, list] of Object.entries(N)) list.forEach(([lv, fn], i) => {
  gN++; const f = new Set(); let sample = null;
  for (let k = 0; k < 40; k++) {
    let t; try { t = fn(); } catch (e) { f.add('жасағанда қате: ' + e.message); break; }
    if (!sample) sample = t;
    if (bad([t.q, t.hints, t.opts])) f.add('мәтінде undefined/NaN бар: ' + String(t.q).slice(0, 80));
    if (t.type === 'numeric') { if (!Number.isFinite(t.answer)) f.add('жауап сан емес: ' + t.answer); else {
      const h = (t.hints || []).slice(-1)[0]; const hn = nums(h || '');
      if (hn.length && !hn.some(v => near(v, t.answer)) && /^\s*[-\d.,]+\s*[°a-zA-Zа-яА-Я²³π]*\s*$/.test(h)) f.add(`соңғы көмектегі сан (${h}) жауаппен (${t.answer}) сәйкес емес: ` + String(t.q).slice(0, 90)); } }
    else if (t.type === 'mc') { if (!(t.answer >= 0 && t.answer < (t.opts || []).length)) f.add('дұрыс нұсқа нөмірі қате'); if (new Set((t.opts || []).map(String)).size !== (t.opts || []).length) f.add('нұсқалар қайталанады: ' + String(t.q).slice(0, 80)); }
    else if (t.type === 'tf') { if (typeof t.answer !== 'boolean' && t.answer !== 0 && t.answer !== 1) f.add('шын/жалған жауабы қате'); }
  }
  if (f.size) rep.gen.push([topic + '#' + (i + 1), 'деңгей ' + lv, [...f]]);
  if (sample) dump.gen.push({ id: topic + '#' + (i + 1), lv, type: sample.type, q: sample.q, answer: sample.answer, unit: sample.unit, opts: sample.opts, hints: sample.hints });
});

rep.summary = { pages: pages.length, menu: menuIds.size, bank: bank.length, gen: gN, loadErrors: errors.length };
const sec = (title, rows) => `\n## ${title} — ${rows.length} ескерту\n\n` + (rows.length ? '| Нөмір | Атауы | Не табылды |\n|---|---|---|\n' + rows.map(r => `| ${r[0]} | ${String(r[1]).replace(/\|/g, '/')} | ${r[2].join('; ').replace(/\|/g, '/')} |`).join('\n') : 'Ескерту жоқ.') + '\n';
const md = `# WOI мазмұнын автоматты тексеру\n\n> Бұл файл автоматты жасалады: \`node scripts/audit.mjs\`. Ол тек формальды қателерді табады (бос жауап, сәйкес келмейтін сан, қайталау т.б.). Математикалық дұрыстықты адам (немесе Claude) оқып тексереді, оның нәтижесі — \`docs/REVIEW.md\`.\n\nТексерілді: ${pages.length} тақырып беті (мәзірде ${menuIds.size}), есептер қорында ${bank.length} есеп, тренажерде ${gN} есеп үлгісі (әрқайсысы 40 рет жасалды).\n`
  + sec('Тақырып беттері', rep.pages) + sec('Есептер қоры', rep.bank) + sec('Тренажер есептері', rep.gen);
fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs', 'AUDIT.md'), md);
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(dump, null, 1));
console.log(`Тақырыптар: ${rep.pages.length} ескерту · Есептер қоры: ${rep.bank.length} · Тренажер: ${rep.gen.length} → docs/AUDIT.md`);
process.exit(0);

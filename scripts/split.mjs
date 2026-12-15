#!/usr/bin/env node
// WOI: бір үлкен index.html файлын src/ қалтасына бөледі (бір рет немесе жаңа нұсқа келгенде).
//   node scripts/split.mjs <index.html> [src]
// Нәтиже: src/index.html (үлгі), src/styles/*.css, src/pages/*.html, src/js/**.js, src/assets/balayan/*.jpg, src/build.json.
// Содан кейін `node scripts/build.mjs` дәл сол index.html-ді қайта жинайды (байт-байт бірдей).
import fs from 'node:fs'; import path from 'node:path';

const [inFile, outDir = 'src'] = process.argv.slice(2);
if (!inFile) { console.error('Қолданылуы: node scripts/split.mjs <index.html> [src]'); process.exit(1); }
const html = fs.readFileSync(inFile, 'utf8');
const files = new Map(); // rel path -> content (string|Buffer)
const put = (rel, content) => { if (files.has(rel)) throw new Error('Қайталанған файл атауы: ' + rel); files.set(rel, content); return rel; };

// Қазақ/орыс әріптерін латынға (файл атаулары үшін ғана)
const TR = { а:'a',ә:'a',б:'b',в:'v',г:'g',ғ:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'i',к:'k',қ:'q',л:'l',м:'m',н:'n',ң:'n',о:'o',ө:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ұ:'u',ү:'u',ф:'f',х:'h',һ:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sh',ъ:'',ы:'y',і:'i',ь:'',э:'e',ю:'yu',я:'ya' };
const slug = (t, max = 40) => t.toLowerCase().replace(/[а-яёәғқңөұүһі]/g, c => TR[c] ?? '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, max).replace(/-+$/, '') || 'part';

// ---------- 1. <section id="..."> бөлімдері → src/pages/<id>.html ----------
let tpl = html;
tpl = tpl.replace(/<section id="([\w-]+)"[^>]*>[\s\S]*?<\/section>/g, (m, id) => `@@INCLUDE ${put(`pages/${id}.html`, m)}@@`);

// ---------- 2. <style> блоктары → src/styles/NN-*.css ----------
let si = 0;
tpl = tpl.replace(/<style>([\s\S]*?)<\/style>/g, (m, css) => {
  si++;
  const first = (css.match(/[#.][\w-]+/) || ['style'])[0];
  const name = si === 1 ? 'main' : slug(first, 24);
  return `<style>@@INCLUDE ${put(`styles/${String(si).padStart(2, '0')}-${name}.css`, css)}@@</style>`;
});

// ---------- 3. <script> (ішкі) блоктары → src/js/ ----------
// Әр скрипт — бір «бума» (bundle). Үлкен скрипт «/* ---- ATAU ---- */» немесе «/* ==== ATAU ==== */» жолдарынан
// бөліктерге бөлінеді (src/js/NN-atau/NN-bolik.js), кішісі — бір файл (src/js/NN-atau.js).
const bundles = {}; // build.json → "bundles": { атау: [файлдар] }
let sc = 0;
const isMarker = l => /^\s*\/\*\s*(-{3,}|={3,})\s*\S/.test(l);
const titleOf = l => l.replace(/\/\*|\*\/|[-=]{3,}/g, ' ').replace(/\s+/g, ' ').trim();
tpl = tpl.replace(/<script>([\s\S]*?)<\/script>/g, (m, js) => {
  sc++;
  const lines = js.split('\n');
  const firstMarker = lines.find(isMarker);
  const name = String(sc).padStart(2, '0') + '-' + (/WOI_AI_ENDPOINT=/.test(js) && js.length < 400 ? 'config'
    : /aiBtn/.test(js) && js.length < 6000 ? 'ai-helper'
    : /^\s*\/\* MODULE MAP/.test(js) ? 'core' : slug(firstMarker ? titleOf(firstMarker) : 'script', 30));
  const markers = lines.filter(isMarker).length;
  const hasBal = lines.some(l => /^const BALIMG=\{/.test(l));
  if ((js.length < 20000 || markers < 2) && !hasBal) { bundles[name] = [put(`js/${name}.js`, js)]; return `<script>@@BUNDLE ${name}@@</script>`; }
  const parts = bundles[name] = [];
  const chunks = []; let cur = { title: 'kiris', lines: [] };
  for (const l of lines) {
    if (isMarker(l) && cur.lines.length) { chunks.push(cur); cur = { title: titleOf(l), lines: [] }; }
    cur.lines.push(l);
  }
  chunks.push(cur);
  let n = 0; const used = new Set();
  const addPart = (title, text) => { n++; let f = `js/${name}/${String(n).padStart(2, '0')}-${slug(title)}.js`; parts.push(put(f, text)); };
  for (const c of chunks) {
    // Балаян сызбалары (BALIMG: base64 JPEG) → жеке .jpg файлдар
    const bi = c.lines.findIndex(l => /^const BALIMG=\{/.test(l));
    if (bi < 0) { addPart(c.title, c.lines.join('\n')); continue; }
    const before = c.lines.slice(0, bi), after = c.lines.slice(bi + 1), line = c.lines[bi];
    const mm = line.match(/^const BALIMG=(\{.*\});$/);
    if (!mm) throw new Error('BALIMG жолы күтілген пішімде емес');
    // JSON.parse сандық кілттерді сұрыптайды, сондықтан реттілікті жолдың өзінен аламыз
    const obj = JSON.parse(mm[1]), keys = [...mm[1].matchAll(/"([^"]+)": "/g)].map(x => x[1]);
    if (keys.length !== Object.keys(obj).length) throw new Error('BALIMG кілттерін оқу қатесі');
    const rebuilt = 'const BALIMG={' + keys.map(k => `${JSON.stringify(k)}: ${JSON.stringify(obj[k])}`).join(', ') + '};';
    if (rebuilt !== line) throw new Error('BALIMG қайта жиналғанда сәйкес келмейді');
    for (const k of keys) put(`assets/balayan/${k}.jpg`, Buffer.from(obj[k], 'base64'));
    put('assets/balayan/order.json', JSON.stringify(keys) + '\n');
    if (before.length) addPart(c.title, before.join('\n'));
    parts.push('@@BALIMG');
    if (after.length) addPart(c.title + ' jalgasy', after.join('\n'));
  }
  return `<script>@@BUNDLE ${name}@@</script>`;
});
put('index.html', tpl);
put('build.json', JSON.stringify({ bundles }, null, 2) + '\n');

// жазу
fs.rmSync(outDir, { recursive: true, force: true });
for (const [rel, content] of files) {
  const p = path.join(outDir, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, content);
}
console.log(`src/ дайын: ${files.size} файл, ${Object.keys(bundles).length} скрипт.`);

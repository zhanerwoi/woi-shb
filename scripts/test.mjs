#!/usr/bin/env node
// WOI: жиналған index.html-ді тексереді (jsdom ішінде, браузерсіз).
//   node scripts/test.mjs [index.html]
// Тексерістер: скрипттер қатесіз жүктеледі · барлық бөлімдер ашылады · барлық тақырыптар ашылады ·
// есептер банкінің ішкі тексерісі (BANK_TEST) бос қайтарады · Балаян сызбалары орнында.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.resolve(process.argv[2] || path.join(ROOT, 'index.html'));
const html = fs.readFileSync(file, 'utf8');
const errors = [], fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); else console.log('  ✓ ' + msg); };

const vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Could not load|Not implemented/.test(String(e.message))) errors.push(String(e.message).split('\n')[0]); });
vc.on('error', (...a) => { const t = a.map(String).join(' '); if (!/katex|fetch|Сервер|network/i.test(t)) errors.push('console.error: ' + t.slice(0, 200)); });

const dom = new JSDOM(html, {
  runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://zhanerwoi.github.io/', virtualConsole: vc,
  beforeParse(w) {
    // желі жоқ: тек сайттың өз файлдары (assets/…) дисктен беріледі
    w.fetch = url => {
      const rel = String(url).replace(/^https:\/\/zhanerwoi\.github\.io\//, '');
      const p = path.join(path.dirname(file), rel);
      if (/^assets\//.test(rel) && fs.existsSync(p)) { const body = fs.readFileSync(p, 'utf8'); return Promise.resolve({ ok: true, status: 200, json: async () => JSON.parse(body), text: async () => body }); }
      if (/^assets\//.test(rel)) return Promise.resolve({ ok: false, status: 404, json: async () => ({}), text: async () => '' });
      return Promise.reject(new Error('network off (test)'));
    };
    w.matchMedia = w.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }));
    w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = function () {};
    w.SVGElement.prototype.getBBox = () => ({ x: 0, y: 0, width: 10, height: 10 });
    w.SVGElement.prototype.getScreenCTM = () => ({ inverse: () => ({}), a: 1, d: 1, e: 0, f: 0 });
    w.HTMLCanvasElement.prototype.getContext = () => null;
    // jsdom-да SVG viewBox жоқ — сызбалар үшін қарапайым толтырма
    Object.defineProperty(w.SVGElement.prototype, 'viewBox', { configurable: true, get() {
      const v = (this.getAttribute('viewBox') || '0 0 0 0').trim().split(/[\s,]+/).map(Number);
      return { baseVal: { x: v[0], y: v[1], width: v[2], height: v[3] } };
    } });
    w.SVGElement.prototype.setPointerCapture = w.SVGElement.prototype.releasePointerCapture = () => {};
    w.SVGElement.prototype.createSVGPoint = () => ({ x: 0, y: 0, matrixTransform() { return { x: 0, y: 0 }; } });
  },
});
const w = dom.window, d = w.document;
await new Promise(r => setTimeout(r, 300));

console.log('Тексеру: ' + path.basename(file));
ok(errors.length === 0, 'скрипттер қатесіз жүктелді' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));

// бөлімдер (навигация)
const secs = [...d.querySelectorAll('section[id]')].map(s => s.id);
ok(secs.length >= 4, `бөлімдер табылды: ${secs.join(', ')}`);
for (const id of secs) {
  const before = errors.length;
  try { if (typeof w.showSection === 'function') w.showSection(id); else d.querySelector(`[data-sec="${id}"]`)?.click(); }
  catch (e) { errors.push(`${id}: ${e.message}`); }
  ok(errors.length === before && d.getElementById(id).classList.contains('active'), `«${id}» бөлімі ашылады`);
}

// тақырыптар (TOPIC_PAGES — скрипттің ішкі тізімі)
let topics = [];
try { topics = w.eval('typeof TOPIC_PAGES!=="undefined"?TOPIC_PAGES.map(t=>t.id):[]'); } catch (e) {}
if (topics.length && typeof w.tpOpen === 'function') {
  const bad = [];
  for (const id of topics) { const b = errors.length; try { w.tpOpen(id); } catch (e) { bad.push(`${id}: ${e.message}`); } if (errors.length > b) bad.push(`${id}: ${errors[b]}`); }
  ok(bad.length === 0, `${topics.length} тақырып қатесіз ашылады` + (bad.length ? ': ' + bad.slice(0, 5).join(' | ') : ''));
}

// есептер банкінің ішкі тексерісі
if (typeof w.BANK_TEST === 'function') {
  const r = w.BANK_TEST();
  ok(Array.isArray(r) && r.length === 0, 'есептер банкі: әр есептің жауабы тексерілді' + (r?.length ? ` — қате: ${JSON.stringify(r.slice(0, 10))}` : ''));
}

// Балаян сызбалары: бір файлдық нұсқада — base64, сайтта — assets/balayan/*.jpg
const m = html.match(/const BALIMG=\{(.*?)\};/s);
if (m) ok((m[1].match(/"\/9j\//g) || []).length > 0, 'Балаян сызбалары (JPEG) файлдың ішінде');
else if (/const BALIMG=null;/.test(html)) {
  const order = path.join(ROOT, 'src/assets/balayan/order.json');
  const keys = fs.existsSync(order) ? JSON.parse(fs.readFileSync(order, 'utf8')) : [];
  const missing = keys.filter(k => !fs.existsSync(path.join(path.dirname(file), 'assets/balayan', k + '.jpg')));
  ok(keys.length > 0 && missing.length === 0, `Балаян сызбалары: ${keys.length} сурет assets/balayan/ ішінде` + (missing.length ? ` — жоқ: ${missing.slice(0, 5).join(', ')}` : ''));
  ok(/const balImg=k=>BALIMG\?/.test(html) && /balImg\(x\.img\)/.test(html), 'сызба суреттері balImg() арқылы файлдан жүктеледі');
}

// тіл ауыстыру: РУС таңдағанда теория аудармасы жүктеліп, қолданылады; ҚАЗ-ға қайту
if (typeof w.setLang === 'function' && w.WOI_TH) {
  const b = errors.length;
  try { w.setLang('ru'); } catch (e) { errors.push('setLang(ru): ' + e.message); }
  for (let i = 0; i < 40 && !w.WOI_TH.size; i++) await new Promise(r => setTimeout(r, 50));
  await new Promise(r => setTimeout(r, 100));
  let ruOk = false, kkOk = false;
  try { ruOk = w.WOI_TH.size > 1000 && w.WOI_TH.trS('Мысал', 'ru') === 'Пример' && w.eval('JSON.stringify(TOPIC_PAGES)').includes('Понятие о геометрических фигурах'); } catch (e) { errors.push('ru: ' + e.message); }
  ok(ruOk && errors.length === b, `РУС: теория аудармасы жүктелді (${w.WOI_TH.size} үзінді) және тақырыптарға қолданылды`);
  try { w.setLang('kk'); kkOk = w.eval('JSON.stringify(TOPIC_PAGES)').includes('Геометриялық фигуралар туралы түсінік'); } catch (e) { errors.push('kk: ' + e.message); }
  ok(kkOk, 'ҚАЗ-ға қайтқанда түпнұсқа мәтін оралады');
}

const late = errors.length;
await new Promise(r => setTimeout(r, 200));
ok(errors.length === late, 'кейінгі қателер жоқ' + (errors.length > late ? ': ' + errors.slice(late, late + 5).join(' | ') : ''));

if (fails.length) { console.error('\n✗ Тест өтпеді:\n  - ' + fails.join('\n  - ')); process.exit(1); }
console.log('\nБарлық тексеріс өтті.');
process.exit(0); // jsdom таймерлері (анимация) тоқтасын

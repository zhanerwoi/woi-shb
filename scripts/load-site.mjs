// WOI: жиналған сайтты jsdom ішінде жүктейді (test.mjs және audit.mjs ортақ қолданады).
import fs from 'node:fs'; import path from 'node:path';
import { JSDOM, VirtualConsole } from 'jsdom';
export async function loadSite(file) {
const html = fs.readFileSync(file, 'utf8');
const errors = [];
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
await new Promise(r => setTimeout(r, 300));
return { w: dom.window, d: dom.window.document, errors };
}

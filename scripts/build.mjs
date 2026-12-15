#!/usr/bin/env node
// WOI: src/ қалтасынан index.html-ді жинайды. Қосымша құрал керек емес (Node 18+).
//   node scripts/build.mjs           — сайт: index.html + assets/balayan/*.jpg (суреттер бөлек, керек кезде жүктеледі)
//   node scripts/build.mjs --check   — index.html мен assets/ src/-пен сәйкес пе (сәйкес болмаса, 1 кодымен шығады)
//   node scripts/build.mjs --single <файл> — бәрі бір HTML файлда (суреттер base64 түрінде; оффлайн / флешкаға)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SRC = path.join(ROOT, 'src');
const read = (rel, enc = 'utf8') => { const p = path.join(SRC, rel); if (!fs.existsSync(p)) throw new Error('Файл табылмады: src/' + rel); return fs.readFileSync(p, enc); };

export function build({ single = false } = {}) {
  const cfg = JSON.parse(read('build.json'));
  const balimg = () => {
    if (!single) return 'const BALIMG=null;'; // сайтта суреттер assets/balayan/ файлдарынан жүктеледі (balImg)
    const keys = JSON.parse(read('assets/balayan/order.json'));
    return 'const BALIMG={' + keys.map(k => `${JSON.stringify(k)}: ${JSON.stringify(read(`assets/balayan/${k}.jpg`, null).toString('base64'))}`).join(', ') + '};';
  };
  const bundle = name => {
    const parts = cfg.bundles[name]; if (!parts) throw new Error('build.json-да жоқ скрипт: ' + name);
    // @@DATA <файл.json> <АЙНЫМАЛЫ>: бір файлдық нұсқада — window.АЙНЫМАЛЫ=<json>; сайтта — assets/<файл.json> (керек кезде жүктеледі)
    const code = parts.filter(p => single || !p.startsWith('@@DATA ')).map(p => p === '@@BALIMG' ? balimg()
      : p.startsWith('@@DATA ') ? (([, rel, v]) => `window.${v}=${JSON.stringify(JSON.parse(read(rel)))};`)(p.split(' ')) : read(p)).join('\n');
    if (/<\/script/i.test(code)) throw new Error(`«${name}» скриптінде </script тіркесі бар — оны <\\/script деп жазыңыз.`);
    return code;
  };
  let html = read('index.html');
  // pages/*.html ішінде де @@INCLUDE болуы мүмкін, сондықтан бірнеше рет
  for (let i = 0; i < 3 && /@@INCLUDE /.test(html); i++) html = html.replace(/@@INCLUDE ([^@]+)@@/g, (_, p) => read(p.trim()));
  html = html.replace(/@@BUNDLE ([\w-]+)@@/g, (_, n) => bundle(n));
  if (/@@(INCLUDE|BUNDLE)/.test(html)) throw new Error('Жиналмай қалған белгі бар');
  return html;
}

// сайтқа шығатын суреттер: src/assets/balayan/<кілт>.jpg → assets/balayan/<кілт>.jpg
export function siteAssets() {
  const dir = path.join(SRC, 'assets/balayan'), out = new Map();
  // аудармалар сияқты деректер: src/<файл.json> → assets/<файл.json> (бір жолға сығылған)
  const cfg = JSON.parse(read('build.json'));
  for (const p of Object.values(cfg.bundles).flat()) if (p.startsWith('@@DATA ')) { const rel = p.split(' ')[1]; out.set('assets/' + rel, Buffer.from(JSON.stringify(JSON.parse(read(rel))))); }
  if (!fs.existsSync(path.join(dir, 'order.json'))) return out;
  for (const k of JSON.parse(fs.readFileSync(path.join(dir, 'order.json'), 'utf8'))) out.set(`assets/balayan/${k}.jpg`, fs.readFileSync(path.join(dir, `${k}.jpg`)));
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), out = path.join(ROOT, 'index.html');
  if (args[0] === '--single') {
    const dest = path.resolve(args[1] || 'woi-single.html'), html = build({ single: true });
    fs.writeFileSync(dest, html);
    console.log(`Бір файлдық нұсқа: ${dest} (${(Buffer.byteLength(html) / 1024).toFixed(0)} КБ)`);
    process.exit(0);
  }
  const html = build(), assets = siteAssets();
  if (args[0] === '--check') {
    const bad = [];
    if ((fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '') !== html) bad.push('index.html');
    for (const [rel, buf] of assets) { const p = path.join(ROOT, rel); if (!fs.existsSync(p) || !fs.readFileSync(p).equals(buf)) bad.push(rel); }
    if (bad.length) { console.error('src/-пен сәйкес емес: ' + bad.slice(0, 5).join(', ') + (bad.length > 5 ? ' …' : '') + '. `node scripts/build.mjs` іске қосыңыз.'); process.exit(1); }
    console.log('index.html мен assets/ src/-пен сәйкес.');
  } else {
    fs.writeFileSync(out, html);
    for (const [rel, buf] of assets) { const p = path.join(ROOT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); if (!fs.existsSync(p) || !fs.readFileSync(p).equals(buf)) fs.writeFileSync(p, buf); }
    console.log(`Жиналды: index.html (${(Buffer.byteLength(html) / 1024).toFixed(0)} КБ) + ${assets.size} файл assets/ ішінде`);
  }
}

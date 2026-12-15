#!/usr/bin/env node
// WOI: src/ қалтасынан index.html-ді жинайды. Қосымша құрал керек емес (Node 18+).
//   node scripts/build.mjs          — index.html жазады
//   node scripts/build.mjs --check  — index.html src/-пен сәйкес пе (сәйкес болмаса, 1 кодымен шығады)
//   node scripts/build.mjs --out <файл> — басқа файлға жазады
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SRC = path.join(ROOT, 'src');
const read = (rel, enc = 'utf8') => { const p = path.join(SRC, rel); if (!fs.existsSync(p)) throw new Error('Файл табылмады: src/' + rel); return fs.readFileSync(p, enc); };

export function build() {
  const cfg = JSON.parse(read('build.json'));
  const balimg = () => {
    const keys = JSON.parse(read('assets/balayan/order.json'));
    return 'const BALIMG={' + keys.map(k => `${JSON.stringify(k)}: ${JSON.stringify(read(`assets/balayan/${k}.jpg`, null).toString('base64'))}`).join(', ') + '};';
  };
  const bundle = name => {
    const parts = cfg.bundles[name]; if (!parts) throw new Error('build.json-да жоқ скрипт: ' + name);
    const code = parts.map(p => p === '@@BALIMG' ? balimg() : read(p)).join('\n');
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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), html = build(), out = path.join(ROOT, 'index.html');
  if (args[0] === '--check') {
    const cur = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
    if (cur !== html) { console.error('index.html src/-пен сәйкес емес. `node scripts/build.mjs` іске қосыңыз.'); process.exit(1); }
    console.log('index.html src/-пен сәйкес.');
  } else {
    const dest = args[0] === '--out' ? path.resolve(args[1]) : out;
    fs.writeFileSync(dest, html);
    console.log(`Жиналды: ${path.relative(ROOT, dest) || dest} (${(Buffer.byteLength(html) / 1024).toFixed(0)} КБ)`);
  }
}

#!/usr/bin/env node
// WOI: FILES.md жасайды — қай нәрсе қай файлда.   node scripts/files-map.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SRC = path.join(ROOT, 'src');
const kb = p => (fs.statSync(path.join(SRC, p)).size / 1024).toFixed(1) + ' КБ';
const list = dir => fs.existsSync(path.join(SRC, dir)) ? fs.readdirSync(path.join(SRC, dir)).filter(f => !f.startsWith('.')).sort().map(f => `${dir}/${f}`) : [];
const firstComment = p => {
  const t = fs.readFileSync(path.join(SRC, p), 'utf8').slice(0, 2000);
  const m = t.match(/\/\*\s*[-=]*\s*([\s\S]*?)\s*[-=]*\s*\*\//) || t.match(/\/\/\s*(.+)/);
  return m ? m[1].replace(/\s+/g, ' ').slice(0, 110) : '';
};
const PAGES = { home: 'Басты бет', topics: 'Тақырыптар', trainer: 'Тренажер', bank: 'Есептер қоры', progress: 'Прогресс', contact: 'Байланыс', wardrobe: 'Гардероб' };
const cfg = JSON.parse(fs.readFileSync(path.join(SRC, 'build.json'), 'utf8'));
const out = [];
out.push('# WOI: қай нәрсе қай файлда', '', '> Бұл файл автоматты жасалады: `node scripts/files-map.mjs`.', '');
out.push('## Қалай өзгертуге болады (тегін Claude-пен де)', '',
  '1. Төмендегі кестеден өзгерткіңіз келетін бөлімнің файлын табыңыз.',
  '2. GitHub-та сол файлды ашып, мазмұнын көшіріңіз. Claude-қа файлды және не өзгерту керегін жіберіңіз: «Мына файлда … өзгерт, қалғанын сол күйі қалдыр, толық файлды қайтар».',
  '3. GitHub-та файлды өңдеу (✏️) батырмасын басып, Claude берген нұсқаны қойыңыз да, **Commit changes** басыңыз.',
  '4. GitHub өзі `index.html`-ді жинап, тексереді (**Actions** бетінде, 1–2 минут). Тест өтсе, сайт жаңарады. Өтпесе — сайт өзгермейді, ескі нұсқа жұмыс істей береді.', '',
  '**Ережелер:**', '',
  '- `index.html`-ді қолмен өзгертпеңіз — ол `src/` қалтасынан жиналады, қолмен енгізген өзгеріс келесі жинауда жойылады.',
  '- Функциялар мен айнымалылардың **атын өзгертпеңіз**: бір қалтадағы файлдар бір скриптке біріктіріледі, атауды басқа файлдар қолданады.',
  '- Claude-қа бір уақытта бір-екі файл беріңіз; «толық файлды қайтар» деп сұраңыз.', '');
out.push('## Беттер (HTML)', '', '| Файл | Бөлім | Көлемі |', '|---|---|---|');
for (const p of list('pages')) out.push(`| \`src/${p}\` | ${PAGES[path.basename(p, '.html')] || path.basename(p, '.html')} | ${kb(p)} |`);
out.push('| `src/index.html` | Бет үлгісі: head, мәзір (nav), терезелер, footer | ' + kb('index.html') + ' |', '');
out.push('## Скрипттер (`src/js/`, `src/build.json`-дағы ретпен біріктіріледі)', '',
  'Үлкен скрипт — қалта (ішіндегі файлдар осы ретпен біріктіріледі), кішісі — бір файл.', '');
for (let [name, parts] of Object.entries(cfg.bundles)) {
  let desc = name.endsWith('-config') ? 'Сервер (Cloudflare Worker) мекенжайы' : name.endsWith('-ai-helper') ? 'AI көмекші терезесі' : firstComment(parts.find(p => !p.startsWith('@@')));
  const data = parts.filter(p => p.startsWith('@@DATA ')).map(p => p.split(' ')[1]), code = parts.filter(p => !p.startsWith('@@DATA '));
  if (data.length) desc += ` Деректер: ${data.map(d => `\`src/${d}\` (${kb(d)}, сайтта керек кезде жүктеледі)`).join(', ')}.`;
  parts = code;
  if (parts.length === 1) { out.push(`### \`src/${parts[0]}\` (${kb(parts[0])})`, '', desc.replace(/\|/g, '/'), ''); continue; }
  out.push(`### \`src/js/${name}/\``, '', '| Файл | Не бар | Көлемі |', '|---|---|---|');
  for (const p of parts) {
    if (p === '@@BALIMG') { out.push(`| \`src/assets/balayan/*.jpg\` | Балаян сызбалары (\`BALIMG\`): әр сурет — жеке JPEG, реті \`order.json\`-да | ${list('assets/balayan').length - 1} сурет |`); continue; }
    out.push(`| \`${path.basename(p)}\` | ${firstComment(p).replace(/\|/g, '/')} | ${kb(p)} |`);
  }
  out.push('');
}
out.push('## Стильдер', '', '| Файл | Не бар | Көлемі |', '|---|---|---|');
for (const p of list('styles')) out.push(`| \`src/${p}\` | ${firstComment(p).replace(/\|/g, '/')} | ${kb(p)} |`);
out.push('', '## Құралдар', '',
  '- `node scripts/build.mjs` — `src/`-тен `index.html` пен `assets/` жинайды; `--check` — сәйкестігін тексереді; `--single <файл>` — бәрі бір HTML файлда (оффлайн).',
  '- `node scripts/test.mjs` — жиналған сайтты тексереді (скрипт қателері, бөлімдер, тақырыптар, есептердің жауаптары).',
  '- `node scripts/split.mjs <файл.html>` — бір үлкен HTML файлды қайтадан `src/`-ке бөледі (жаңа нұсқаны қабылдағанда).', '');
fs.writeFileSync(path.join(ROOT, 'FILES.md'), out.join('\n'));
console.log('FILES.md жаңартылды.');

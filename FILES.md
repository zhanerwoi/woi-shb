# WOI: қай нәрсе қай файлда

> Бұл файл автоматты жасалады: `node scripts/files-map.mjs`.

## Қалай өзгертуге болады (тегін Claude-пен де)

1. Төмендегі кестеден өзгерткіңіз келетін бөлімнің файлын табыңыз.
2. GitHub-та сол файлды ашып, мазмұнын көшіріңіз. Claude-қа файлды және не өзгерту керегін жіберіңіз: «Мына файлда … өзгерт, қалғанын сол күйі қалдыр, толық файлды қайтар».
3. GitHub-та файлды өңдеу (✏️) батырмасын басып, Claude берген нұсқаны қойыңыз да, **Commit changes** басыңыз.
4. GitHub өзі `index.html`-ді жинап, тексереді (**Actions** бетінде, 1–2 минут). Тест өтсе, сайт жаңарады. Өтпесе — сайт өзгермейді, ескі нұсқа жұмыс істей береді.

**Ережелер:**

- `index.html`-ді қолмен өзгертпеңіз — ол `src/` қалтасынан жиналады, қолмен енгізген өзгеріс келесі жинауда жойылады.
- Функциялар мен айнымалылардың **атын өзгертпеңіз**: бір қалтадағы файлдар бір скриптке біріктіріледі, атауды басқа файлдар қолданады.
- Claude-қа бір уақытта бір-екі файл беріңіз; «толық файлды қайтар» деп сұраңыз.

## Беттер (HTML)

| Файл | Бөлім | Көлемі |
|---|---|---|
| `src/pages/bank.html` | Есептер қоры | 0.4 КБ |
| `src/pages/contact.html` | Байланыс | 1.7 КБ |
| `src/pages/home.html` | Басты бет | 2.4 КБ |
| `src/pages/progress.html` | Прогресс | 0.4 КБ |
| `src/pages/topics.html` | Тақырыптар | 0.1 КБ |
| `src/pages/trainer.html` | Тренажер | 2.2 КБ |
| `src/pages/wardrobe.html` | Гардероб | 0.1 КБ |
| `src/index.html` | Бет үлгісі: head, мәзір (nav), терезелер, footer | 17.8 КБ |

## Скрипттер (`src/js/`, `src/build.json`-дағы ретпен біріктіріледі)

Үлкен скрипт — қалта (ішіндегі файлдар осы ретпен біріктіріледі), кішісі — бір файл.

### `src/js/01-core/`

| Файл | Не бар | Көлемі |
|---|---|---|
| `01-kiris.js` | MODULE MAP: PROFILE+CLOUD · THEME · NAV · SVG ENGINE (makeDraggable/mountInteractive) · THEORY DATA · TASK BAN | 0.2 КБ |
| `02-account-login-qupiyasoz-oqushyny-mugalim.js` | ACCOUNT: логин + құпиясөз (оқушыны мұғалім тіркейді) · ҚОНАҚ РЕЖИМІ · БҰЛТТЫҚ ПРОГРЕСС | 0.8 КБ |
| `03-worker-api.js` | Worker API | 2.1 КБ |
| `04-progress-bultqa-tek-kirgen-oqushyga.js` | прогресс бұлтқа (тек кірген оқушыға) | 1.1 КБ |
| `05-kiru-terezesi.js` | кіру терезесі | 3.5 КБ |
| `06-progress-zhane-esepter-zhurnaly-mugalimg.js` | прогресс және есептер журналы мұғалімге | 1.2 КБ |
| `07-mugalim-kabineti.js` | МҰҒАЛІМ КАБИНЕТІ | 16.3 КБ |
| `08-theme.js` | THEME | 2.0 КБ |
| `09-nav.js` | NAV | 0.8 КБ |
| `10-svg-helpers.js` | SVG HELPERS | 1.5 КБ |
| `11-drag-engine-one-listener-set-per-svg-poi.js` | DRAG ENGINE: one listener set per svg, pointer capture | 0.8 КБ |
| `12-theory-data-each-renders-once-some-are-f.js` | THEORY DATA (each renders once, some are fully live/draggable) | 16.6 КБ |
| `13-lesson-mode.js` | LESSON MODE | 0.9 КБ |
| `14-levels-extra-tasks.js` | LEVELS + EXTRA TASKS | 2.9 КБ |
| `15-big-task-bank.js` | BIG TASK BANK | 26.3 КБ |
| `16-mastery-errors-validator-teacher.js` | MASTERY / ERRORS / VALIDATOR / TEACHER | 3.6 КБ |
| `17-big-task-bank-advanced-figure-error-extr.js` | BIG TASK BANK: advanced + figure-error + extras | 13.0 КБ |
| `18-extra-tasks.js` | EXTRA TASKS | 7.5 КБ |
| `19-ready-drawing-tasks-zadachi-na-gotovyh-c.js` | READY-DRAWING TASKS (задачи на готовых чертежах: own variants, diagram + givens + find x) | 24.8 КБ |
| `20-progress-charts.js` | PROGRESS CHARTS | 39.9 КБ |
| `21-features-fx-badges-error-review-math-sel.js` | FEATURES: FX · BADGES · ERROR REVIEW · MATH · SELF-TEST | 6.9 КБ |
| `22-adaptive-practice-engine.js` | ADAPTIVE PRACTICE ENGINE | 26.1 КБ |
| `23-progress.js` | PROGRESS | 2.3 КБ |
| `24-woi-esepter-qory-zhana-bolim.js` | WOI Есептер қоры (жаңа бөлім) | 1.6 КБ |
| `src/assets/balayan/*.jpg` | Балаян сызбалары (`BALIMG`): әр сурет — жеке JPEG, реті `order.json`-да | 75 сурет |
| `25-woi-esepter-qory-zhana-bolim-jalgasy.js` | d: P — шеңбердегі нүктелер (градус), X — басқа нүктелер (R бірлігімен), M — ортасы, s — кесінділер, ds — штрих | 50.1 КБ |
| `26-kopzhaqtar-esepter-qory-syzbalary-3d-pro.js` | Көпжақтар: есептер қоры (сызбалары 3D проекцияда) | 5.4 КБ |
| `27-prizma.js` | ПРИЗМА | 7.2 КБ |
| `28-parallelepiped.js` | ПАРАЛЛЕЛЕПИПЕД | 5.8 КБ |
| `29-piramida.js` | ПИРАМИДА | 7.6 КБ |
| `30-qiyq-piramida.js` | ҚИЫҚ ПИРАМИДА | 4.9 КБ |
| `31-kopzhaq-eiler-kopzhaqty-burysh.js` | КӨПЖАҚ, ЭЙЛЕР, КӨПЖАҚТЫ БҰРЫШ | 4.3 КБ |
| `32-durys-kopzhaqtar.js` | ДҰРЫС КӨПЖАҚТАР | 5.4 КБ |
| `33-10-synyp-aksiomalar-paralleldik-perpendi.js` | 10-СЫНЫП: аксиомалар, параллельдік, перпендикулярлық, бұрыштар мен қашықтықтар, координаталар | 21.1 КБ |
| `34-ainalu-deneleri-esepter-qory.js` | Айналу денелері: есептер қоры | 4.8 КБ |
| `35-tsilindr.js` | ЦИЛИНДР | 4.3 КБ |
| `36-konus.js` | КОНУС | 5.3 КБ |
| `37-qiyq-konus.js` | ҚИЫҚ КОНУС | 2.9 КБ |
| `38-shar-zhane-sfera.js` | ШАР ЖӘНЕ СФЕРА | 4.3 КБ |
| `39-kombinatsiyalar.js` | КОМБИНАЦИЯЛАР | 16.0 КБ |
| `40-planimetriya-negizgi-buryshtar-parallel.js` | ПЛАНИМЕТРИЯ: негізгі бұрыштар · параллель түзулер · үшбұрыштар | 14.7 КБ |
| `41-bagdarlama-taqyryptary-planimetriya-ster.js` | Бағдарлама тақырыптары: планиметрия + стереометрия | 29.8 КБ |

### `src/js/02-negizgi-ugymdar-interaktiv-vid.js` (13.0 КБ)

Негізгі ұғымдар: интерактив виджеттер

### `src/js/03-5-synyp-bastapqy-geometriya.js` (17.9 КБ)

5-сынып: бастапқы геометрия

### `src/js/04-5-synyp-trenazher-esepteri.js` (9.2 КБ)

5-сынып: тренажер есептері

### `src/js/05-6-synyp-masshtab-koordinatalar/`

| Файл | Не бар | Көлемі |
|---|---|---|
| `01-kiris.js` |  | 0.0 КБ |
| `02-6-synyp-masshtab-koordinatalar-simmetriy.js` | 6-сынып: масштаб, координаталар, симметрия, қию, параллелепипед | 21.8 КБ |
| `03-7-synyp-ushburyshtar-boiynsha-tolyqtyru.js` | 7-сынып: үшбұрыштар бойынша толықтыру (жаңа тақырыптар мен есептер) | 0.5 КБ |
| `04-syzba-komekshileri.js` | сызба көмекшілері | 1.3 КБ |
| `05-201-ushburyshtar-tendiginin-belgileri.js` | 201: Үшбұрыштар теңдігінің белгілері | 5.3 КБ |
| `06-202-qabyrgalar-men-buryshtar-ushburysh-t.js` | 202: Қабырғалар мен бұрыштар, үшбұрыш теңсіздігі | 5.0 КБ |
| `07-203-tenbuiirli-zhane-ten-qabyrgaly-ushbu.js` | 203: Теңбүйірлі және тең қабырғалы үшбұрыш | 5.0 КБ |
| `08-204-mediana-bissektrisa-biiktik-orta-syz.js` | 204: Медиана, биссектриса, биіктік, орта сызық | 4.9 КБ |
| `09-205-tikburyshty-ushburysh.js` | 205: Тікбұрышты үшбұрыш | 5.0 КБ |
| `10-ushburyshtar-id-12-7-synyptyn-qosymsha-e.js` | «Үшбұрыштар» (id 12): 7-сыныптың қосымша есептері | 3.8 КБ |
| `11-taqyryp-betteri.js` | Тақырып беттері | 12.5 КБ |
| `12-bagdarlama-tizimine-bailau-7-synyp.js` | Бағдарлама тізіміне байлау (7-сынып) | 0.7 КБ |
| `13-7-synyp-ushburyshtar-qosymsha-interaktiv.js` | 7-сынып үшбұрыштар: қосымша интерактивтер | 7.1 КБ |

### `src/js/06-config.js` (0.1 КБ)

Сервер (Cloudflare Worker) мекенжайы

### `src/js/07-ai-helper.js` (3.7 КБ)

AI көмекші терезесі

### `src/js/08-syzba-qurastyru-taqtasy-oqushy.js` (13.8 КБ)

СЫЗБА ҚҰРАСТЫРУ ТАҚТАСЫ: оқушы сызбаны өзі салады

### `src/js/09-woi-garderob-personazh-moneta/`

| Файл | Не бар | Көлемі |
|---|---|---|
| `01-kiris.js` |  | 0.0 КБ |
| `02-woi-garderob-personazh-moneta-duken.js` | WOI Гардероб (персонаж, монета, дүкен) | 0.1 КБ |
| `03-woi-garderob-svg-personazh-renderi.js` | WOI Гардероб: SVG персонаж рендері | 0.7 КБ |
| `04-palitralar.js` | палитралар | 1.3 КБ |
| `05-dene-geometriyasy.js` | дене геометриясы | 1.0 КБ |
| `06-toptar.js` | ТОПТАР | 12.0 КБ |
| `07-tomengiler.js` | ТӨМЕНГІЛЕР | 3.8 КБ |
| `08-ayaq-kiim.js` | АЯҚ КИІМ | 3.4 КБ |
| `09-zhana-kiimder.js` | ЖАҢА КИІМДЕР | 13.5 КБ |
| `10-bas-kiim.js` | БАС КИІМ | 8.7 КБ |
| `11-aksessuarlar.js` | АКСЕССУАРЛАР | 7.3 КБ |
| `12-shashtar.js` | ШАШТАР | 10.5 КБ |
| `13-bet-anime-disnei-stili.js` | БЕТ: аниме / Дисней стилі | 14.6 КБ |
| `14-fondar.js` | ФОНДАР | 7.7 КБ |
| `15-suret-zhinau.js` | СУРЕТ ЖИНАУ | 4.8 КБ |
| `16-nindzya-zhinagy-almazga-satylady.js` | НИНДЗЯ ЖИНАҒЫ (алмазға сатылады) | 18.6 КБ |
| `17-woi-garderob-moneta-zhuiesi-duken-person.js` | WOI Гардероб: монета жүйесі, дүкен, персонаж редакторы | 0.4 КБ |
| `18-woi-coin.js` | WOI-coin | 1.3 КБ |
| `19-katalog.js` | каталог | 1.2 КБ |
| `20-kui.js` | күй | 3.0 КБ |
| `21-moneta-beru.js` | монета беру | 1.1 КБ |
| `22-navigatsiya-mini-avatar.js` | навигация: мини-аватар | 0.6 КБ |
| `23-garderob-ui.js` | гардероб UI | 8.7 КБ |
| `24-kundik-tapsyrmalar.js` | күндік тапсырмалар | 5.4 КБ |
| `25-dostardy-shaqyru.js` | достарды шақыру | 9.9 КБ |
| `26-areketter.js` | әрекеттер | 3.2 КБ |
| `27-saitqa-qosu.js` | сайтқа қосу | 1.4 КБ |

### `src/js/10-stereometriya-qosymsha-interak/`

| Файл | Не бар | Көлемі |
|---|---|---|
| `01-kiris.js` |  | 0.0 КБ |
| `02-stereometriya-qosymsha-interaktivter-zha.js` | Стереометрия: қосымша интерактивтер, жаңа беттер, жаңа есептер | 24.2 КБ |
| `03-qosymsha-kopzhaq-esepteri-1-3-dengei-shy.js` | Қосымша көпжақ есептері: 1–3 деңгей, Шын/Жалған, тест | 0.1 КБ |
| `04-kopzhaqtar-st5-qosymsha-esepter-umo-11-s.js` | Көпжақтар (st5): қосымша есептер — ҰМО 11-сынып оқулығы, 4.1–4.14 және 4.29–4.34 сабақтар бойынша | 0.4 КБ |
| `05-1-dengei-ugymdar-eiler-qarapaiym-esepteu.js` | 1-деңгей: ұғымдар, Эйлер, қарапайым есептеулер | 4.4 КБ |
| `06-2-dengei-prizma-parallelepiped-piramida.js` | 2-деңгей: призма, параллелепипед, пирамида, қиық пирамида | 9.9 КБ |
| `07-3-dengei-kurdeli-esepter-qimalar-kolbeu.js` | 3-деңгей: күрделі есептер, қималар, көлбеу призма, шарлар | 6.3 КБ |
| `08-shyn-zhalgan-zhane-test.js` | Шын/Жалған және тест | 6.5 КБ |
| `09-zhana-shablondar-kopzhaqty-burysh-durys.js` | Жаңа шаблондар: көпжақты бұрыш, дұрыс көпжақтар, көлем, жайма, қиық пирамида | 20.2 КБ |
| `10-ainalu-deneleri-qosymsha-esepter-st6-tsi.js` | Айналу денелері: қосымша есептер (st6 — цилиндр/конус, st12 — шар, st7 — ұқсастық, st9 — комбинациялар) | 0.5 КБ |
| `11-tsilindr.js` | ЦИЛИНДР | 3.3 КБ |
| `12-konus.js` | КОНУС | 3.7 КБ |
| `13-qiyq-konus.js` | ҚИЫҚ КОНУС | 1.2 КБ |
| `14-shar-sfera.js` | ШАР, СФЕРА | 4.4 КБ |
| `15-uqsastyq.js` | ҰҚСАСТЫҚ | 1.7 КБ |
| `16-kombinatsiyalar.js` | КОМБИНАЦИЯЛАР | 3.6 КБ |
| `17-shyn-zhalgan-test.js` | Шын/Жалған, тест | 3.9 КБ |
| `18-10-synyp-qosymsha-esepter.js` | 10-сынып: қосымша есептер | 0.3 КБ |
| `19-st1-aksiomalar-tuzulerdin-ornalasuy-tetr.js` | st1: аксиомалар, түзулердің орналасуы, тетраэдр, параллелепипед | 4.7 КБ |
| `20-st2-paralleldik.js` | st2: параллельдік | 3.8 КБ |
| `21-st3-perpendikulyarlyq.js` | st3: перпендикулярлық | 4.7 КБ |
| `22-st4-buryshtar-men-qashyqtyqtar.js` | st4: бұрыштар мен қашықтықтар | 4.9 КБ |
| `23-st10-vektorlar-men-koordinatalar.js` | st10: векторлар мен координаталар | 4.4 КБ |
| `24-st11-proektsiya.js` | st11: проекция | 1.2 КБ |
| `25-5-6-synyp-kenistik-figuralary.js` | 5–6-сынып: кеңістік фигуралары | 5.9 КБ |
| `26-planimetriya-qosymsha-esepter-uqsastyq-t.js` | Планиметрия: қосымша есептер (ұқсастық, тригонометрия, төртбұрыш, аудан, көпбұрыш, вектор, түрлендіру) | 14.3 КБ |

### `src/js/11-3d-kopzhaqtar-ainaldyrylatyn-i.js` (7.7 КБ)

3D көпжақтар: айналдырылатын интерактивтер

### `src/js/12-3d-ainalu-deneleri-deneler-kom.js` (5.6 КБ)

3D: айналу денелері, денелер комбинациясы, диагональ, көлбеу

### `src/js/13-stereometriya-esepterine-taqyr.js` (8.9 КБ)

Стереометрия есептеріне тақырыпқа сай сызбалар

### `src/js/14-woi-3d-stereometriya-atlasy-qo/`

| Файл | Не бар | Көлемі |
|---|---|---|
| `01-kiris.js` |  | 0.0 КБ |
| `02-woi-3d-stereometriya-atlasy-qosymsha-int.js` | WOI 3D стереометрия атласы: қосымша интерактив модельдер | 0.1 КБ |
| `03-stereometriya-3d-atlas-korinetin-korinbe.js` | Стереометрия: 3D атлас — көрінетін/көрінбейтін қырлар, биіктік, диагональ, апофема, бұрыштар | 2.8 КБ |
| `04-figuralar-katalogy.js` | фигуралар каталогы | 14.3 КБ |
| `05-ainalu-deneleri.js` | айналу денелері | 6.0 КБ |
| `06-daiyndau.js` | дайындау | 0.9 КБ |
| `07-suret-salu.js` | сурет салу | 7.6 КБ |
| `08-vidzhet.js` | виджет | 6.2 КБ |
| `09-kopzhaqtar-prizma-turleri-zhana-3d-model.js` | КӨПЖАҚТАР: призма түрлері (жаңа 3D модельдер) + әр тақырыпқа жеке бет ===== ОРНЫ: «3D атлас» скриптінің ішінде | 0.3 КБ |
| `10-1-qosymsha-3d-modelder.js` | 1. Қосымша 3D модельдер | 5.9 КБ |
| `11-2-zhana-atlastar.js` | 2. Жаңа атластар | 1.2 КБ |
| `12-3-durys-kopzhaqtardyn-3d-modelderi-oktae.js` | 3. Дұрыс көпжақтардың 3D модельдері (октаэдр, додекаэдр, икосаэдр) | 3.8 КБ |
| `13-4-zhenil-3d-sahna-zhaima-ushzhaqty-burys.js` | 4. Жеңіл 3D сахна (жайма, үшжақты бұрыш, призманы бөлу виджеттері үшін) | 2.7 КБ |
| `14-5-zhaima-vidzheti-kopzhaqty-ashu-zhabu.js` | 5. Жайма виджеті: көпжақты ашу/жабу | 7.8 КБ |
| `15-6-ushzhaqty-burysh-vidzheti.js` | 6. Үшжақты бұрыш виджеті | 4.8 КБ |
| `16-7-prizmany-kolemderi-ten-ush-piramidaga.js` | 7. Призманы көлемдері тең үш пирамидаға бөлу | 3.2 КБ |
| `17-8-taqyryp-betteri-tolyq-teoriya.js` | 8. Тақырып беттері: толық теория | 66.8 КБ |
| `18-ainalu-deneleri-interaktivter.js` | АЙНАЛУ ДЕНЕЛЕРІ: интерактивтер | 2.0 КБ |
| `19-1-zhazyq-figurany-ainaldyru.js` | 1. Жазық фигураны айналдыру | 5.0 КБ |
| `20-2-buiir-betin-zhazu-tsilindr-konus-qiyq.js` | 2. Бүйір бетін жазу (цилиндр, конус, қиық конус) | 4.8 КБ |
| `21-3-arhimed-kavaleri-shardyn-kolemi.js` | 3. Архимед/Кавальери: шардың көлемі | 3.3 КБ |
| `22-4-shar-bolikteri-segment-zhane-sektor.js` | 4. Шар бөліктері: сегмент және сектор | 3.9 КБ |
| `23-5-ishtei-syrttai-syzylgan-deneler-ostik.js` | 5. Іштей/сырттай сызылған денелер: осьтік қима | 6.2 КБ |
| `24-shar-zhane-sfera-3d-tor-qozgaltqysh-zhan.js` | ШАР ЖӘНЕ СФЕРА: 3D тор-қозғалтқыш және интерактивтер | 4.3 КБ |
| `25-1-sfera-zhane-shar-aiyrmasy.js` | 1. Сфера және шар: айырмасы | 3.7 КБ |
| `26-2-sfera-men-zhazyqtyq-d-r-d-r-d-r.js` | 2. Сфера мен жазықтық (d < R, d = R, d > R) | 5.2 КБ |
| `27-3-zhanama-zhazyqtyq-zhane-zhanamalar.js` | 3. Жанама жазықтық және жанамалар | 3.0 КБ |
| `28-4-arhimed-shar-beldeui-men-tsilindr-beld.js` | 4. Архимед: шар белдеуі мен цилиндр белдеуінің аудандары тең | 2.5 КБ |
| `29-ainalu-deneleri-taqyryp-betteri.js` | АЙНАЛУ ДЕНЕЛЕРІ: тақырып беттері | 0.1 КБ |
| `30-11-synyp-uqsastyq-ishtei-syrttai-kombina.js` | 11-СЫНЫП: ұқсастық, іштей/сырттай, комбинациялар, практикалық есептер | 3.5 КБ |
| `31-91-uqsas-deneler.js` | 91. Ұқсас денелер | 3.6 КБ |
| `32-92-ishtei-zhane-syrttai-syzylgan-deneler.js` | 92. Іштей және сырттай сызылған денелер (3D) | 4.5 КБ |
| `33-93-kopzhaqtar-men-ainalu-denelerinin-kom.js` | 93. Көпжақтар мен айналу денелерінің комбинациялары | 4.4 КБ |
| `34-94-praktikalyq-esepter-2d-qima.js` | 94. Практикалық есептер (2D қима) | 61.2 КБ |
| `35-10-synyp-stereometriya-zerthanasy-zhane.js` | 10-СЫНЫП: стереометрия зертханасы және координаталар | 6.0 КБ |
| `36-koordinatalar-zerthanasy-matematikalyq-x.js` | координаталар зертханасы: математикалық (x; y; z) → әлемдік [y, z, x] | 3.7 КБ |
| `37-10-synyp-taqyryp-betteri-1.js` | 10-СЫНЫП: тақырып беттері (1) | 0.7 КБ |
| `38-100-aksiomalar.js` | 100 Аксиомалар | 6.1 КБ |
| `39-101-saldarlar.js` | 101 Салдарлар | 4.8 КБ |
| `40-102-tetraedr-zhane-parallelepiped.js` | 102 Тетраэдр және параллелепипед | 6.0 КБ |
| `41-103-tikburyshty-parallelepiped.js` | 103 Тікбұрышты параллелепипед | 4.4 КБ |
| `42-104-tuzulerdin-ozara-ornalasuy.js` | 104 Түзулердің өзара орналасуы | 4.6 КБ |
| `43-105-parallel-tuzuler.js` | 105 Параллель түзулер | 5.2 КБ |
| `44-106-tuzu-men-zhazyqtyqtyn-paralleldigi.js` | 106 Түзу мен жазықтықтың параллельдігі | 3.9 КБ |
| `45-107-eki-zhazyqtyqtyn-paralleldigi.js` | 107 Екі жазықтықтың параллельдігі | 4.5 КБ |
| `46-10-synyp-taqyryp-betteri-2-perpendikulya.js` | 10-СЫНЫП: тақырып беттері (2) — перпендикулярлық, бұрыштар, қашықтықтар | 0.2 КБ |
| `47-108-perpendikulyar-tuzuler.js` | 108 Перпендикуляр түзулер | 4.1 КБ |
| `48-109-tuzu-men-zhazyqtyqtyn-perpendikulyar.js` | 109 Түзу мен жазықтықтың перпендикулярлығы | 4.6 КБ |
| `49-110-perpendikulyar-kolbeu-proektsiya.js` | 110 Перпендикуляр, көлбеу, проекция | 4.4 КБ |
| `50-111-aiqas-tuzuler-buryshy-zhane-ortaq-pe.js` | 111 Айқас түзулер бұрышы және ортақ перпендикуляр | 4.3 КБ |
| `51-112-ush-perpendikulyar-turaly-teorema.js` | 112 Үш перпендикуляр туралы теорема | 3.7 КБ |
| `52-113-tuzu-men-zhazyqtyq-arasyndagy-burysh.js` | 113 Түзу мен жазықтық арасындағы бұрыш | 3.8 КБ |
| `53-114-ekizhaqty-burysh.js` | 114 Екіжақты бұрыш | 4.4 КБ |
| `54-115-zhazyqtyqtardyn-perpendikulyarlygy.js` | 115 Жазықтықтардың перпендикулярлығы | 4.1 КБ |
| `55-116-nukteden-zhazyqtyqqa-deiingi-qashyqt.js` | 116 Нүктеден жазықтыққа дейінгі қашықтық | 4.3 КБ |
| `56-117-aiqas-tuzuler-arasyndagy-qashyqtyq.js` | 117 Айқас түзулер арасындағы қашықтық | 4.5 КБ |
| `57-72-ortogonal-proektsiya.js` | 72 Ортогональ проекция | 4.1 КБ |
| `58-10-synyp-taqyryp-betteri-3-vektorlar-men.js` | 10-СЫНЫП: тақырып беттері (3) — векторлар мен координаталар | 29.7 КБ |
| `59-5-6-synyptar-kenistik-figuralarymen-tany.js` | 5–6-СЫНЫПТАР: кеңістік фигураларымен танысу | 17.1 КБ |
| `60-planimetriya-2d-geometriya-zerthanasy.js` | ПЛАНИМЕТРИЯ: 2D геометрия зертханасы | 9.3 КБ |
| `61-planimetriya-5-6-synyptar.js` | ПЛАНИМЕТРИЯ: 5–6-сыныптар | 0.1 КБ |
| `62-interaktivter.js` | интерактивтер | 7.5 КБ |
| `63-better.js` | беттер | 21.4 КБ |
| `64-planimetriya-7-synyp.js` | ПЛАНИМЕТРИЯ: 7-сынып | 42.1 КБ |
| `65-planimetriya-8-synyp.js` | ПЛАНИМЕТРИЯ: 8-сынып | 41.1 КБ |
| `66-planimetriya-9-synyp.js` | ПЛАНИМЕТРИЯ: 9-сынып | 51.5 КБ |
| `67-planimetriya-10-11-synyptar-qaitalau-zha.js` | ПЛАНИМЕТРИЯ: 10–11-сыныптар, қайталау және ҰБТ | 14.8 КБ |

### `src/js/15-learn-practice-analytics-traek/`

| Файл | Не бар | Көлемі |
|---|---|---|
| `01-kiris.js` |  | 0.0 КБ |
| `02-learn-practice-analytics-traektoriya-qat.js` | LEARN · PRACTICE · ANALYTICS: траектория, қателер аналитикасы, дәлелдеу зертханасы | 2.6 КБ |
| `03-1-dagdylar-taqyryp-toptary.js` | 1. Дағдылар (тақырып топтары) | 6.3 КБ |
| `04-2-qatelerdi-zhikteu.js` | 2. Қателерді жіктеу | 3.9 КБ |
| `05-3-syiaqylar-oqu-zhetistigine-bailanysty.js` | 3. Сыйақылар: оқу жетістігіне байланысты | 0.9 КБ |
| `06-4-daleldeu-zerthanasy.js` | 4. Дәлелдеу зертханасы | 4.9 КБ |
| `07-5-qysqa-oqu-stsenariii-ar-taqyryp-betini.js` | 5. Қысқа оқу сценарийі (әр тақырып бетінің басында) | 2.2 КБ |
| `08-6-analitika-bolimi.js` | 6. Аналитика бөлімі | 3.3 КБ |
| `09-7-mugalim-analitikasy.js` | 7. Мұғалім аналитикасы | 3.4 КБ |
| `10-navigatsiya-learn-practice-analytics.js` | навигация: LEARN / PRACTICE / ANALYTICS | 0.6 КБ |

### `src/js/16-til-auystyrgysh-qaz-rus-eng.js` (284.7 КБ)

Тіл ауыстырғыш: ҚАЗ / РУС / ENG

### `src/js/17-teoriyanyn-oryssha-agylshynsha.js` (3.9 КБ)

Теорияның орысша/ағылшынша аудармасы Деректер: `src/i18n/theory.json` (862.9 КБ, сайтта керек кезде жүктеледі).

### `src/js/18-mentra-shell.js` (6.2 КБ)

AI-Mentra стиліндегі қабық ===== Бар мәзір (<nav>) сол жақ панельге айналады, ал монета, кіру, тіл, палитра си

## Стильдер

| Файл | Не бар | Көлемі |
|---|---|---|
| `src/styles/01-main.css` | PALETTE TOKENS: --h = негізгі түс (күлгін), --ah = екінші түс (алтын) | 26.5 КБ |
| `src/styles/02-dpn.css` |  | 0.7 КБ |
| `src/styles/03-tchbody.css` |  | 0.5 КБ |
| `src/styles/04-aibtn.css` |  | 1.7 КБ |
| `src/styles/05-mentra.css` | AI-Mentra стиліндегі қабық: сол жақ мәзір, ақ карталар, алтын жиек ===== Түстер палитраға байланған: --h (негі | 13.5 КБ |

## Құралдар

- `node scripts/build.mjs` — `src/`-тен `index.html` пен `assets/` жинайды; `--check` — сәйкестігін тексереді; `--single <файл>` — бәрі бір HTML файлда (оффлайн).
- `node scripts/test.mjs` — жиналған сайтты тексереді (скрипт қателері, бөлімдер, тақырыптар, есептердің жауаптары).
- `node scripts/split.mjs <файл.html>` — бір үлкен HTML файлды қайтадан `src/`-ке бөледі (жаңа нұсқаны қабылдағанда).

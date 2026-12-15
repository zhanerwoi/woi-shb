# WOI сервері (Cloudflare Worker)

- `woi-worker-v6.js` — қазір Cloudflare-де тұрған нұсқа (crimson-rice-261a), 15 желтоқсанда көшірілді. Қайтару үшін керек.
- `woi-worker-v8.js` — v6 + әкімші рөлі. v6-ның барлық маршруты мен кестесі өзгеріссіз.
- `woi-schema-v8.sql` — users кестесіне `disabled` бағанын қосу және алғашқы әкімшіні белгілеу.
- `test/v8.test.mjs` — v6-да жасалған аккаунттар v8-де жұмыс істейтінін және әкімші маршруттарын тексереді (`node worker/test/v8.test.mjs`, Node 22).

Жаңа маршруттар (тек role = 'admin'): `/admin/overview`, `/admin/users`, `/admin/students`,
`/admin/user/create`, `/admin/user/reset`, `/admin/user/update`, `/admin/user/delete`, `/admin/class/assign`.
Әкімші `/teacher/*` маршруттарын кез келген сынып үшін пайдалана алады.

Іске қосу реті: 1) SQL-дің бірінші жолы (ALTER), 2) v8 кодын Worker-ге қойып Deploy, 3) SQL-дің UPDATE жолы.
Жаңа құпия кілт немесе айнымалы керек емес (TZ_HOURS қаласаңыз, әдепкі 5).

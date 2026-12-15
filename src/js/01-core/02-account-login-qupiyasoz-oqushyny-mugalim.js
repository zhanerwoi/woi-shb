/* ---------- ACCOUNT: логин + құпиясөз (оқушыны мұғалім тіркейді) · ҚОНАҚ РЕЖИМІ · БҰЛТТЫҚ ПРОГРЕСС ---------- */
const AUTH_KEY='woi_auth',WOI_KEYS=['woi_stats','woi_err','woi_read','woi_badges','woi_errq','woi_boards','woi_errcat','woi_rw'];
let AUTH=null;try{AUTH=JSON.parse(localStorage.getItem(AUTH_KEY)||'null')}catch(e){}
let PROFILE=AUTH&&AUTH.session&&AUTH.user&&AUTH.user.role==='student'?AUTH.user:null; // null = қонақ
const K=n=>n+'_'+(PROFILE?PROFILE.id:'guest'),esc=t=>String(t).replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]));
function authSet(a){AUTH=a;PROFILE=a&&a.user&&a.user.role==='student'?a.user:null;try{a?localStorage.setItem(AUTH_KEY,JSON.stringify(a)):localStorage.removeItem(AUTH_KEY)}catch(e){}}

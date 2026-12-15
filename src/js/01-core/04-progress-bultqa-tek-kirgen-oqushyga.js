/* ---------- прогресс бұлтқа (тек кірген оқушыға) ---------- */
const cloud={};let cloudT=null,clsT=null;
function cloudPush(){try{clsPush()}catch(e){}if(!PROFILE||!AUTH||!clsEP())return;clearTimeout(cloudT);cloudT=setTimeout(async()=>{const o={},t=Date.now();WOI_KEYS.forEach(n=>o[n]=localStorage.getItem(K(n)));try{await clsApi('/me/progress/put',{session:AUTH.session,blob:JSON.stringify(o),updated:t});try{localStorage.setItem(K('woi_upd'),String(t))}catch(x){}}catch(e){clsFail(e)}},2500)}
async function cloudInit(){if(!PROFILE||!AUTH||!clsEP())return;try{const d=await clsApi('/me/progress/get',{session:AUTH.session});
 if(d.blob){const o=JSON.parse(d.blob||'{}');if((d.updated||0)>(+localStorage.getItem(K('woi_upd'))||0)){WOI_KEYS.forEach(n=>{if(o[n])localStorage.setItem(K(n),o[n])});localStorage.setItem(K('woi_upd'),String(d.updated));stats=ensureTopics(loadStats());renderProgress();tpHome()}}else cloudPush()}catch(e){clsFail(e)}}
async function authCheck(){if(!AUTH||!clsEP())return;try{const d=await clsApi('/me',{session:AUTH.session});AUTH.user=d.user;authSet(AUTH);profRender()}catch(e){clsFail(e)}}

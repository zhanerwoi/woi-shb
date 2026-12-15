/* ---------- прогресс және есептер журналы мұғалімге ---------- */
function clsPush(){if(!PROFILE||!clsEP())return;clearTimeout(clsT);clsT=setTimeout(clsSend,3000)}
function clsQ(){try{return JSON.parse(localStorage.getItem(K('woi_cls_q'))||'[]')}catch(e){return[]}}
function clsLog(e){if(!PROFILE)return;const q=clsQ();q.push({eid:Date.now().toString(36)+Math.random().toString(36).slice(2,6),ts:Date.now(),k:e.k,ref:String(e.ref||''),t:String(e.t||''),q:String(e.q||'').replace(/<[^>]*>/g,'').slice(0,200),lv:e.lv||0,ok:e.ok?1:0});try{localStorage.setItem(K('woi_cls_q'),JSON.stringify(q.slice(-300)))}catch(x){}clsPush()}
async function clsSend(){if(!PROFILE||!AUTH)return;const ev=clsQ().slice(0,50);try{const st=loadStats(),t={};Object.keys(st.topics||{}).forEach(k=>{const v=st.topics[k]||{};if(v.total)t[TOPIC_LABEL[k]||k]={s:v.total,c:v.correct||0}});
 await clsApi('/me/sync',{session:AUTH.session,solved:st.total||0,correct:st.correctTotal||0,topics:t,events:ev});
 if(ev.length){const sent=new Set(ev.map(e=>e.eid));try{localStorage.setItem(K('woi_cls_q'),JSON.stringify(clsQ().filter(e=>!sent.has(e.eid))))}catch(x){}if(clsQ().length)clsPush()}}catch(e){clsFail(e)}}

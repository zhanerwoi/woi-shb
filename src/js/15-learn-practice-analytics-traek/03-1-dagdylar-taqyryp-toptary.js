/* ---------- 1. Дағдылар (тақырып топтары) ---------- */
const SK=[
 ['ang','Бұрыштар мен түзулер',['angles','parallel','g5_fig','g5_len','g5_ray','g5_ang']],
 ['tri','Үшбұрыштар',['triangle','tri_congr','tri_rel','tri_iso','tri_cev','tri_right','trpts','sim','trig']],
 ['quad','Төртбұрыштар, көпбұрыштар, аудан',['quad','poly','area','g5_poly','g5_rect','g6_cut']],
 ['circ','Шеңбер',['radius_diameter','chord','central_angle','inscribed_angle','tangent','arc','secant','g5_circ']],
 ['vec','Векторлар, координаталар, түрлендірулер',['vec','transf','g6_coord','g6_sym','g6_scale','constr']],
 ['st','Стереометрия',['g6_box','g6_solid','st1','st2','st3','st4','st5','st6','st7','st8','st9','st10','st11','st12']]];
const skOf=t=>(SK.find(s=>s[2].includes(t))||[null,'Басқа'])[1];
const topicStat=t=>{const s=(typeof stats!=='undefined'&&stats.topics&&stats.topics[t])||{correct:0,total:0};return{c:s.correct||0,n:s.total||0}};
const lvOf=(c,n)=>n<8?'few':c/n>=.8?'ok':c/n>=.6?'mid':'low';
const LVL={few:'Дерек аз',ok:'Меңгерілді',mid:'Бекіту керек',low:'Қайталау керек'};
/* оқу реті — бағдарламадағы беттер бойынша */
const ORDER=(()=>{const o=[];try{CUR.forEach(P=>P[2].forEach(g=>g[2].forEach(x=>{const p=x[1]&&TOPIC_PAGES.find(q=>q.id===x[1]);if(p&&N[p.topic]&&!o.includes(p.topic))o.push(p.topic)})))}catch(e){}return o})();
const pageOf=t=>{let id=null;try{CUR.forEach(P=>P[2].forEach(g=>g[2].forEach(x=>{if(id)return;const p=x[1]&&TOPIC_PAGES.find(q=>q.id===x[1]);if(p&&p.topic===t)id=p.id})))}catch(e){}return id};
function skills(){return SK.map(([k,nm,ts])=>{let c=0,n=0,tried=0;const items=ts.filter(t=>N[t]).map(t=>{const s=topicStat(t);c+=s.c;n+=s.n;if(s.n)tried++;return{t,c:s.c,n:s.n}});return{k,nm,c,n,tried,all:items.length,items,lv:lvOf(c,n),pct:n?Math.round(100*c/n):0}})}
function nextStep(){const eq=(()=>{try{return ErrQ.get().length}catch(e){return 0}})();
 if(eq>=3)return{t:'Қателермен жұмыс',d:`Сенде түзетілмеген ${eq} есеп бар. Оларды қайта шешсең, бонус аласың.`,a:"showSection('trainer');startMode('review')",b:'Қателерді түзету'};
 let worst=null;ORDER.forEach(t=>{const s=topicStat(t);if(s.n>=5){const r=s.c/s.n;if(r<.7&&(!worst||r<worst.r))worst={t,r}}});
 if(worst){const pg=pageOf(worst.t);return{t:'Қайталау: '+(TOPIC_LABEL[worst.t]||worst.t),d:`Бұл тақырыпта дұрыс жауап ${Math.round(worst.r*100)}%. Алдымен теорияның қысқа сценарийін қара, содан кейін 5 есеп шығар.`,a:`showSection('trainer');startTopicSession('${worst.t}')`,b:'Жаттығу',a2:pg?`showSection('topics');tpOpen(${pg})`:null,b2:'Теорияны қайталау'}}
 const fresh=ORDER.find(t=>topicStat(t).n<5);if(fresh){const pg=pageOf(fresh);return{t:'Жаңа тақырып: '+(TOPIC_LABEL[fresh]||fresh),d:'Теорияны оқып, интерактивті сызбамен тексер, содан кейін жаттығуды баста.',a:pg?`showSection('topics');tpOpen(${pg})`:`showSection('trainer');startTopicSession('${fresh}')`,b:'Оқуды бастау',a2:`showSection('trainer');startTopicSession('${fresh}')`,b2:'Бірден жаттығу'}}
 return{t:'Барлық тақырыптар меңгерілді!',d:'Аралас жаттығу мен күрделі есептерді шешіп, білімді бекіт.',a:"showSection('trainer');startMixedSession()",b:'Аралас жаттығу'}}
function skillCards(compact){return skills().map(s=>`<div class="ljSk ${s.lv==='few'?'':s.lv}"><h4><span>${E(s.nm)}</span><span>${s.n?s.pct+'%':'—'}</span></h4><div class="ljBar"><i style="width:${s.pct}%"></i></div><small>${LVL[s.lv]} · ${s.tried}/${s.all} тақырып басталды · ${s.n} есеп</small>${compact?'':'<details style="margin-top:6px"><summary style="cursor:pointer;font-size:13px">Тақырыптар бойынша</summary>'+s.items.map(i=>{const lv=lvOf(i.c,i.n),pc=i.n?Math.round(100*i.c/i.n):0;return`<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;margin:4px 0"><a href="#" onclick="showSection('trainer');startTopicSession('${i.t}');return false">${E(TOPIC_LABEL[i.t]||i.t)}</a><span style="color:var(--ink-soft)">${i.n?pc+'% ('+i.c+'/'+i.n+')':'—'} · ${LVL[lv]}</span></div>`}).join('')+'</details>'}</div>`).join('')}
function nextHTML(){const n=nextStep();return`<div class="ljNext"><small style="color:var(--brand);font-weight:800;letter-spacing:.1em">КЕЛЕСІ ҚАДАМ</small><b class="t">${E(n.t)}</b><p style="margin:0 0 10px">${E(n.d)}</p><div class="lv"><button class="btn primary" onclick="${n.a}">${n.b}</button>${n.a2?`<button class="btn ghost" onclick="${n.a2}">${n.b2}</button>`:''}</div></div>`}
function renderHome(){let box=$('#ljHome');if(!box){const w=$('#home .wrap');if(!w)return;box=document.createElement('div');box.id='ljHome';w.insertBefore(box,w.firstChild)}
 const S=skills(),started=S.some(s=>s.n>0);
 box.innerHTML=`<div class="ljHead"><h2 style="font-size:26px;margin:0">${PROFILE?'Сәлем, '+E(PROFILE.name.split(' ')[0])+'!':'Менің оқу жолым'}</h2><span style="color:var(--ink-soft);font-size:14px">${started?'Нәтижелерің бойынша жеке ұсыныс':'Бастау үшін тақырыпты таңда немесе жаттығуды баста'}</span></div>
 ${nextHTML()}
 <div class="ljPill"><button onclick="showSection('topics')"><b>LEARN</b><span>📘 Оқу</span><small>Теория, қысқа оқу сценарийі, интерактивті сызбалар, дәлелдеу зертханасы</small></button><button onclick="showSection('bank')"><b>PRACTICE</b><span>✏️ Жаттығу</span><small>Бейімделетін тренажер, есептер қоры, қателермен жұмыс</small></button><button onclick="showSection('progress')"><b>ANALYTICS</b><span>📊 Аналитика</span><small>Дағдылар картасы, қате түрлері, прогресс</small></button></div>
 ${started?'<h3 style="margin:16px 0 4px">Дағдылар картасы</h3><div class="ljGrid">'+skillCards(true)+'</div>':''}`}

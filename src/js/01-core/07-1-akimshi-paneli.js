/* ---------- ӘКІМШІ ПАНЕЛІ ----------
   Әкімші — мұғалім кабинетінің кеңейтілген нұсқасы: сол TCH сессиясы, бірақ мәзірі бөлек (data-for="a").
   Көрініс атаулары: adash (шолу), teachers (мұғалімдер), classes (барлық сынып), astudents (оқушылар),
   journal мен profile мұғалімдікімен ортақ. Серверде /admin/* маршруттары керек (Worker v8). */
const isAdm=()=>!!(TCH&&TCH.user&&TCH.user.role==='admin');
Object.assign(TCH_TITLE,{adash:'Шолу',teachers:'Мұғалімдер',astudents:'Оқушылар'});
const ADM_VIEWS=['adash','teachers','astudents'];
let ADM={};
function admBody(h){document.getElementById('tchBody').innerHTML=h}
function admMsg(t){const m=document.getElementById('adMsg');if(m)m.textContent=t||''}
function admErr(e){admMsg(clsMsg(e))}
async function admStaff(force){if(!force&&ADM.staff)return ADM.staff;const r=await tchApi('/admin/users');ADM.staff=r.users||[];return ADM.staff}

/* --- Шолу --- */
async function admDash(){admBody('<p>Жүктелуде...</p>');let d;try{d=await tchApi('/admin/overview')}catch(e){admBody(`<p style="color:#d64545">${esc(clsMsg(e))}</p>`);return}
  const acc=d.attempts7?Math.round(100*d.correct7/d.attempts7)+'%':'—',days=d.days||[],mx=Math.max(1,...days.map(x=>x.users||0));
  admBody(`<div class="tcSum">
   <div><b>${d.students||0}</b><span>оқушы</span></div><div><b>${d.teachers||0}</b><span>мұғалім</span></div>
   <div><b>${d.classes||0}</b><span>сынып</span></div><div><b>${d.active7||0}</b><span>апта ішінде белсенді</span></div></div>
   <div class="adCard"><h4>Соңғы 7 күн</h4><p>${d.attempts7||0} есеп шешілді, дұрыс жауап: <b>${acc}</b></p></div>
   <div class="adCard"><h4>Күн сайынғы белсенді оқушылар (14 күн)</h4>${days.length?'<div class="adBars">'+days.map(x=>`<div title="${esc(x.day)}: ${x.users}"><i style="height:${Math.round(100*(x.users||0)/mx)}%"></i><span>${esc(String(x.day).slice(-2))}</span></div>`).join('')+'</div>':'<p>Әзірге дерек жоқ.</p>'}</div>
   ${(d.top||[]).length?'<div class="adCard"><h4>Ең белсенді сыныптар</h4><div class="tcWrap"><table><tr><th>Сынып</th><th>Мұғалім</th><th>Есеп (7 күн)</th></tr>'+d.top.map(c=>`<tr><td>${esc(c.name)}</td><td>${esc(c.teacher_name||'—')}</td><td>${c.n}</td></tr>`).join('')+'</table></div></div>':''}
   <div class="lv" style="margin-top:12px"><button class="btn primary" onclick="tchGo('teachers')">Мұғалімдер</button><button class="btn ghost" onclick="tchGo('classes')">Сыныптар</button><button class="btn ghost" onclick="tchGo('astudents')">Оқушылар</button></div>`)}

/* --- Мұғалімдер мен әкімшілер --- */
async function admTeachers(){admBody('<p>Жүктелуде...</p>');let U;try{U=await admStaff(true)}catch(e){admBody(`<p style="color:#d64545">${esc(clsMsg(e))}</p>`);return}
  const me=TCH.user.id;
  admBody(`<details class="adAdd"><summary>+ Мұғалім қосу</summary><div class="adForm">
     <input id="adName" placeholder="Аты-жөні" maxlength="60"><input id="adLogin" placeholder="Логин (латын әріптері)" maxlength="40" autocapitalize="off">
     <input id="adPw" placeholder="Құпиясөз" maxlength="60" value="${tchGenPw()}"><select id="adRole"><option value="teacher">Мұғалім</option><option value="admin">Әкімші</option></select>
     <button class="btn primary" onclick="admCreate()">Қосу</button></div></details>
   ${U.length?'<div class="tcWrap"><table><tr><th>Аты-жөні</th><th>Логин</th><th>Рөлі</th><th>Сынып</th><th>Оқушы</th><th>Соңғы кіруі</th><th></th></tr>'+U.map(u=>`<tr${u.disabled?' class="adOff"':''}><td>${esc(u.name)}</td><td>${esc(u.login)}</td><td>${u.role==='admin'?'Әкімші':'Мұғалім'}${u.disabled?' · бұғатталған':''}</td><td>${u.classes||0}</td><td>${u.students||0}</td><td>${tchAgo(u.last_login)}</td>
     <td style="white-space:nowrap">${u.id===me?'<span style="color:var(--ink-soft)">сіз</span>':`<button class="btn ghost sm" onclick="admReset('${esc(u.id)}')">Құпиясөз</button><button class="btn ghost sm" onclick="admToggle('${esc(u.id)}',${u.disabled?0:1})">${u.disabled?'Ашу':'Бұғаттау'}</button><button class="btn ghost sm" onclick="admDelete('${esc(u.id)}')">Өшіру</button>`}</td></tr>`).join('')+'</table></div>':'<p>Әзірге мұғалім жоқ.</p>'}
   <p id="adMsg" style="margin-top:8px;font-size:14px"></p>`)}
async function admCreate(){const b={name:adName.value.trim(),login:adLogin.value.trim().toLowerCase(),password:adPw.value,role:adRole.value};
  try{const r=await tchApi('/admin/user/create',b);await admTeachers();admMsg(`${r.name} қосылды. Логин: ${r.login}, құпиясөз: ${b.password}`)}catch(e){admErr(e)}}
async function admReset(id){const pw=tchGenPw();if(!confirm('Жаңа құпиясөз: '+pw+'\nОрнату керек пе?'))return;try{await tchApi('/admin/user/reset',{uid:id,password:pw});admMsg('Жаңа құпиясөз: '+pw)}catch(e){admErr(e)}}
async function admToggle(id,dis){try{await tchApi('/admin/user/update',{uid:id,disabled:!!dis});await admTeachers();admMsg(dis?'Аккаунт бұғатталды':'Аккаунт қайта ашылды')}catch(e){admErr(e)}}
async function admDelete(id){const U=ADM.staff||[],u=U.find(x=>x.id===id);if(!u)return;let transfer='';
  if(u.classes){const o=U.filter(x=>x.id!==id&&!x.disabled);if(!o.length){admMsg('Алдымен сыныптарын беретін басқа мұғалім қосыңыз');return}
    const pick=prompt(u.name+' мұғалімінің '+u.classes+' сыныбы кімге берілсін? Нөмірін жазыңыз:\n'+o.map((x,i)=>(i+1)+'. '+x.name).join('\n'));const k=parseInt(pick,10);if(!(k>=1&&k<=o.length))return;transfer=o[k-1].id}
  if(!confirm(u.name+' аккаунты өшірілсін бе? Бұл әрекетті қайтару мүмкін емес.'))return;
  try{await tchApi('/admin/user/delete',{uid:id,transfer});TCH.classes=null;await admTeachers();admMsg('Аккаунт өшірілді')}catch(e){admErr(e)}}

/* --- Сыныпты басқа мұғалімге беру (Сыныптар бетінде) --- */
async function admAssign(code,sel){try{await tchApi('/admin/class/assign',{code,teacher_id:sel.value});TCH.classes=null;await tchLoad(TCH.cur);tchGo('classes');admMsg('Сынып берілді')}catch(e){admErr(e)}}
function admAssignSel(c){const U=(ADM.staff||[]).filter(x=>!x.disabled||x.id===c.teacher_id);if(!U.length)return '';
  return `<select class="adSel" onchange="admAssign('${esc(c.code)}',this)">`+U.map(u=>`<option value="${esc(u.id)}"${u.id===c.teacher_id?' selected':''}>${esc(u.name)}</option>`).join('')+'</select>'}

/* --- Барлық оқушыны іздеу --- */
async function admStudents(q){if(q==null)admBody(`<div class="adForm"><input id="adQ" placeholder="Аты немесе логині бойынша іздеу" oninput="clearTimeout(ADM.t);ADM.t=setTimeout(()=>admStudents(this.value),300)"></div><div id="adList"><p>Жүктелуде...</p></div><p id="adMsg"></p>`);
  const L=document.getElementById('adList');let r;try{r=await tchApi('/admin/students',{q:q||''})}catch(e){L.innerHTML=`<p style="color:#d64545">${esc(clsMsg(e))}</p>`;return}
  const S=r.students||[];L.innerHTML=S.length?'<div class="tcWrap"><table><tr><th>Оқушы</th><th>Логин</th><th>Сынып</th><th>Мұғалім</th><th>Шешкені</th><th>Дұрыс</th><th>Соңғы белсенділігі</th></tr>'+S.map(s=>`<tr><td>${esc(s.name)}</td><td>${esc(s.login)}</td><td>${s.class_code?`<a href="#" onclick="tchLoad('${esc(s.class_code)}').then(()=>tchGo('students'));return false">${esc(s.class_name||s.class_code)}</a>`:'—'}</td><td>${esc(s.teacher_name||'—')}</td><td>${s.solved||0}</td><td>${s.solved?Math.round(100*(s.correct||0)/s.solved)+'%':'—'}</td><td>${tchAgo(s.last_active)}</td></tr>`).join('')+'</table></div>'+(S.length>=200?'<p style="font-size:13px;color:var(--ink-soft)">Алғашқы 200 нәтиже көрсетілді, іздеуді нақтылаңыз.</p>':''):'<p>Оқушы табылмады.</p>'}

function admShow(){const V=TCH_VIEW;if(V==='adash')return admDash();if(V==='teachers')return admTeachers();if(V==='astudents')return admStudents()}

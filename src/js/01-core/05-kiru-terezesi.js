/* ---------- кіру және профиль беті (AI-Mentra сияқты: бір кіру беті, рөлге қарай жеке интерфейс) ---------- */
function profClose(){const a=document.querySelector('section.active');if(a&&a.id==='me')TCH?tchGo('dash'):showSection('home')}
function profRender(){const u=PROFILE||(TCH&&TCH.user);profBtn.textContent=u?''+String(u.name||u.login||'').split(' ')[0]:'Кіру';profBtn.title=u?'Менің аккаунтым':'Қонақ режимі — кіру үшін басыңыз';try{roleApply()}catch(e){}}
function profAfter(){stats=ensureTopics(loadStats());renderProgress();tpHome();profRender();profClose();cloudInit();try{clsPush();pingNow()}catch(e){}}
function profOpen(msg){if(TCH&&TCH.session&&typeof msg!=='string'){tchGo('profile');return}showSection('me');const m=typeof msg==='string'?esc(msg):'';
 profBody.innerHTML=PROFILE?`<h3>${esc(PROFILE.name)}</h3><p class="def">${PROFILE.cls?'Сынып: '+esc(PROFILE.cls.name)+' · ':''}логин: <b>${esc(PROFILE.login||'')}</b></p>
  <p style="margin:12px 0;font-size:14px;color:var(--ink-soft)">Прогресс сақталады, орындаған есептерің мен сайтта өткізген уақытың мұғалімге көрінеді.</p>
  <details style="margin:10px 0"><summary>Құпиясөзді өзгерту</summary><input id="pfOld" type="password" placeholder="Қазіргі құпиясөз" autocomplete="current-password"><input id="pfNew" type="password" placeholder="Жаңа құпиясөз (кемінде 6 таңба)" autocomplete="new-password"><button class="btn ghost" onclick="profChangePw()">Сақтау</button></details>
  <p id="pfMsg" style="font-size:14px;margin:6px 0">${m}</p><div class="lv"><button class="btn ghost" onclick="profLogout()">Шығу</button></div>`
 :`<h3>Кіру</h3>
  <input id="pfLogin" placeholder="Логин" autocomplete="username" autocapitalize="off" spellcheck="false"><input id="pfPw" type="password" placeholder="Құпиясөз" autocomplete="current-password" onkeydown="if(event.key==='Enter')profLogin()">
  <p id="pfMsg" style="font-size:14px;margin:6px 0;color:var(--ink-soft)">${m}</p>
  <div class="lv"><button class="btn primary" onclick="profLogin()">Кіру</button><button class="btn ghost" onclick="profClose()">Қонақ ретінде жалғастыру</button></div>
  <p style="font-size:13px;color:var(--ink-soft);margin-top:8px">Оқушы да, мұғалім де осы жерден кіреді: кіргеннен кейін әрқайсысына өз беттері ашылады. Қонақ режимінде барлық материал ашық, бірақ прогресс тек осы құрылғыда сақталады.</p>
  <details style="margin-top:14px"><summary style="font-size:14px">Жаңа мұғалім аккаунтын ашу</summary><p style="font-size:13px;color:var(--ink-soft);margin:6px 0">Мұғалім кілті бар болса ғана.</p><input id="tcKey" type="password" placeholder="Мұғалім кілті"><input id="tcName" placeholder="Аты-жөні" maxlength="60"><input id="tcLogin" placeholder="Логин (латын әріптері мен сандар)" autocapitalize="off"><input id="tcPw" type="password" placeholder="Құпиясөз (кемінде 6 таңба)" autocomplete="new-password"><div class="lv"><button class="btn ghost" onclick="tchCreate()">Аккаунт ашу</button></div><p id="tcMsg" style="margin-top:8px;font-size:14px"></p></details>`}
async function profLogin(){const m=document.getElementById('pfMsg'),l=pfLogin.value.trim(),p=pfPw.value;if(!l||!p){m.textContent='Логин мен құпиясөзді енгізіңіз';return}
 m.textContent='Кіріп жатыр...';try{const d=await clsApi('/auth/login',{login:l,password:p});
  if(d.user.role==='teacher'||d.user.role==='admin'){tchStart({session:d.session,user:d.user});return}
  authSet({session:d.session,user:d.user});profAfter()}catch(e){m.textContent=clsMsg(e)}}
async function profChangePw(){const m=document.getElementById('pfMsg');m.textContent='Сақталып жатыр...';try{await clsApi('/me/password',{session:AUTH.session,old:pfOld.value,password:pfNew.value});pfOld.value=pfNew.value='';m.textContent='Құпиясөз өзгертілді'}catch(e){m.textContent=clsMsg(e)}}
function profLogout(){authSet(null);profAfter();profOpen()}
const VID=Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function pingNow(){if(PROFILE&&AUTH&&clsEP()&&document.visibilityState==='visible')clsApi('/me/ping',{session:AUTH.session,vid:VID}).catch(clsFail)}
setInterval(pingNow,60000);

/* ---------- THEME ---------- */
const palBtn=document.getElementById('palBtn'),rootEl=document.documentElement;
const PALS=[['violet','Күлгін + алтын',295,88],['emerald','Изумруд + алтын',165,90],['ocean','Мұхит + көгілдір',240,215],['rose','Раушан + қызыл алтын',350,60],['graphite','Графит + апельсин',270,55]];
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const palPop=document.createElement('div');palPop.id='palPop';document.body.appendChild(palPop);
function palRender(){const t=rootEl.getAttribute('data-theme'),p=rootEl.getAttribute('data-pal');
  palPop.innerHTML='<h4>Түс палитрасы</h4><div class="modeRow"><button class="btn ghost'+(t==='light'?' on':'')+'" data-m="light">Жарық</button><button class="btn ghost'+(t==='dark'?' on':'')+'" data-m="dark">Қараңғы</button></div>'+PALS.map(x=>'<button class="pal'+(x[0]===p?' on':'')+'" data-p="'+x[0]+'"><i style="background:linear-gradient(135deg,oklch(.3 .14 '+x[2]+') 50%,oklch(.84 .14 '+x[3]+') 50%)"></i>'+x[1]+'</button>').join('');
  palPop.querySelectorAll('[data-m]').forEach(el=>{if(el.dataset.m===t){el.style.background='var(--brand)';el.style.color='var(--on-brand)'}});}
function setTheme(t){rootEl.setAttribute('data-theme',t);lsSet('woi_mode',t);palRender()}
function setPal(p){rootEl.setAttribute('data-pal',p);lsSet('woi_pal',p);palRender()}
palBtn.onclick=e=>{e.stopPropagation();palPop.classList.toggle('open')};
palPop.onclick=e=>{e.stopPropagation();const m=e.target.closest('[data-m]'),p=e.target.closest('[data-p]');if(m)setTheme(m.dataset.m);if(p)setPal(p.dataset.p)};
document.addEventListener('click',()=>palPop.classList.remove('open'));
setPal(PALS.some(x=>x[0]===lsGet('woi_pal'))?lsGet('woi_pal'):'violet');
/* AI-Mentra сияқты: әдепкі — жарық тақырып (жаңа кілт woi_mode, ескі таңдау қайта сұралмайды) */
setTheme(lsGet('woi_mode')==='dark'?'dark':'light');

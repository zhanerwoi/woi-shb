/* ===== AI-Mentra стиліндегі қабық =====
   Бар мәзір (<nav>) сол жақ панельге айналады, ал монета, кіру, тіл, палитра
   сияқты құралдар жоғарғы жолаққа көшеді. Батырмалардың өздері жылжиды,
   сондықтан олардың бұрынғы әрекеттері сақталады. Логотип өзгермейді. */
(function(){try{
const nav=document.querySelector('body>nav'),row=nav&&nav.querySelector('.navrow');if(!row)return;
const body=document.body,ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const ic=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
const ICONS={
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
  topics:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7M9 12h5"/>',
  bank:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  progress:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  wardrobe:'<path d="M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3a4 4 0 0 1-8 0z"/>',
  contact:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  classes:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  students:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2A5 5 0 0 1 21.5 19"/>'
};
const LABELS={home:'Басты бет',topics:'Оқу',bank:'Жаттығу',progress:'Аналитика',wardrobe:'Гардероб',contact:'Байланыс',me:'Профиль'};
const EYEBROW={home:'WOI · Геометрия',topics:'Теория',bank:'Практика',trainer:'Практика',progress:'Прогресс',wardrobe:'Сыйлықтар',contact:'Кері байланыс',me:'Аккаунт',tch:'Мұғалім кабинеті'};
const isT=()=>document.body.classList.contains('role-teacher');
const isA=()=>document.body.classList.contains('role-admin');
const goHome=()=>isT()&&window.tchGo?tchGo(isA()?'adash':'dash'):window.showSection&&showSection('home');

/* 1. Жоғарғы жолақ: мобильді логотип + атауы + құралдар */
const top=document.createElement('header');top.className='wtop';
const brand=row.querySelector('.brand');
top.innerHTML='<div class="wtopMob"><button id="wsbBurger" type="button" aria-label="Мәзір" aria-expanded="false">'+ic('<path d="M4 7h16M4 12h16M4 17h16"/>')+'</button></div>'+
 '<div class="wtopT"><span class="wtopEy"></span><span class="wtopH"></span></div><div class="wtopTools"></div>';
if(brand){const b2=brand.cloneNode(true);b2.removeAttribute('id');b2.style.cursor='pointer';b2.onclick=goHome;top.querySelector('.wtopMob').appendChild(b2)}
const tools=top.querySelector('.wtopTools');
[...row.children].forEach(el=>{if(el===brand||el.classList.contains('navbtn')||el.classList.contains('wsbHd')||el.classList.contains('navspacer'))return;tools.appendChild(el)});
row.querySelector('.navspacer')&&row.querySelector('.navspacer').remove();
nav.insertAdjacentElement('afterend',top);
const lb=document.getElementById('lessonBtn'),pb=document.getElementById('palBtn');
if(lb)lb.innerHTML=ic('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v5"/>');
if(pb)pb.innerHTML=ic('<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.5-.2-.9-.5-1.2a1.6 1.6 0 0 1 1.2-2.7H16a5 5 0 0 0 5-5C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>');

/* 2. Сол жақ панель: логотип + жию түймесі, бөлім атауы, белгішесі бар батырмалар */
const head=document.createElement('div');head.className='wsbHead';
if(brand){brand.style.cursor='pointer';brand.onclick=goHome;head.appendChild(brand)}
const tog=document.createElement('button');tog.type='button';tog.className='wsbTog';tog.setAttribute('aria-label','Мәзірді жию');tog.title='Мәзірді жию';
tog.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';head.appendChild(tog);
row.insertBefore(head,row.firstChild);
/* Мәзір рөлге қарай бөлек: data-for="s" — оқушы мен қонақ, data-for="t" — мұғалім (CSS жасырады) */
row.querySelectorAll('.navbtn').forEach(b=>{const s=b.dataset.sec,lab=b.dataset.label||LABELS[s]||b.textContent.replace(/^[^А-Яа-яӘәҒғҚқҢңӨөҰұҮүҺһІіA-Za-z]+/,'').trim();
  b.innerHTML='<span class="wsbIc">'+ic(ICONS[b.dataset.ic||s]||'<circle cx="12" cy="12" r="8"/>')+'</span><span class="wsbTx"></span>';b.querySelector('.wsbTx').textContent=lab;b.title=lab});
const fill=document.createElement('div');fill.className='wsbFill';row.appendChild(fill);
const foot=document.createElement('div');foot.className='wsbFoot';foot.innerHTML='<b>Сұрақ бар ма?</b><br>WhatsApp, Telegram: +7 707 715 8770';row.appendChild(foot);

/* 3. Ашу/жабу: телефонда — сырғымалы панель, компьютерде — тар жолаққа жию */
const shade=document.createElement('div');shade.id='wsbShade';body.appendChild(shade);
const burger=document.getElementById('wsbBurger');
const setOpen=o=>{body.classList.toggle('wsbOpen',o);burger.setAttribute('aria-expanded',o?'true':'false')};
burger.onclick=()=>setOpen(!body.classList.contains('wsbOpen'));shade.onclick=()=>setOpen(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
const setRail=r=>{body.classList.toggle('wrail',r);ls.set('woi_rail',r?'1':'0');const t=r?'Мәзірді ашу':'Мәзірді жию';tog.title=t;tog.setAttribute('aria-label',t)};
tog.onclick=()=>setRail(!body.classList.contains('wrail'));setRail(ls.get('woi_rail')==='1');

/* 4. Бөлім ауысқанда: жоғарғы жолақтағы атау жаңарады, телефонда мәзір жабылады */
const eyEl=top.querySelector('.wtopEy'),hEl=top.querySelector('.wtopH');
function sync(id){id=id||(document.querySelector('section.active')||{}).id||'home';const key=id==='trainer'?'bank':id,t=isA()?'a':isT()?'t':'s';let tv=typeof TCH_VIEW!=='undefined'?TCH_VIEW:'dash';if(t==='a'&&(tv==='students'||tv==='dash'))tv='classes';let lab='';
  row.querySelectorAll('.navbtn').forEach(b=>{const on=b.dataset.for===t&&b.dataset.sec===key&&(!b.dataset.tv||b.dataset.tv===tv);b.classList.toggle('active',on);if(on)lab=b.title});
  eyEl.textContent=id==='tch'&&t==='a'?'Әкімші панелі':EYEBROW[id]||'WOI';hEl.textContent=id==='trainer'?'Тренажер':(lab||LABELS[key]||'');setOpen(false);window.scrollTo(0,0)}
window.woiSync=sync;
const _ss=window.showSection;if(typeof _ss==='function'){window.showSection=function(id){const r=_ss.apply(this,arguments);try{sync(id)}catch(e){}return r}}
row.querySelectorAll('.navbtn').forEach(b=>b.onclick=()=>b.dataset.tv?tchGo(b.dataset.tv):b.dataset.sec==='me'?profOpen():window.showSection(b.dataset.sec));
body.classList.add('wsh');sync();
}catch(e){console.error('woi-shell',e)}})();

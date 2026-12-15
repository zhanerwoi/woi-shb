/* ---------- монета беру ---------- */
let toastT=null,wrOn=false;
function toast(n,why,tab){let t=$('#coinToast');if(!t){t=document.createElement('div');t.id='coinToast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}
 t.innerHTML='<b>'+(n>0?'+'+n+' '+COIN:'🎯')+'</b>'+'<span>'+E(why||'')+'</span><a href="#" id="ctGo">Гардероб →</a>';t.classList.remove('on');void t.offsetWidth;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3400);
 const go=$('#ctGo');if(go)go.onclick=e=>{e.preventDefault();t.classList.remove('on');if(tab)TAB=tab;showSection('wardrobe')}}
function awardDia(n,why){n=Math.round(n);if(!(n>0))return;const g=load();g.dia=(g.dia||0)+n;g.diaE=(g.diaE||0)+n;save(g);toastDia(n,why);refreshNav();if(wrOn)renderAll()}
function toastDia(n,why){toast(0,why,'ninja');const t=$('#coinToast');if(t){const b=t.querySelector('b');if(b)b.innerHTML='+'+n+' '+DIA}}
function award(n,why,tab){n=Math.round(n);if(!(n>0))return;const g=load();g.coins+=n;g.earned+=n;save(g);toast(n,why,tab);refreshNav();if(wrOn)renderAll()}

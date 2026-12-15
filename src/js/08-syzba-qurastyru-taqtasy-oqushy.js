
/* ===== СЫЗБА ҚҰРАСТЫРУ ТАҚТАСЫ: оқушы сызбаны өзі салады ===== */
(function(){
const W=600,H=420,LET='ABCDEFGHKLMNOPQRSTUVWXYZ',SV='http://www.w3.org/2000/svg';
const KEY=()=>typeof K==='function'?K('woi_boards'):'woi_boards';
const E=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let TAB='mine',TOOL='move',GRID=true,UID=0;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const TOOLS=[['move','↖','Жылжыту','Нүктені немесе жазуды сүйреп жылжыт'],['pt','•','Нүкте','Бос жерді бас — нүкте қойылады'],
['seg','╱','Кесінді','Екі нүктені бас (бос жерді бассаң, жаңа нүкте пайда болады)'],['line','⟷','Түзу','Түзу өтетін екі нүктені бас'],
['circ','◯','Шеңбер','Алдымен центрін, содан кейін шеңбердегі нүктені бас'],
['tan','⌒','Жанама','Алдымен шеңберді, сосын нүктені бас: сырттағы нүктеден екі жанама, шеңбердегі нүктеде сол нүктедегі жанама жүргізіледі'],
['int','✕','Қиылысу','Қиылысатын екі сызықты (кесінді, түзу немесе шеңбер) бас — қиылысу нүктелері қойылады'],
['ang','∠','Бұрыш','Бұрыш: 1-нүкте, содан төбесі, содан 2-нүкте'],
['name','Aa','Атау','Нүктені немесе жазуды бас — атын өзгертесің'],['txt','T','Жазу','Бос жерді бас — жазу қосасың (мысалы: OK = 6)'],['del','⌫','Өшіру','Өшіргің келген затты бас']];
function load(){try{return JSON.parse(localStorage.getItem(KEY())||'{}')}catch(e){return{}}}
function store(pid,D){const a=load();a[pid]=D;try{localStorage.setItem(KEY(),JSON.stringify(a))}catch(e){}try{if(typeof cloudPush==='function')cloudPush()}catch(e){}}

/* woiFig(fig, pid, opt)
   fig  — сызба орны; ішінде #bkOrig немесе .bdOrig (дайын сызба) болса, екі қойынды шығады, болмаса тек бос тақта.
   pid  — сызбаны сақтау кілті; null болса сызба тек осы бетте тұрады.
   opt.tab — алғашқы қойынды ('mine' | 'orig'). Берілмесе, есептер қорының ортақ қойындысы қолданылады. */
window.woiFig=function(fig,pid,opt){
 if(!fig)return;opt=opt||{};
 const orig=fig.querySelector('#bkOrig,.bdOrig'),free=!orig,mem=pid==null,gid='bdG'+(++UID);
 if(fig.dataset.bd)return;fig.dataset.bd='1';
 let tab=free?'mine':(opt.tab||TAB);
 let D=(!mem&&load()[pid])||{o:[],n:1},hist=[],pend=[],drag=null,note='';
 const byId=id=>D.o.find(o=>o.id===id);
 if(!free)fig.insertAdjacentHTML('afterbegin','<div class="bdTabs"><button type="button" class="bkChip" data-tab="mine">✏️ Өз сызбам</button><button type="button" class="bkChip" data-tab="orig">🖼 Берілген сызба</button></div>');
 const mine=document.createElement('div');mine.className='bdMine';
 mine.innerHTML='<div class="bdBar">'+TOOLS.map(t=>`<button type="button" class="bkChip" data-tool="${t[0]}"><b>${t[1]}</b> ${t[2]}</button>`).join('')+'</div>'+
 '<div class="bdMsg" aria-live="polite"></div>'+
 `<svg class="bdSvg" viewBox="0 0 ${W} ${H}" xmlns="${SV}" role="img" aria-label="Сызба салу тақтасы"></svg>`+
 '<div class="bdBar"><button type="button" class="bkChip" data-act="undo">↶ Артқа</button><button type="button" class="bkChip" data-act="grid">▦ Тор</button><button type="button" class="bkChip" data-act="clr">Тазалау</button></div>';
 fig.appendChild(mine);
 const svg=mine.querySelector('svg'),msg=mine.querySelector('.bdMsg');

 /* ---------- геометрия ---------- */
 function P(o){if(!o)return null;if(!o.dep)return{x:o.x,y:o.y};const d=o.dep;
  if(d.k==='tan'){const c=byId(d.c),p=P(byId(d.p));if(!c||!p)return null;const a=P(byId(c.o)),b=P(byId(c.p));if(!a||!b)return null;const R=dist(a,b),dd=dist(a,p);if(dd<=R+1e-6)return null;const g=Math.atan2(p.y-a.y,p.x-a.x)+d.s*Math.acos(R/dd);return{x:a.x+R*Math.cos(g),y:a.y+R*Math.sin(g)}}
  if(d.k==='perp'){const c=byId(d.c),p=P(byId(d.p));if(!c||!p)return null;const a=P(byId(c.o));if(!a)return null;return{x:p.x-(p.y-a.y),y:p.y+(p.x-a.x)}}
  if(d.k==='int'){const r=inter(byId(d.a),byId(d.b));return r[d.i]||null}return null}
 function prim(o){if(!o)return null;if(o.t==='c'){const a=P(byId(o.o)),b=P(byId(o.p));return a&&b?{k:'c',x:a.x,y:a.y,r:dist(a,b)}:null}
  if(o.t==='s'||o.t==='l'){const a=P(byId(o.a)),b=P(byId(o.b));return a&&b?{k:o.t,a,b}:null}return null}
 function ll(a,b){const d1={x:a.b.x-a.a.x,y:a.b.y-a.a.y},d2={x:b.b.x-b.a.x,y:b.b.y-b.a.y},den=d1.x*d2.y-d1.y*d2.x;if(Math.abs(den)<1e-9)return[null];
  const w={x:b.a.x-a.a.x,y:b.a.y-a.a.y},t=(w.x*d2.y-w.y*d2.x)/den,u=(w.x*d1.y-w.y*d1.x)/den;
  if(a.k==='s'&&(t<-1e-9||t>1+1e-9))return[null];if(b.k==='s'&&(u<-1e-9||u>1+1e-9))return[null];return[{x:a.a.x+t*d1.x,y:a.a.y+t*d1.y}]}
 function lc(l,c){const d={x:l.b.x-l.a.x,y:l.b.y-l.a.y},f={x:l.a.x-c.x,y:l.a.y-c.y},A=d.x*d.x+d.y*d.y,B=2*(f.x*d.x+f.y*d.y),C=f.x*f.x+f.y*f.y-c.r*c.r,D2=B*B-4*A*C;if(A<1e-9||D2<0)return[null,null];
  const q=Math.sqrt(D2);return[(-B-q)/(2*A),(-B+q)/(2*A)].map(t=>l.k==='s'&&(t<-1e-9||t>1+1e-9)?null:{x:l.a.x+t*d.x,y:l.a.y+t*d.y})}
 function cc(a,b){const d=Math.hypot(b.x-a.x,b.y-a.y);if(d<1e-9||d>a.r+b.r||d<Math.abs(a.r-b.r))return[null,null];const m=(a.r*a.r-b.r*b.r+d*d)/(2*d),h=Math.sqrt(Math.max(0,a.r*a.r-m*m)),ux=(b.x-a.x)/d,uy=(b.y-a.y)/d,mx=a.x+m*ux,my=a.y+m*uy;
  return[{x:mx-h*uy,y:my+h*ux},{x:mx+h*uy,y:my-h*ux}]}
 function inter(A,B){const a=prim(A),b=prim(B);if(!a||!b)return[];if(a.k!=='c'&&b.k!=='c')return ll(a,b);if(a.k==='c'&&b.k==='c')return cc(a,b);return a.k==='c'?lc(b,a):lc(a,b)}
 const dSeg=(p,a,b,inf)=>{const dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy;if(L<1e-9)return dist(p,a);let t=((p.x-a.x)*dx+(p.y-a.y)*dy)/L;if(!inf)t=Math.max(0,Math.min(1,t));return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)};

 /* ---------- қосалқы ---------- */
 const refs=o=>o.t==='p'?(o.dep?(o.dep.k==='int'?[o.dep.a,o.dep.b]:[o.dep.c,o.dep.p]):[]):o.t==='c'?[o.o,o.p]:o.t==='ang'?[o.a,o.v,o.c]:o.t==='s'||o.t==='l'?[o.a,o.b]:[];
 function remove(id){const ids=new Set([id]);let ch=true;while(ch){ch=false;D.o.forEach(o=>{if(!ids.has(o.id)&&refs(o).some(r=>ids.has(r))){ids.add(o.id);ch=true}})}D.o=D.o.filter(o=>!ids.has(o.id))}
 const snap=()=>{hist.push(JSON.stringify(D));if(hist.length>60)hist.shift()};
 const save=()=>{if(!mem)store(pid,D)};
 const add=o=>{o.id=D.n++;D.o.push(o);return o.id};
 const nextName=()=>{const u=new Set(D.o.filter(o=>o.t==='p').map(o=>o.n));for(const c of LET)if(!u.has(c))return c;for(let i=1;;i++)for(const c of LET)if(!u.has(c+i))return c+i};
 const xy=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
 const tol=()=>14*W/svg.getBoundingClientRect().width;
 const clamp=p=>({x:Math.max(4,Math.min(W-4,p.x)),y:Math.max(4,Math.min(H-4,p.y))});
 function hitPt(p){let b=null,bd=tol();D.o.forEach(o=>{if(o.t!=='p'||o.hid)return;const q=P(o);if(!q)return;const d=dist(p,q);if(d<=bd){bd=d;b=o}});return b}
 function hitTxt(p){let b=null,bd=26;D.o.forEach(o=>{let q=null;if(o.t==='txt')q={x:o.x,y:o.y};else if(o.t==='ang'){const v=P(byId(o.v));if(v)q={x:v.x+30,y:v.y}}if(!q)return;const d=dist(p,q);if(d<=bd){bd=d;b=o}});return b}
 function hitLine(p,kinds){let b=null,bd=tol()*.8;D.o.forEach(o=>{if(kinds.indexOf(o.t)<0)return;const m=prim(o);if(!m)return;const d=m.k==='c'?Math.abs(Math.hypot(p.x-m.x,p.y-m.y)-m.r):dSeg(p,m.a,m.b,m.k==='l');if(d<=bd){bd=d;b=o}});return b}
 const mk=(p,label)=>{const h=hitPt(p);if(h)return h.id;const q=clamp(p);return add({t:'p',x:q.x,y:q.y,n:label===false?'':nextName(),rim:label===false})};
 const setMsg=t=>{note=t;draw()};

 /* ---------- сызу ---------- */
 function draw(){
  let s='<defs><pattern id="'+gid+'" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="var(--line)"/></pattern></defs>';
  s+=`<rect width="${W}" height="${H}" fill="var(--panel)"/>`+(GRID?`<rect width="${W}" height="${H}" fill="url(#${gid})"/>`:'');
  D.o.forEach(o=>{const m=prim(o);if(!m)return;
   if(m.k==='c')s+=`<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
   else if(m.k==='s')s+=`<line x1="${m.a.x}" y1="${m.a.y}" x2="${m.b.x}" y2="${m.b.y}" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>`;
   else{const dx=m.b.x-m.a.x,dy=m.b.y-m.a.y,L=Math.hypot(dx,dy)||1,k=3000/L;s+=`<line x1="${m.a.x-dx*k}" y1="${m.a.y-dy*k}" x2="${m.a.x+dx*k}" y2="${m.a.y+dy*k}" stroke="var(--ink)" stroke-width="2"/>`}});
  D.o.forEach(o=>{if(o.t!=='ang')return;const a=P(byId(o.a)),v=P(byId(o.v)),c=P(byId(o.c));if(!a||!v||!c)return;
   const ua=Math.atan2(a.y-v.y,a.x-v.x),uc=Math.atan2(c.y-v.y,c.x-v.x),r=26;let df=uc-ua;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;
   const deg=Math.round(Math.abs(df)*1800/Math.PI)/10,mid=ua+df/2;
   s+=`<path d="M${v.x+r*Math.cos(ua)} ${v.y+r*Math.sin(ua)} A${r} ${r} 0 0 ${df>0?1:0} ${v.x+r*Math.cos(uc)} ${v.y+r*Math.sin(uc)}" fill="none" stroke="var(--brand)" stroke-width="2"/>`+
   `<text x="${v.x+(r+14)*Math.cos(mid)}" y="${v.y+(r+14)*Math.sin(mid)+4}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">${deg}°</text>`});
  D.o.forEach(o=>{if(o.t!=='p'||o.hid)return;const q=P(o);if(!q)return;const on=pend.indexOf(o.id)>=0,r=o.rim?3:4.5;
   s+=`<circle cx="${q.x}" cy="${q.y}" r="${on?7:r}" fill="${on?'var(--brand)':'var(--ink)'}"/>`+(o.n?`<text x="${q.x+8}" y="${q.y-8}" font-size="17" font-weight="700" font-style="italic" fill="var(--ink)" font-family="Georgia,serif">${E(o.n)}</text>`:'')});
  D.o.forEach(o=>{if(o.t==='txt')s+=`<text x="${o.x}" y="${o.y}" font-size="16" fill="var(--brand)" font-weight="600">${E(o.s)}</text>`});
  D.o.forEach(o=>{if(o.t==='c'&&pend.indexOf(o.id)>=0){const m=prim(o);if(m)s+=`<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="none" stroke="var(--brand)" stroke-width="4" opacity=".35"/>`}});
  if(!D.o.length)s+=`<text x="${W/2}" y="${H/2}" text-anchor="middle" font-size="16" fill="var(--ink-soft)">Құралды таңдап, сызбаңды осында сал</text>`;
  svg.innerHTML=s;
  mine.querySelectorAll('[data-tool]').forEach(b=>b.classList.toggle('on',b.dataset.tool===TOOL));
  mine.querySelector('[data-act=grid]').classList.toggle('on',GRID);
  const t=TOOLS.find(x=>x[0]===TOOL);msg.textContent=note||(t[3]+(pend.length?' — ✓ '+pend.length:''));
 }

 /* ---------- әрекеттер ---------- */
 function click(p){
  note='';
  if(TOOL==='pt'){if(!hitPt(p)){snap();mk(p);save()}}
  else if(TOOL==='seg'||TOOL==='line'){snap();const id=mk(p);if(!pend.length)pend=[id];else if(pend[0]!==id){add({t:TOOL==='seg'?'s':'l',a:pend[0],b:id});pend=[];save()}else hist.pop()}
  else if(TOOL==='circ'){snap();const id=mk(p,pend.length?false:true);if(!pend.length)pend=[id];else if(pend[0]!==id){add({t:'c',o:pend[0],p:id});pend=[];save()}else hist.pop()}
  else if(TOOL==='tan'){
   if(!pend.length){const c=hitLine(p,['c']);if(!c){note='Алдымен шеңберді бас';return draw()}pend=[c.id]}
   else{const c=byId(pend[0]),O=P(byId(c.o)),R=dist(O,P(byId(c.p)));snap();const id=mk(p),Q=P(byId(id)),d=dist(O,Q);
    if(Math.abs(d-R)<tol()*.7){const h=add({t:'p',dep:{k:'perp',c:c.id,p:id},hid:true});add({t:'l',a:id,b:h});pend=[];save()}
    else if(d>R){const t1=add({t:'p',dep:{k:'tan',c:c.id,p:id,s:1},n:nextName()});const t2=add({t:'p',dep:{k:'tan',c:c.id,p:id,s:-1},n:nextName()});add({t:'s',a:id,b:t1});add({t:'s',a:id,b:t2});pend=[];save()}
    else{hist.pop();note='Нүкте шеңбердің ішінде: жанама жүргізілмейді. Шеңберден тыс нүктені бас'}}}
  else if(TOOL==='int'){const o=hitLine(p,['s','l','c']);if(!o){note='Сызықты дәлірек бас';return draw()}
   if(!pend.length)pend=[o.id];else if(pend[0]!==o.id){const r=inter(byId(pend[0]),o);let n=0;snap();r.forEach((q,i)=>{if(q){add({t:'p',dep:{k:'int',a:pend[0],b:o.id,i},n:nextName()});n++}});if(n){save()}else{hist.pop();note='Бұл сызықтар қиылыспайды (кесінді болса, оның ұзындығы жетпеуі мүмкін)'}pend=[]}}
  else if(TOOL==='ang'){snap();const id=mk(p);pend.push(id);if(pend.length===3){if(new Set(pend).size===3){add({t:'ang',a:pend[0],v:pend[1],c:pend[2]});save()}else{hist.pop();note='Үш түрлі нүкте керек'}pend=[]}}
  else if(TOOL==='name'){const o=hitPt(p)||hitTxt(p);if(o&&o.t==='p'){const v=prompt('Нүктенің аты',o.n);if(v!==null){snap();o.n=v.trim().slice(0,4);save()}}else if(o&&o.t==='txt'){const v=prompt('Жазу',o.s);if(v!==null){snap();if(v.trim())o.s=v.trim().slice(0,40);else remove(o.id);save()}}}
  else if(TOOL==='txt'){if(!hitTxt(p)){const v=prompt('Жазу (мысалы: OK = 6)','');if(v&&v.trim()){snap();const q=clamp(p);add({t:'txt',x:q.x,y:q.y,s:v.trim().slice(0,40)});save()}}}
  else if(TOOL==='del'){const o=hitPt(p)||hitTxt(p)||hitLine(p,['s','l','c']);if(o){snap();remove(o.id);save()}}
  draw();
 }
 svg.addEventListener('pointerdown',e=>{e.preventDefault();const p=xy(e);
  if(TOOL==='move'){const o=hitPt(p)&&!hitPt(p).dep?hitPt(p):hitTxt(p);if(o&&o.t!=='ang'){snap();drag=o;try{svg.setPointerCapture(e.pointerId)}catch(x){}}}
  else click(p)});
 svg.addEventListener('pointermove',e=>{if(!drag)return;const q=clamp(xy(e));drag.x=q.x;drag.y=q.y;draw()});
 const up=()=>{if(drag){drag=null;save()}};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);

 mine.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.tool){TOOL=b.dataset.tool;pend=[];note='';draw()}
  else if(b.dataset.act==='undo'){if(hist.length){D=JSON.parse(hist.pop());pend=[];save();draw()}}
  else if(b.dataset.act==='grid'){GRID=!GRID;draw()}
  else if(b.dataset.act==='clr'){if(D.o.length&&confirm('Бүкіл сызбаны тазалау керек пе?')){snap();D={o:[],n:1};pend=[];save();draw()}}});
 if(!free)fig.querySelector('.bdTabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;if(!opt.tab)TAB=tab;show()}});
 function show(){fig.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));if(orig)orig.style.display=tab==='orig'?'flex':'none';mine.style.display=tab==='mine'?'block':'none';if(tab==='mine')draw()}
 show();
};
})();

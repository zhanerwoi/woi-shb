/* ---------- КОМБИНАЦИЯЛАР ---------- */
const TRI=(o)=>AX(Object.assign({},o,{P:Object.assign({A:[60,215],B:[240,215],S:[150,35],O:[150,215]},o.P||{}),poly:[['A','B','S']]}));
Q('cb',2,{n:'Конусқа іштей шар',q:'Конустың табан радиусы 6 см, биіктігі 8 см. Конусқа іштей сызылған шардың радиусын тап.',a:3,unit:'см',hint:'Осьтік қимада: үшбұрышқа іштей сызылған шеңбер, ρ = S/p.',st:['l = 10 см. Осьтік үшбұрыш: табаны 12, бүйір қабырғалары 10.','S = ½·12·8 = 48, p = (12 + 10 + 10)/2 = 16.','ρ = 48/16 = 3 см.'],d:{raw:TRI({P:{S:[150,95],I:[150,170]},circ:[['I',45]],s:[['S','O','',0]],l:{S:'S',A:'A',B:'B'},ld:{S:[0,-8],A:[-12,5],B:[12,5]}})}});
Q('cb',2,{n:'Конусқа сырттай шар',q:'Конустың табан радиусы 6 см, биіктігі 8 см. Конусқа сырттай сызылған шардың радиусын тап.',a:6.25,unit:'см',hint:'Шардың центрі биіктікте жатады: R² = r² + (h − R)².',st:['R² = 36 + (8 − R)² → 16R = 100.','R = 6,25 см. (Немесе R = l²/(2h) = 100/16.)'],fb:[[5,'Бұл жасаушының жартысы. Центр биіктікте, төбеден R қашықтықта.']],d:{raw:AX({P:{A:[78,180],B:[222,180],S:[150,84],Q:[150,159]},poly:[['A','B','S']],circ:[['Q',75]],s:[['Q','A','R',1]]})}});
Q('cb',2,{n:'Цилиндрге сырттай шар',q:'Цилиндрдің табан радиусы 3 см, биіктігі 8 см. Цилиндрге сырттай сызылған шардың радиусын тап.',a:5,unit:'см',hint:'Шардың центрі — осьтік қиманың центрі.',st:['R² = r² + (h/2)² = 9 + 16 = 25.','R = 5 см.'],d:{raw:AX({P:{A:[96,197],B:[204,197],C:[204,53],D:[96,53],I:[150,125]},poly:[['A','B','C','D']],circ:[['I',90]],s:[['I','C','R',1]]})}});
Q('cb',2,{n:'Архимед қатынасы',type:'choice',q:'Шар цилиндрге іштей сызылған. Шар мен цилиндрдің көлемдерінің қатынасы қандай?',o:['2 : 3','1 : 2','3 : 4','1 : 3'],a:0,hint:'Цилиндрге шар іштей сызылса, r = R, h = 2R.',st:['V шар = 4πR³/3, V цил = πR²·2R = 2πR³.','(4/3) : 2 = 2 : 3.']});
Q('cb',3,{n:'Шарға іштей куб',q:'Қыры 2√3 см куб шарға іштей сызылған. Шардың көлемін тап.',a:36*PI,pi:1,ad:'36π',unit:'см³',hint:'Шардың диаметрі — кубтың диагоналі.',st:['d = a√3 = 2√3·√3 = 6 см, R = 3 см.','V = 4π·27/3 = 36π см³.'],fb:[[4*PI*Math.pow(Math.sqrt(3),3)/3,'Кубтың қырының жартысы — іштей шардың радиусы. Сырттай шар үшін диагональдың жартысын ал.']]});
Q('cb',3,{n:'Конусқа іштей цилиндр',q:'Конустың табан радиусы 6 см, биіктігі 12 см. Конусқа биіктігі 4 см цилиндр іштей сызылған (төменгі табаны конус табанында). Цилиндрдің көлемін тап.',a:64*PI,pi:1,ad:'64π',unit:'см³',hint:'Цилиндрдің жоғарғы табаны конустан ұқсас кіші конус кеседі.',st:['ρ/6 = (12 − 4)/12 → ρ = 4 см.','V = π·16·4 = 64π см³.'],d:{raw:TRI({P:{C1:[90,215],C2:[210,215],C3:[210,155],C4:[90,155]},s:[['C1','C4','',1],['C4','C3','',1],['C3','C2','',1]]})}});
Q('cb',3,{n:'Конусқа іштей пирамида',q:'Дұрыс төртбұрышты пирамиданың табан қабырғасы 6√2 см, биіктігі 8 см. Пирамидаға сырттай сызылған конустың бүйір бетінің ауданын тап.',a:60*PI,pi:1,ad:'60π',unit:'см²',hint:'Конустың табан шеңбері пирамида табанына сырттай сызылған, төбесі ортақ.',st:['r = табанның жарты диагоналі = 6√2·√2/2 = 6 см.','l = √(36 + 64) = 10 см.','S = πrl = 60π см².'],fb:[[48*PI,'Радиус ретінде табанның жарты диагоналін ал (сырттай шеңбер).']]});
Q('cb',2,{n:'Пирамидаға іштей конус',q:'Дұрыс төртбұрышты пирамиданың табан қабырғасы 8 см, биіктігі 3 см. Пирамидаға іштей сызылған конустың көлемін тап.',a:16*PI,pi:1,ad:'16π',unit:'см³',hint:'Конустың табаны пирамида табанына іштей сызылған дөңгелек: r = a/2.',st:['r = 4 см, h = 3 см.','V = ⅓π·16·3 = 16π см³.']});
}

const cnt={};T.forEach(x=>{cnt[x.t]=(cnt[x.t]||0)+1;x.num=String(cnt[x.t]).padStart(2,'0');const b=BT.find(z=>z[0]===x.t);x.code=b[1]+'-'+x.num;x.id=x.t+'-'+x.num});T.forEach((x,i)=>{x.gn=i+1});
const ld=['','Жеңіл','Орта','Қиын'];
let st={},cur=null,ft='all',ff='all',sel=null;
const load=()=>{try{st=JSON.parse(localStorage.getItem(K('woi_bank'))||'{}')}catch(e){st={}}};
const save=()=>{try{localStorage.setItem(K('woi_bank'),JSON.stringify(st));localStorage.setItem(K('woi_upd'),String(Date.now()));cloudPush()}catch(e){}};
const g=id=>st[id]||{};
function svg(d){if(d&&d.raw)return d.raw;if(!d)return'<div class="bkNoFig">Бұл есепке сызба қажет емес</div>';const cx=150,cy=125,R=90,P={};
for(const k in d.P){const a=d.P[k]*PI/180;P[k]=[cx+R*Math.cos(a),cy-R*Math.sin(a)]}
for(const k in d.X)P[k]=[cx+d.X[k][0]*R,cy-d.X[k][1]*R];if(d.O)P.O=[cx,cy];
for(const k in d.M){const[a,b]=d.M[k];P[k]=[(P[a][0]+P[b][0])/2,(P[a][1]+P[b][1])/2]}
let h=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--brand)" stroke-width="2.2"/>`;
(d.arc||[]).forEach(([a,b])=>{const p=n=>[cx+R*Math.cos(n*PI/180),cy-R*Math.sin(n*PI/180)],A=p(a),B=p(b);h+=`<path d="M${A[0]} ${A[1]}A${R} ${R} 0 ${(b-a+360)%360>180?1:0} 0 ${B[0]} ${B[1]}" fill="none" stroke="#c6a45a" stroke-width="5"/>`});
(d.s||[]).forEach(s=>{const a=P[s[0]],b=P[s[1]];if(a&&b)h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--ink)" stroke-width="1.8"/>`});
(d.rt||[]).forEach(([v,a,b])=>{const V=P[v],A=P[a],B=P[b],u=q=>{const l=Math.hypot(q[0]-V[0],q[1]-V[1])||1;return[(q[0]-V[0])/l*9,(q[1]-V[1])/l*9]},x=u(A),y=u(B);h+=`<path d="M${V[0]+x[0]} ${V[1]+x[1]}l${y[0]} ${y[1]}l${-x[0]} ${-x[1]}" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`});
for(const k in P){const p=P[k],onC=d.P&&k in d.P;let dx,dy;if(onC){const v=[p[0]-cx,p[1]-cy],l=Math.hypot(...v)||1;dx=v[0]/l*14-4;dy=v[1]/l*14+4}else if(k==='O'){dx=7;dy=15}else{dx=7;dy=-7}
h+=`<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="var(--ink)"/><text x="${p[0]+dx}" y="${p[1]+dy}" font-size="14" font-weight="700" fill="var(--ink)">${k}</text>`}
(d.n||[]).forEach(([x,y,t])=>h+=`<text x="${cx+x*R}" y="${cy-y*R}" font-size="13" fill="var(--brand)" font-weight="700">${t}</text>`);
return`<svg viewBox="${d.vb||'0 0 300 250'}" role="img" aria-label="Есеп сызбасы" style="width:100%;max-width:420px;height:auto">${h}</svg>`}
const norm=s=>String(s).toLowerCase().replace(/,/g,'.').replace(/pi/g,'π').replace(/sqrt\(?(\d+(?:\.\d+)?)\)?/g,'√$1').replace(/[°²]/g,'').replace(/[а-яәіңғүұқөһё]+\.?/g,'').replace(/^[a-z]+\s*=/,'').replace(/\s+/g,'').replace(/(\d|\))(π|√)/g,'$1*$2').replace(/π(\d)/g,'π*$1').replace(/−/g,'-');
function parse(s){const n=norm(s);if(!n||!/^[0-9+\-*/.()π√]+$/.test(n))return NaN;try{const v=Function('"use strict";return ('+n.replace(/π/g,'Math.PI').replace(/√(\d+(?:\.\d+)?)/g,'Math.sqrt($1)')+')')();return typeof v==='number'?v:NaN}catch(e){return NaN}}
function judge(x,val){const vs=Array.isArray(val)?val:[val],as=Array.isArray(x.a)?x.a:[x.a],vv=vs.map(parse);
if(vv.some(isNaN))return{ok:false,msg:'Жауапты сан түрінде жаз (мысалы, 12, 7.5, 15/2, 4π немесе 6√3).'};
const eq=(u,w)=>Math.abs(u-w)<=1e-6*Math.max(1,Math.abs(w));
if(vv.every((v,k)=>eq(v,as[k])))return{ok:true};
for(const[w,m]of x.fb||[])if(vv.some(v=>eq(v,w)))return{ok:false,msg:m};
return{ok:false,msg:as.length>1?'Кемінде бір жауап сәйкес келмеді. Әр кесіндіні жеке тексер, «Көмек» шешу бағытын көрсетеді.':'Жауап сәйкес келмеді. Сызбадағы берілгендерді қайта қарап, «Көмек» батырмасын бас.'}}
function list(){return T.filter(x=>(ft==='all'||x.t===ft||(ft==='circ'&&!POLYT.has(x.t)&&!REVT.has(x.t)&&!G10T.has(x.t)&&!PLANT.has(x.t))||(ft==='plan'&&PLANT.has(x.t))||(ft==='g10'&&G10T.has(x.t))||(ft==='poly'&&POLYT.has(x.t))||(ft==='rev'&&REVT.has(x.t)))&&(ff==='all'||(ff==='new'&&!g(x.id).s)||(ff==='ok'&&g(x.id).s==='ok')||(ff==='bad'&&g(x.id).s==='bad')||(ff==='fav'&&g(x.id).f)||(ff==='hard'&&x.lv===3)))}
const ico=x=>{const s=g(x.id);return(s.s==='ok'?'✓':s.s==='bad'?'✗':'')+(s.f?'★':'')};
const stx=x=>{const s=g(x.id);return(s.s==='ok'?'дұрыс орындалған':s.s==='bad'?'қате, қайта орындау керек':'басталмаған')+(s.f?', таңдаулы':'')};
function render(){load();const el=document.getElementById('bankRoot');if(!el)return;if(cur)return renderTask(el);
const done=T.filter(x=>g(x.id).s==='ok').length;
const FL=[['all','Барлық есептер'],['new','Орындалмаған'],['ok','Дұрыс орындалған'],['bad','Қайта орындау керек'],['fav','Таңдаулылар'],['hard','Қиын есептер']];
const L=list();
el.innerHTML=`<h2 style="font-size:28px">Есептер қоры</h2><div style="height:12px"></div>

<div class="bkChips" role="group" aria-label="Бөлім">${[['all','Барлық бөлім'],['plan','Планиметрия'],['circ','Шеңбер'],['poly','Көпжақтар'],['g10','10-сынып стереометриясы'],['rev','Айналу денелері']].map(([k,l])=>`<button class="bkChip${ft===k?' on':''}" data-t="${k}">${l}</button>`).join('')}</div>
<div class="bkChips" role="group" aria-label="Сүзгі">${FL.map(([k,l])=>`<button class="bkChip${ff===k?' on':''}" data-f="${k}">${l}</button>`).join('')}</div>
<div class="bkGrid">${L.map(x=>`<button class="bkNum ${g(x.id).s||''}" data-id="${x.id}" aria-label="Есеп ${x.gn}, ${ld[x.lv]}, ${stx(x)}"><b>${x.gn}</b><span class="bkIc">${ico(x)}</span><span class="bkLv">${'●'.repeat(x.lv)}</span></button>`).join('')||'<p>Бұл сүзгіге сай есеп жоқ.</p>'}</div>`;
el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ft=b.dataset.t;render()});el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{ff=b.dataset.f;render()});el.querySelectorAll('.bkNum').forEach(b=>b.onclick=()=>{cur=b.dataset.id;sel=null;render()})}
function renderTask(el){const x=T.find(z=>z.id===cur),L=list(),i=L.findIndex(z=>z.id===cur),s=g(cur);
const ans=x.type==='choice'?`<div class="bkOpts">${x.o.map((o,k)=>`<button class="bkOpt${sel===k?' on':''}" data-k="${k}">${esc(o)}</button>`).join('')}</div>`:(Array.isArray(x.a)?x.a.map((_,k)=>`<label for="bkIn${k}" style="font-weight:600">${x.al[k]}:</label><input id="bkIn${k}" class="bkIn bkInM" inputmode="${x.ad?'text':'decimal'}" autocomplete="off" placeholder="санды жаз">`).join(''):`<label for="bkIn" style="font-weight:600">Жауабың${x.unit?' ('+x.unit+')':''}:</label><input id="bkIn" class="bkIn" inputmode="${x.ad?'text':'decimal'}" autocomplete="off" placeholder="${x.pi||x.sq?'мысалы: 4π немесе 6√3':'санды жаз'}">`);
el.innerHTML=`<button class="btn ghost" id="bkBack">← Есептер тізімі</button>
<div class="bkHead"><span class="bkCode">Есеп №${x.gn}</span><span class="bkBadge">${ld[x.lv]}</span>${x.src?'<span class="bkBadge">'+esc(x.src)+'</span>':''}<span class="bkBadge">${stx(x)}</span></div>
<div class="bkTask"><div><p class="bkQ">${esc(x.q)}</p>${ans}${x.type!=='choice'&&x.ad?'<div class="bkKeys" aria-label="Белгілер">'+['√','π','/','(',')'].map(k=>`<button type="button" class="bkChip bkKey" data-k="${k}">${k}</button>`).join('')+'</div>':''}<div class="bkBtns"><button class="btn primary" id="bkChk">Жауапты тексеру</button><button class="btn ghost" id="bkHint">Көмек алу</button><button class="btn ghost" id="bkSol">Шешу жолын көрсету</button><button class="btn ghost" id="bkTh">Теорияны қайталау</button><button class="btn ghost" id="bkFav" aria-pressed="${!!s.f}">${s.f?'★ Таңдаулыдан алу':'☆ Таңдаулыларға қосу'}</button></div><div id="bkFb" role="status" aria-live="polite" class="bkFb"></div></div><div class="bkFig" id="bkFig">${x.img||x.d?`<div id="bkOrig">${x.img?'<img class="bkImg" alt="Түпнұсқа сызба" loading="lazy" src="'+balImg(x.img)+'">':svg(x.d)}</div>`:'<p class="bdFree">Бұл есептің дайын сызбасы жоқ: шартты оқып, сызбаны өзің сал.</p>'}</div></div>
<div class="bkNav"><button class="btn ghost" id="bkPrev"${i<=0?' disabled':''}>← Алдыңғы</button><span>${i+1} / ${L.length}</span><button class="btn ghost" id="bkNext"${i>=L.length-1?' disabled':''}>Келесі →</button></div>`;
try{window.woiFig&&woiFig(document.getElementById('bkFig'),x.id)}catch(e){}
{let lastIn=el.querySelector('.bkIn');el.querySelectorAll('.bkIn').forEach(q=>q.addEventListener('focus',()=>{lastIn=q}));el.querySelectorAll('.bkKey').forEach(b=>b.addEventListener('mousedown',e=>e.preventDefault()));el.querySelectorAll('.bkKey').forEach(b=>b.onclick=()=>{const q=lastIn;if(!q)return;const a0=q.selectionStart??q.value.length,a1=q.selectionEnd??a0;q.value=q.value.slice(0,a0)+b.dataset.k+q.value.slice(a1);q.focus();try{q.setSelectionRange(a0+1,a0+1)}catch(e){}})}
const fb=document.getElementById('bkFb'),go=d=>{cur=L[i+d].id;sel=null;render()};
bkBack.onclick=()=>{cur=null;render()};bkPrev.onclick=()=>go(-1);bkNext.onclick=()=>go(1);
el.querySelectorAll('.bkOpt').forEach(b=>b.onclick=()=>{sel=+b.dataset.k;el.querySelectorAll('.bkOpt').forEach(o=>o.classList.toggle('on',o===b))});
if(window.bkIn)bkIn.onkeydown=e=>{if(e.key==='Enter')bkChk.click()};
bkChk.onclick=()=>{let r;window.__lastAns=x.type==='choice'?(sel===null?'':x.o[sel]):(Array.isArray(x.a)?x.a.map((_,k)=>document.getElementById('bkIn'+k).value).join('; '):bkIn.value);if(x.type==='choice'){if(sel===null){fb.innerHTML='Алдымен жауап нұсқасын таңда.';return}r=sel===x.a?{ok:true}:{ok:false,msg:'Бұл нұсқа дұрыс емес. «Көмек» арқылы қай теореманы қолдану керегін еске түсір.'}}else r=judge(x,Array.isArray(x.a)?x.a.map((_,k)=>document.getElementById('bkIn'+k).value):bkIn.value);
if(r.msg&&!r.ok&&/сан түрінде/.test(r.msg)){fb.className='bkFb bad';fb.textContent=r.msg;return}
load();const o=st[x.id]||{};o.n=(o.n||0)+1;o.s=r.ok?'ok':'bad';let _nw=0;if(r.ok&&!o.paid){o.paid=1;_nw=1}st[x.id]=o;save();if(_nw){try{WOIGame.bankSolved(x.lv,x.gn)}catch(e){}}try{clsLog({k:'b',ref:x.id,t:(BT.find(b=>b[0]===x.t)||[])[2]||x.t,q:x.q,lv:x.lv,ok:r.ok})}catch(e){}{const tk=BT.find(b=>b[0]===x.t)[3];if(x.lv>=2&&o.n===1&&typeof stats!=='undefined'){stats.mast=stats.mast||{};const m=stats.mast[tk]=stats.mast[tk]||{c:0,t:0};m.t++;if(r.ok)m.c++;saveStats(stats)}}
fb.className='bkFb '+(r.ok?'good':'bad');fb.innerHTML=r.ok?'✓ Дұрыс! Шешу жолын «Шешу жолын көрсету» арқылы тексеріп көр.':'✗ '+esc(r.msg);
document.querySelector('.bkBadge:last-child').textContent=stx(x)};
bkHint.onclick=()=>{fb.className='bkFb';fb.innerHTML=''+esc(x.hint)};
bkSol.onclick=()=>{fb.className='bkFb';fb.innerHTML='<b>Шешу жолы:</b><ol>'+x.st.map(z=>'<li>'+esc(z)+'</li>').join('')+'</ol><b>Жауап: '+(x.type==='choice'?esc(x.o[x.a]):(x.ad||(x.pi?(Math.round(x.a/PI*1e6)/1e6)+'π':x.a))+(x.unit?' '+x.unit:''))+'</b>'};
bkTh.onclick=()=>{const bt=BT.find(b=>b[0]===x.t),k=bt[3],p=(window.TOPIC_PAGES||[]).find(q=>bt[4]?q.id===bt[4]:q.topic===k);showSection('topics');if(p)tpOpen(p.id)};
bkFav.onclick=()=>{load();const o=st[x.id]||{};o.f=!o.f;st[x.id]=o;save();render()}}
window.bankRender=render;window.WOI_AI_CTX=()=>{if(!cur)return null;const x=T.find(z=>z.id===cur);if(!x)return null;return{code:x.code,q:x.q,steps:x.st,answer:x.type==='choice'?x.o[x.a]:(x.ad||(Array.isArray(x.a)?x.a.join('; '):String(x.a))),last:window.__lastAns||''}};WOI_KEYS.push('woi_bank');
const _ss=window.showSection;window.showSection=function(id){_ss(id);if(id==='bank'){cur=null;render()}};
document.querySelectorAll('.navbtn').forEach(b=>b.onclick=()=>showSection(b.dataset.sec));
/* ішкі тексеру: барлық есептің жауабы, сызба нүктелері */
/* тексеру скрипті (scripts/audit.mjs) үшін: есептер тізімі */
window.WOI_BANK=()=>T;window.WOI_BANK_JUDGE=(x,v)=>judge(x,v);
window.BANK_TEST=window.BT_=()=>T.map(x=>x.type==='num'?[x.code,judge(x,Array.isArray(x.a)?x.a.map(String):String(x.a)).ok]:[x.code,x.a>=0&&x.a<x.o.length]).filter(r=>!r[1]);
})();

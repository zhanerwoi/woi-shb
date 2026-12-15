/* ===== 7-сынып үшбұрыштар: қосымша интерактивтер ===== */
(()=>{
const SL=(k,l,min,max,v,u)=>`<label style="display:flex;gap:8px;align-items:center;margin-top:8px;font-size:14px"><b style="min-width:34px">${l}</b><input type="range" min="${min}" max="${max}" value="${v}" data-k="${k}" data-u="${u||''}" style="flex:1"><span data-v="${k}">${v}${u||''}</span></label>`,
SV='<svg viewBox="0 0 240 170" style="width:100%;background:var(--panel2);border-radius:12px"></svg>',
PG=(pts,f)=>`<polygon points="${pts.map(p=>p.map(x=>x.toFixed(1)))}" fill="${f||'var(--brand-soft)'}" fill-opacity=".55" stroke="var(--brand)" stroke-width="2.5"/>`,
LN=(p,q,c,d)=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${c||'var(--brand2)'}" stroke-width="2.5"${d?' stroke-dasharray="5 4"':''}/>`,
TX=(p,t,dx,dy,c)=>`<text x="${(p[0]+(dx||0)).toFixed(1)}" y="${(p[1]+(dy||0)).toFixed(1)}" font-size="13" fill="${c||'var(--ink)'}" font-family="Manrope,sans-serif">${t}</text>`,
md=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],ds=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),
ft=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],k=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return[a[0]+k*dx,a[1]+k*dy]},
bind=(box,S,draw)=>{box.querySelectorAll('input[type=range]').forEach(i=>i.addEventListener('input',()=>{S[i.dataset.k]=+i.value;const s=box.querySelector(`[data-v="${i.dataset.k}"]`);s.textContent=i.value+(i.dataset.u||'');draw()}))},
R=d=>d*Math.PI/180,F=v=>String(+v.toFixed(1)).replace('.',',');
const add=(id,w)=>{const p=TOPIC_PAGES.find(x=>x.id===id);if(p)p.widgets=(p.widgets||[]).concat(w)};

/* 201: ҚБҚ белгісі */
add(201,[{t:'ҚБҚ: екі қабырға және арасындағы бұрыш',def:'AB, BC және ∠B-ны өзгерт: сол мәндерімен салынған екінші үшбұрыш әрқашан бірінші үшбұрышқа тең болады.',
mount(box,live){const S={a:6,b:5,g:60};box.innerHTML=SV+SL('a','AB',2,8,6,' см')+SL('b','BC',2,8,5,' см')+SL('g','∠B',20,150,60,'°');
const sv=box.querySelector('svg'),draw=()=>{const k=14,B=[20,150],A=[B[0]+S.a*k*Math.cos(0),B[1]],C=[B[0]+S.b*k*Math.cos(R(S.g)),B[1]-S.b*k*Math.sin(R(S.g))];
const B2=[130,150],N=[B2[0]+S.a*k*Math.cos(R(S.g+0))*0+S.a*k,B2[1]];
/* екінші үшбұрыш: айналы шағылыс (тең, бірақ басқа жағдай) */
const K=[B2[0]+S.b*k*Math.cos(R(S.g)),B2[1]-S.b*k*Math.sin(R(S.g))],M=[B2[0]+S.a*k,B2[1]];
sv.innerHTML=PG([A,B,C])+TX(A,'A',4,14)+TX(B,'B',-14,14)+TX(C,'C',0,-6)+PG([M,B2,K],'var(--brand2)')+TX(M,'M',4,14)+TX(B2,'N',-14,14)+TX(K,'K',0,-6);
const AC=ds(A,C)/k;live.innerHTML=`AB = MN = <b>${S.a}</b>, BC = NK = <b>${S.b}</b>, ∠B = ∠N = <b>${S.g}°</b> → ҚБҚ бойынша △ABC = △MNK, сондықтан AC = MK = <b>${F(AC)} см</b>`};
bind(box,S,draw);draw()}}]);

/* 203: теңбүйірлі үшбұрыш */
add(203,[{t:'Теңбүйірлі үшбұрыш және BD медианасы',def:'Табанындағы бұрышты өзгерт: төбесіндегі бұрыш өзгереді, ал BD медиана биіктік пен биссектриса болып қала береді.',
mount(box,live){const S={a:65,s:150};box.innerHTML=SV+SL('a','∠A=∠C',15,80,65,'°');
const sv=box.querySelector('svg'),draw=()=>{const half=70,h=half*Math.tan(R(S.a)),sc=Math.min(1,110/h),hh=h*sc,A=[50,150],C=[190,150],B=[120,150-hh],D=[120,150];
sv.innerHTML=PG([A,B,C])+LN(B,D,'var(--brand2)')+`<polyline points="${108},${150} ${108},${138} ${120},${138}" fill="none" stroke="var(--ink-soft)" stroke-width="1.6"/>`+TX(A,'A',-14,14)+TX(B,'B',6,0)+TX(C,'C',4,14)+TX(D,'D',-4,16);
live.innerHTML=`∠A = ∠C = <b>${S.a}°</b>, ∠B = 180° − 2·${S.a}° = <b>${180-2*S.a}°</b>, ∠ABD = ∠CBD = <b>${(180-2*S.a)/2}°</b>, ∠BDA = <b>90°</b> · AD = DC${S.a===60?' · △ABC тең қабырғалы!':''}`};
bind(box,S,draw);draw()}}]);

/* 204: медиана, биссектриса, биіктік, орта сызық */
add(204,[{t:'Төбеден жүргізілетін кесінділер',def:'C төбесін жылжыт, кесінді түрін таңда: медиана, биссектриса, биіктік немесе орта сызық. Сандар өзгергенін бақыла.',
mount(box,live){const S={x:150,y:50,m:0};box.innerHTML=SV+'<div class="lv" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">'+['Медиана','Биссектриса','Биіктік','Орта сызық'].map((n,i)=>`<button class="btn ghost" data-m="${i}" style="padding:6px 12px;font-size:13px">${n}</button>`).join('')+'</div>'+SL('x','C: x',60,210,150)+SL('y','C: биік.',30,120,50);
const sv=box.querySelector('svg'),draw=()=>{const A=[30,150],B=[210,150],C=[S.x,150-(120-S.y)*1+0],m=S.m;let g=PG([A,B,C])+TX(A,'A',-14,14)+TX(B,'B',4,14)+TX(C,'C',4,-6),t='';const u=14;
if(m===0){const M=md(B,C);g+=LN(A,M)+TX(M,'M',4,0);t=`BM = MC = <b>${F(ds(B,M)/u)} см</b>, BC = <b>${F(ds(B,C)/u)} см</b> → M — BC-ның ортасы`}
if(m===1){const l=ds(A,B),r=ds(A,C),k=l/(l+r),D=[B[0]+(C[0]-B[0])*k,B[1]+(C[1]-B[1])*k],a1=Math.atan2(B[1]-A[1],B[0]-A[0]),a2=Math.atan2(C[1]-A[1],C[0]-A[0]),ang=Math.abs(a2-a1)/Math.PI*180;g+=LN(A,D)+TX(D,'D',4,0);t=`∠A = <b>${F(ang)}°</b>, ∠BAD = ∠DAC = <b>${F(ang/2)}°</b>`}
if(m===2){const H=ft(A,B,C);g+=LN(A,H)+LN(H,B,'var(--ink-soft)',1)+TX(H,'H',4,14);t=`AH ⟂ BC, AH = <b>${F(ds(A,H)/u)} см</b> · биіктік әрқашан үшбұрыштың ішінде емес: C-ны оңға тартып көр`}
if(m===3){const P=md(A,C),Q=md(B,C);g+=LN(P,Q)+TX(P,'M',-14,0)+TX(Q,'N',6,0);t=`MN = <b>${F(ds(P,Q)/u)} см</b>, AB = <b>${F(ds(A,B)/u)} см</b> → MN = AB : 2, MN ∥ AB`}
sv.innerHTML=g;live.innerHTML=t;box.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('primary',+b.dataset.m===m)||b.classList.toggle('ghost',+b.dataset.m!==m))};
bind(box,S,draw);box.querySelectorAll('[data-m]').forEach(b=>b.addEventListener('click',()=>{S.m=+b.dataset.m;draw()}));draw()}}]);

/* 205: тікбұрышты үшбұрыш */
add(205,[{t:'Тікбұрышты үшбұрыш: сүйір бұрыш пен катет',def:'∠A-ны өзгерт: ∠B = 90° − ∠A. ∠A = 30° болғанда BC катеті гипотенузаның жартысына тең. CM медианасы да гипотенузаның жартысына тең.',
mount(box,live){const S={a:30};box.innerHTML=SV+SL('a','∠A',10,80,30,'°');
const sv=box.querySelector('svg'),draw=()=>{const c=180,A0=[30,150],hyp=c,legB=hyp*Math.cos(R(S.a)),legA=hyp*Math.sin(R(S.a)),k=Math.min(1,135/legA,190/legB),C=[A0[0]+legB*k,150],B=[C[0],150-legA*k],M=md(A0,B);
sv.innerHTML=PG([A0,C,B])+`<polyline points="${C[0]-12},150 ${C[0]-12},138 ${C[0]},138" fill="none" stroke="var(--ink-soft)" stroke-width="1.6"/>`+LN(C,M,'var(--brand2)',1)+TX(A0,'A',-14,14)+TX(C,'C',4,14)+TX(B,'B',4,-4)+TX(M,'M',-16,-2);
const r=legA/hyp;live.innerHTML=`∠A = <b>${S.a}°</b>, ∠B = <b>${90-S.a}°</b> · BC : AB = <b>${F(r)}</b>${S.a===30?' = ½ → BC = AB : 2 (30° бұрышқа қарсы катет)':''} · CM = AM = MB = AB : 2`};
bind(box,S,draw);draw()}}]);
})();

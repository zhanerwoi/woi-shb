/* ---------- 5. Жайма виджеті: көпжақты ашу/жабу ---------- */
const NETS={
 cub:{s:'Куб',P:[],build:()=>{const P=[[-1,0,1],[1,0,1],[1,0,-1],[-1,0,-1],[-1,2,1],[1,2,1],[1,2,-1],[-1,2,-1]];return{P,F:[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],kind:['b','t','l','l','l','l'],txt:'Кубтың жаймасы — 6 тең квадрат. Кубтың 11 түрлі жаймасы бар, мұнда «крест» түрі көрсетілген. S<sub>жайма</sub> = 6a²'}}},
 pr:{s:'Дұрыс призма',P:[['n','Табан бұрыштары n',3,8,1,5],['h','Биіктік h',1,4,.5,2.5]],build:p=>{const n=p.n,h=p.h,R=1/Math.sin(Math.PI/n),P=[];for(let i=0;i<n;i++)P.push([R*Math.cos(2*Math.PI*i/n),0,R*Math.sin(2*Math.PI*i/n)]);for(let i=0;i<n;i++)P.push([P[i][0],h,P[i][2]]);
  const F=[[...Array(n).keys()].reverse(),[...Array(n).keys()].map(i=>n+i)],kind=['b','t'];for(let i=0;i<n;i++){F.push([i,(i+1)%n,n+(i+1)%n,n+i]);kind.push('l')}
  return{P,F,kind,txt:`Дұрыс ${n}-бұрышты призманың жаймасы: 2 табан (дұрыс ${n}-бұрыш) және ${n} тіктөртбұрыш. Бүйір жақтары бірге ұзындығы P = ${n}·a, ені h тіктөртбұрыш құрайды: S<sub>бүйір</sub> = P·h`}}},
 py:{s:'Дұрыс пирамида',P:[['n','Табан бұрыштары n',3,8,1,4],['h','Биіктік h',1,4,.5,2]],build:p=>{const n=p.n,h=p.h,R=1/Math.sin(Math.PI/n),P=[];for(let i=0;i<n;i++)P.push([R*Math.cos(2*Math.PI*i/n),0,R*Math.sin(2*Math.PI*i/n)]);P.push([0,h,0]);
  const F=[[...Array(n).keys()].reverse()],kind=['b'];for(let i=0;i<n;i++){F.push([i,(i+1)%n,n]);kind.push('l')}
  return{P,F,kind,txt:`Дұрыс ${n}-бұрышты пирамиданың жаймасы: табан (дұрыс ${n}-бұрыш) және ${n} тең теңбүйірлі үшбұрыш. Жайманың сыртқы шекарасы тек бүйір қырлардан тұрады: периметрі ${2*n}·b`}}},
 tet:{s:'Дұрыс тетраэдр',P:[],build:()=>{const a=2,Rb=a/Math.sqrt(3),H=a*Math.sqrt(2/3),P=[[-1,0,Rb/2],[1,0,Rb/2],[0,0,-Rb],[0,H,0]];return{P,F:[[2,1,0],[0,1,3],[1,2,3],[2,0,3]],kind:['b','l','l','l'],txt:'Дұрыс тетраэдрдің жаймасы — 4 тең қабырғалы үшбұрыш; бүйір жақтарын ашқанда қабырғасы 2a болатын үлкен тең қабырғалы үшбұрыш шығады. S<sub>жайма</sub> = a²√3'}}},
 fr:{s:'Дұрыс қиық пирамида',P:[['b','Жоғарғы табан b',.5,2.5,.25,1.25],['h','Биіктік h',.5,3,.25,1.5]],build:p=>{const x=1.5,y=Math.min(p.b,2.75)/2,h=p.h,P=[[-x,0,x],[x,0,x],[x,0,-x],[-x,0,-x],[-y,h,y],[y,h,y],[y,h,-y],[-y,h,-y]];
  return{P,F:[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],kind:['b','t','l','l','l','l'],txt:'Дұрыс төртбұрышты қиық пирамиданың жаймасы: 2 квадрат табан және 4 тең теңбүйірлі трапеция. S<sub>бүйір</sub> = ½(P₁ + P₂)·m'}}}
};
const netPrep=sh=>{const{P,F}=sh,n=F.length,c=mul(P.reduce(add),1/P.length),cen=F.map(f=>mul(f.map(i=>P[i]).reduce(add),1/f.length));
 const nor=F.map((f,i)=>{let v=nrm(cr(sub(P[f[1]],P[f[0]]),sub(P[f[2]],P[f[0]])));if(dot(v,sub(cen[i],c))<0)v=mul(v,-1);return v});
 const edge=(f,g)=>{for(let j=0;j<f.length;j++){const a=f[j],b=f[(j+1)%f.length];if(g.includes(a)&&g.includes(b))return[a,b]}return null};
 const par=Array(n).fill(-1),hin=Array(n).fill(null),ord=[0],vis=[true].concat(Array(n-1).fill(false));
 for(let q=0;q<ord.length;q++){const i=ord[q];for(let j=0;j<n;j++)if(!vis[j]){const e=edge(F[i],F[j]);if(e){vis[j]=true;par[j]=i;hin[j]=e;ord.push(j)}}}
 const ang=Array(n).fill(0);
 ord.slice(1).forEach(j=>{const i=par[j],o=P[hin[j][0]],u=nrm(sub(P[hin[j][1]],o)),d=Math.acos(Math.max(-1,Math.min(1,dot(nor[i],nor[j]))));
  const side=sub(cen[i],o),perp=sub(side,mul(u,dot(side,u)));let best=null;
  [d,-d].forEach(th=>{const cc=rodr(cen[j],o,u,th),co=Math.abs(dot(sub(cc,o),nor[i])),sd=dot(sub(cc,o),perp),sc=co+(sd>0?10:0);if(!best||sc<best[0])best=[sc,th]});ang[j]=best[1]});
 return Object.assign(sh,{ord,par,hin,ang,c})};
const netPos=(sh,t)=>{const{P,F,ord,par,hin,ang}=sh,T=Array(F.length);T[0]=p=>p;
 ord.slice(1).forEach(j=>{const o=P[hin[j][0]],u=nrm(sub(P[hin[j][1]],o)),th=ang[j]*t,pt=T[par[j]];T[j]=p=>pt(rodr(p,o,u,th))});
 return F.map((f,i)=>f.map(k=>T[i](P[k])))};
const wNet={t:'Көпжақтың жаймасы: ашып-жапқанда не болады?',def:'Көпжақты таңда да, «Ашу» жүгірткісін жылжыт немесе ▶ батырмасын бас. Табан орнында қалады, ал қалған жақтары қырлары бойымен айналып, бір жазықтыққа жатады. «Үстінен» көрінісі дайын жайманы көрсетеді. Фигураны сүйреп айналдыруға болады.',mount(box,live){
 const st=stage(box,{a:.55,b:.6,aria:'Көпжақтың жаймасы'});box.insertBefore(st.svg,box.firstChild);
 let id='cub',pr={},sh=null,t=0,raf=0,dir=1;
 const sel=document.createElement('div');sel.className='lv';sel.innerHTML=Object.keys(NETS).map(k=>`<button class="btn ghost" data-k="${k}">${NETS[k].s}</button>`).join('');box.insertBefore(sel,box.firstChild);
 const tS=st.slider('Ашу',0,100,1,0,v=>{t=v/100;stop();st.draw()},v=>v+'%');
 st.btn(0,[['play','▶ Ашу / жабу'],['top','Үстінен'],['reset','Бастапқы көрініс']],k=>{if(k==='play'){if(raf){stop();return}dir=t>=.999?-1:1;const go=()=>{t=Math.max(0,Math.min(1,t+dir*.012));tS.value=Math.round(t*100);tS.parentNode.lastChild.textContent=Math.round(t*100)+'%';st.draw();if((dir>0&&t<1)||(dir<0&&t>0))raf=requestAnimationFrame(go);else raf=0};raf=requestAnimationFrame(go);return}stop();if(k==='top'){st.a=1.5;st.b=0}else{st.a=.55;st.b=.6;st.zoom=1}st.draw()});
 const sl=document.createElement('div');box.appendChild(sl);
 function stop(){if(raf){cancelAnimationFrame(raf);raf=0}}
 const COL={b:'var(--c-r)',t:'var(--c-ap)',l:'var(--brand)'};
 st.draw=()=>{if(!sh)return;const pos=netPos(sh,t);let all=[];pos.forEach(f=>all=all.concat(f));const ctr=mul(all.reduce(add),1/all.length),R0=Math.max(...all.map(p=>len(sub(p,ctr))))*1.05;
  const fs=pos.map((f,i)=>{const q=f.map(p=>st.pj(p,ctr,R0));return{q,z:q.reduce((s,p)=>s+p[2],0)/q.length,k:sh.kind[i]}}).sort((x,y)=>x.z-y.z);
  st.svg.innerHTML=fs.map(f=>`<polygon points="${polyStr(f.q)}" fill="${COL[f.k]}" fill-opacity="${f.k==='l'?.32:.42}" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>`).join('')};
 const info=()=>{const Fp=sh.F.map(f=>f.map(i=>sh.P[i])),Ar=Fp.map(pArea),Sb=Ar.filter((_,i)=>sh.kind[i]!=='l').reduce((s,x)=>s+x,0),Sl=Ar.filter((_,i)=>sh.kind[i]==='l').reduce((s,x)=>s+x,0);
  live.innerHTML=`${sh.txt}.<br>Мұнда (жақтар саны ${sh.F.length}): S<sub>табан(дар)</sub> = <b>${F(Sb)}</b>, S<sub>бүйір</sub> = <b>${F(Sl)}</b>, S<sub>жайма</sub> = S<sub>толық</sub> = <b>${F(Sb+Sl)}</b>. Жайманы бүктегенде аудан өзгермейді.`};
 const rebuild=()=>{sh=netPrep(NETS[id].build(pr));st.draw();info()};
 const pick=k=>{id=k;pr={};NETS[k].P.forEach(p=>pr[p[0]]=p[5]);sel.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));sl.innerHTML='';
  NETS[k].P.forEach(([key,lb,mn,mx,sp,df])=>{const w=document.createElement('label');w.className='s3sl';w.innerHTML=`<b>${lb}</b><input type="range" min="${mn}" max="${mx}" step="${sp}" value="${df}"><span>${F(df)}</span>`;const r=w.querySelector('input');r.oninput=()=>{pr[key]=+r.value;w.lastChild.textContent=F(+r.value);rebuild()};sl.appendChild(w)});rebuild()};
 sel.onclick=e=>{const b=e.target.closest('button');if(b){stop();pick(b.dataset.k)}};pick('cub')}};

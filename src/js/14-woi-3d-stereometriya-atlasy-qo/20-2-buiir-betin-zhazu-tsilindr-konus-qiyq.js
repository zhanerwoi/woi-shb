/* ---------- 2. Бүйір бетін жазу (цилиндр, конус, қиық конус) ---------- */
const wRoll={t:'Бүйір бетінің жазбасы: цилиндр, конус, қиық конус',def:'Денені таңда да, «Жазу» жүгірткісін жылжыт. Цилиндрдің бүйір беті тіктөртбұрышқа, конустікі — дөңгелек секторға, қиық конустікі — сақина секторына жазылады. Жазба «бүктелген» күйде ұзындықтар мен аудан өзгермейді.',mount(box,live){
 const st=stage(box,{a:.3,b:.35,aria:'Бүйір бетінің жазбасы'});let id='cyl',t=0,raf=0,pr={r:1.2,h:2.4,R:1.5};
 const sel=st.btn(0,[['cyl','Цилиндр'],['con','Конус'],['frs','Қиық конус']],k=>{id=k;sel.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));st.draw();info()});box.insertBefore(sel,box.firstChild);
 const tS=st.slider('Жазу',0,100,1,0,v=>{t=v/100;stop();st.draw()},v=>v+'%');
 st.slider('Радиус r',.6,2,.1,pr.r,v=>{pr.r=v;st.draw();info()});st.slider('Биіктік h',1,3.5,.1,pr.h,v=>{pr.h=v;st.draw();info()});
 st.btn(0,[['play','▶ Жазу / орау'],['top','Үстінен'],['front','Алдынан'],['reset','Бастапқы көрініс']],k=>{if(k==='play'){if(raf){stop();return}const d=t>=.999?-1:1;const go=()=>{t=Math.max(0,Math.min(1,t+d*.012));tS.value=Math.round(t*100);tS.parentNode.lastChild.textContent=Math.round(t*100)+'%';st.draw();raf=((d>0&&t<1)||(d<0&&t>0))?requestAnimationFrame(go):0};raf=requestAnimationFrame(go);return}stop();if(k==='top'){st.a=1.5;st.b=0}else if(k==='front'){st.a=0;st.b=0}else{st.a=.3;st.b=.35;st.zoom=1}st.draw()});
 function stop(){if(raf){cancelAnimationFrame(raf);raf=0}}
 const geo=()=>{const r=pr.r,h=pr.h,R=Math.max(pr.r+.4,pr.R);if(id==='cyl')return{r,h};if(id==='con'){const l=Math.hypot(r,h);return{r,h,l,u0:0,u1:l}}const rr=r*.5,l=Math.hypot(r-rr,h),L=l*r/(r-rr);return{r,rr,h,l,u0:L-l,u1:L,LL:L}};
 const info=()=>{const g=geo();if(id==='cyl'){live.innerHTML=`<b>Цилиндр</b>: бүйір беті — қабырғалары 2πr және h болатын тіктөртбұрыш: 2πr = <b>${F(2*PI_*g.r)}</b>, h = <b>${F(g.h)}</b>.<br>S<sub>бүйір</sub> = 2πrh = <b>${Fp(2*g.r*g.h)}</b> ≈ ${F(2*PI_*g.r*g.h)}; толық жазба — тіктөртбұрыш + 2 дөңгелек: S<sub>толық</sub> = 2πr(r + h) = <b>${Fp(2*g.r*(g.r+g.h))}</b>.`;return}
  if(id==='con'){const phi=360*g.r/g.l;live.innerHTML=`<b>Конус</b>: бүйір беті — радиусы l = √(r² + h²) = <b>${F(g.l)}</b> болатын дөңгелек сектор. Доғасының ұзындығы табан шеңберіне тең: 2πr = <b>${F(2*PI_*g.r)}</b>.<br>Сектор бұрышы φ = 360°·r/l ≈ <b>${F(phi)}°</b>; S<sub>бүйір</sub> = πrl = <b>${Fp(g.r*g.l)}</b>; S<sub>толық</sub> = πr(r + l) = <b>${Fp(g.r*(g.r+g.l))}</b>.`;return}
  const phi=360*g.r/g.LL;live.innerHTML=`<b>Қиық конус</b> (R = ${F(g.r)}, r = ${F(g.rr)}, h = ${F(g.h)}): бүйір беті — сақина секторы. Жасаушы l = √((R − r)² + h²) = <b>${F(g.l)}</b>; сектор бұрышы φ = 360°·R/L ≈ <b>${F(phi)}°</b>, мұндағы L = <b>${F(g.LL)}</b> — толық конустың жасаушысы.<br>S<sub>бүйір</sub> = π(R + r)l = <b>${Fp((g.r+g.rr)*g.l)}</b>.`};
 st.draw=()=>{const g=geo(),N=48,M=id==='cyl'?1:6,pts=[];let pos;
  if(id==='cyl'){const r=g.r,rho=t>.995?1e9:r/(1-t);pos=(i,j)=>{const s=-PI_*r+2*PI_*r*i/N,y=g.h*j/M;if(rho>1e8)return[s,y,r];const th=s/rho;return[rho*Math.sin(th),y,r-rho+rho*Math.cos(th)]}}
  else{const L=id==='con'?g.l:g.LL,Rb=g.r,Phi=2*PI_*Rb/L,sb=(1-t)*(Rb/L)+t,cb=Math.sqrt(Math.max(0,1-sb*sb)),H=L*Math.sqrt(1-(Rb/L)**2);pos=(i,j)=>{const ps=-Phi/2+Phi*i/N,u=g.u0+(g.u1-g.u0)*j/M,th=ps/sb,rho=u*sb;return[rho*Math.sin(th),H-u*cb,rho*Math.cos(th)]}}
  const G=[];for(let i=0;i<=N;i++){G.push([]);for(let j=0;j<=M;j++)G[i].push(pos(i,j))}
  let all=[];G.forEach(c=>all=all.concat(c));const ctr=mul(all.reduce(add),1/all.length),R0=Math.max(...all.map(p=>len(sub(p,ctr))))*1.08,pj=p=>st.pj(p,ctr,R0);
  const P2=G.map(c=>c.map(pj)),qs=[];for(let i=0;i<N;i++)for(let j=0;j<M;j++){const q=[P2[i][j],P2[i+1][j],P2[i+1][j+1],P2[i][j+1]];qs.push({q,z:(q[0][2]+q[1][2]+q[2][2]+q[3][2])/4})}
  let o=qs.sort((a,b)=>a.z-b.z).map(f=>sP(f.q,'fill="var(--brand)" fill-opacity=".3" stroke="var(--brand)" stroke-opacity=".25" stroke-width=".6"')).join('');
  const edge=arr=>`<polyline points="${polyStr(arr)}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`;o+=edge(P2.map(c=>c[0]))+edge(P2.map(c=>c[M]))+edge(P2[0])+edge(P2[N]);
  st.svg.innerHTML=o};
 sel.querySelector('button').classList.add('on');st.draw();info()}};

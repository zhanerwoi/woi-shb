/* ---------- 1. Сфера және шар: айырмасы ---------- */
const wBall={t:'Сфера мен шардың айырмасы',def:'Сфера — тек бет (жұқа қабық, іші қуыс). Шар — бет пен оның ішіндегі барлық нүктелер (толық дене). Режимді ауыстырып, кесілген бөліктен ішін қара. M нүктесін жылжытып, оның сфераға және шарға тиісті екенін тексер. Сүйреп айналдыр.',mount(box,live){
 const st=stage(box,{a:.42,b:.55,aria:'Сфера мен шар'});const R=2,O=[0,0,0];let mode='sph',m=.6;const T={rad:1,dia:0,chord:0,great:0};
 const md=st.btn(0,[['sph','Сфера (бет, қабық)'],['ball','Шар (толық дене)']],k=>{mode=k;md.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));st.draw()});box.insertBefore(md,box.firstChild);md.querySelector('button').classList.add('on');
 st.slider('OM (R бөлігімен)',0,1.5,.05,m,v=>{m=v;st.draw()},v=>F(v)+'·R');
 tog(st,box,[['rad','Радиус OA'],['dia','Диаметр BB₁'],['chord','Хорда CD'],['great','Үлкен шеңбер']],T,()=>st.draw());views(st);
 const L0=65*D2R,L1=175*D2R,cut=(la,lo)=>lo>L0&&lo<L1&&la>-1.45;
 st.draw=()=>{const sc=SC(st);
  sc.sphere(R,O,(la,lo)=>mode==='ball'?[CS,.55]:[CS,.42,'var(--c-d)'],cut);
  if(mode==='ball'){const fan=(u)=>{for(let i=0;i<24;i++){const t0=-Math.PI/2+Math.PI*i/24,t1=t0+Math.PI/24,p=t=>add(mul(u,R*Math.cos(t)),[0,R*Math.sin(t),0]);sc.quad([O,p(t0),p(t1)],'var(--c-r)',.7,{n:cr(u,[0,1,0]),flat:1})}};fan([Math.cos(L0),0,Math.sin(L0)]);fan([Math.cos(L1),0,Math.sin(L1)])}
  const dir=nrm([Math.cos(120*D2R),-.45,Math.sin(120*D2R)]),M=mul(dir,m*R),inside=m<1-1e-9,on=Math.abs(m-1)<1e-9;
  if(T.rad){const A=mul(nrm([.35,.9,1]),R);sc.line(O,A,'var(--c-r)',3);sc.pt(A,'A','var(--c-r)')}
  if(T.dia){const B=mul(nrm([-.4,-.2,1]),R),B1=mul(B,-1);sc.line(B,B1,'var(--c-d)',3,0);sc.pt(B,'B','var(--c-d)');sc.pt(B1,'B₁','var(--c-d)')}
  if(T.chord){const C=mul(nrm([-1,.6,-.3]),R),D=mul(nrm([-.2,-.8,-1]),R);sc.line(C,D,'var(--c-ap)',3);sc.pt(C,'C','var(--c-ap)');sc.pt(D,'D','var(--c-ap)')}
  if(T.great)sc.poly(circ3(O,R,[1,0,0],[0,0,1]),'var(--c-ang)',2.6,backFn(st,O));
  sc.line(O,M,'var(--c-h)',2,1);sc.pt(O,'O');sc.pt(M,'M','var(--c-h)');
  sc.render(O,R*1.25);
  const cl=on?'на сфераның бетінде':inside?'шардың ішінде':'шардың сыртында';
  live.innerHTML=`<b>${mode==='sph'?'Сфера':'Шар'}</b> (R = 2): ${mode==='sph'?'кесілген жерден ішінің <b>қуыс</b> екені көрінеді (жасыл — қабықтың ішкі жағы) — сфераға тек центрден дәл R қашықтықтағы нүктелер жатады. Мысал: доптың қабығы, сабын көпіршігі. Сфераның ауданы бар: S = 4πR².':'кесілген жерде <b>толық</b> қима (көк жарты дөңгелектер) көрінеді — шарға бет және оның ішіндегі барлық нүктелер жатады. Мысал: бильярд шары, болат шарик. Шардың көлемі бар: V = 4πR³/3.'}<br>
  OM = ${F(m)}R → M нүктесі ${cl}: <b>${on?'сфераға да, шарға да тиісті':inside?'шарға тиісті, бірақ сфераға тиісті емес':'сфераға да, шарға да тиісті емес'}</b>.<br>
  Сфера: OM = R. Шар: OM ≤ R. Сфераны жазықтық <b>шеңбер</b> бойымен, ал шарды <b>дөңгелек</b> бойымен қияды.`};
 st.draw()}};

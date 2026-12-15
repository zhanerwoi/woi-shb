/* ---------- 4. Архимед: шар белдеуі мен цилиндр белдеуінің аудандары тең ---------- */
const wZone={t:'Сфера ауданы: Архимед теоремасы',def:'Сфера оған сырттай сызылған цилиндрдің ішінде. Екі параллель жазықтық арасындағы сфера белдеуі (сары) мен цилиндр белдеуінің аудандары тең: 2πRh. Жазықтықтарды толық ашсаң (−R…R), S = 2πR·2R = 4πR².',mount(box,live){
 const st=stage(box,{a:.32,b:.5,aria:'Архимед теоремасы'});const R=2,O=[0,0,0];let y1=-.3,y2=.9;
 st.slider('Төменгі жазықтық y₁ (R бөлігімен)',-1,1,.05,y1,v=>{y1=Math.min(v,y2);st.draw()},v=>F(v)+'·R');st.slider('Жоғарғы жазықтық y₂ (R бөлігімен)',-1,1,.05,y2,v=>{y2=Math.max(v,y1);st.draw()},v=>F(v)+'·R');
 st.btn(0,[['all','Бүкіл сфера'],['cap','Сфералық бөрік']],k=>{if(k==='all'){y1=-1;y2=1}else{y1=.5;y2=1}box.querySelectorAll('.s3sl input').forEach((r,i)=>{r.value=i?y2:y1;r.parentNode.lastChild.textContent=F(i?y2:y1)+'·R'});st.draw()});views(st);
 st.draw=()=>{const sc=SC(st),Y1=y1*R,Y2=y2*R,inZ=y=>y>=Y1-1e-9&&y<=Y2+1e-9;
  sc.sphere(R,O,(la)=>inZ(R*Math.sin(la))?['var(--c-ap)',.75]:[CS,.32]);
  const N=36,M=12;for(let j=0;j<N;j++)for(let i=0;i<M;i++){const b0=2*Math.PI*j/N,b1=b0+2*Math.PI/N,c0=-R+2*R*i/M,c1=c0+2*R/M,ym=(c0+c1)/2,p=(b,y)=>[R*Math.cos(b),y,R*Math.sin(b)],z=inZ(ym);sc.quad([p(b0,c0),p(b1,c0),p(b1,c1),p(b0,c1)],z?'var(--c-ap)':'var(--c-d)',z?.3:.1,{n:[Math.cos((b0+b1)/2),0,Math.sin((b0+b1)/2)]})}
  [Y1,Y2].forEach(y=>{sc.poly(circ3([0,y,0],R,[1,0,0],[0,0,1]),'var(--c-ap)',2,backFn(st,[0,y,0]));const rr=Math.sqrt(Math.max(0,R*R-y*y));if(rr>1e-3)sc.poly(circ3([0,y,0],rr,[1,0,0],[0,0,1]),'var(--c-ap)',2.4,backFn(st,[0,y,0]))});
  sc.line([R*1.15,Y1,0],[R*1.15,Y2,0],'var(--c-h)',3);sc.pt([R*1.15,(Y1+Y2)/2,0],'h','var(--c-h)',[14,0]);sc.pt(O,'O',null,[-12,12]);
  sc.render([0,0,0],R*1.75);const h=Y2-Y1;
  live.innerHTML=`R = 2, белдеудің биіктігі h = <b>${F(h)}</b>.<br>Сфера белдеуінің ауданы = цилиндр белдеуінің ауданы = 2πRh = <b>${F(2*R*h)}π</b>.<br>Бүкіл сфера (h = 2R): S = 2πR·2R = <b>4πR²</b> = ${F(4*R*R)}π. Белдеудің ауданы оның сфераның қай жерінде орналасқанына тәуелді емес — тек h-қа тәуелді.`};
 st.draw()}};

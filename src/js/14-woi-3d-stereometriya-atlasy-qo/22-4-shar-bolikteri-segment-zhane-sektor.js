/* ---------- 4. Шар бөліктері: сегмент және сектор ---------- */
const wSeg={t:'Шар сегменті және шар секторы',def:'Шардың осьтік қимасы. Режимді таңда, h жүгірткісімен сегменттің биіктігін өзгерт. Қиюшы жазықтық центрден R − h қашықтықта, қиманың радиусы r = √(h(2R − h)).',mount(box,live){
 const sc=flat(box,'Шар бөліктері');let mode='seg',h=3,R=5;
 const md=sc.btn([['seg','Шар сегменті'],['sec','Шар секторы'],['lay','Шар қабаты']],k=>{mode=k;draw()});md.querySelector('button').classList.add('on');
 sc.slider('Биіктік h',.5,10,.5,h,v=>{h=v;draw()});
 function draw(){const k=24,C=[180,140],Y=v=>C[1]-v*k,X=x=>C[0]+x*k,y0=R-h,r=Math.sqrt(Math.max(0,h*(2*R-h))),L=[X(-r),Y(y0)],Rp=[X(r),Y(y0)],big=h>R?1:0;let o='',layTxt='';
  o+=sC(C,R*k,'fill="var(--brand)" fill-opacity=".06" stroke="var(--ink)" stroke-width="2"');
  if(mode==='seg')o+=`<path d="M${L[0].toFixed(1)} ${L[1].toFixed(1)}A${R*k} ${R*k} 0 ${big} 1 ${Rp[0].toFixed(1)} ${Rp[1].toFixed(1)}Z" fill="var(--c-ap)" fill-opacity=".4" stroke="var(--c-ap)" stroke-width="2.4"/>`;
  else if(mode==='sec')o+=`<path d="M${L[0].toFixed(1)} ${L[1].toFixed(1)}A${R*k} ${R*k} 0 ${big} 1 ${Rp[0].toFixed(1)} ${Rp[1].toFixed(1)}L${C[0]} ${C[1]}Z" fill="var(--c-d)" fill-opacity=".38" stroke="var(--c-d)" stroke-width="2.4"/>`;
  else{const y1=Math.max(-R,y0-2.5),r1=Math.sqrt(Math.max(0,R*R-y1*y1));o+=`<path d="M${L[0].toFixed(1)} ${L[1].toFixed(1)}L${Rp[0].toFixed(1)} ${Rp[1].toFixed(1)}A${R*k} ${R*k} 0 0 1 ${X(r1).toFixed(1)} ${Y(y1).toFixed(1)}L${X(-r1).toFixed(1)} ${Y(y1).toFixed(1)}A${R*k} ${R*k} 0 0 1 ${L[0].toFixed(1)} ${L[1].toFixed(1)}Z" fill="var(--c-r)" fill-opacity=".38" stroke="var(--c-r)" stroke-width="2.4"/>`;
   const hh=y0-y1,hb=h+hh,Vl=hb*hb*(R-hb/3)-h*h*(R-h/3);layTxt=`<b>Шар қабаты</b> — шардың екі параллель жазықтық арасындағы бөлігі. Мұнда R = 5, жоғарғы жазықтық төбеден h₂ = ${F(h)}, төменгісі h₁ = ${F(hb)} қашықтықта, қабаттың биіктігі H = <b>${F(hh)}</b>.<br>Көлемі — екі сегменттің айырмасы: V = πh₁²(R − h₁/3) − πh₂²(R − h₂/3) = <b>${Fp(Vl)}</b>.<br>Шар белдеуінің (қабаттың бүйір бетінің) ауданы тек биіктікке тәуелді: S = 2πRH = <b>${Fp(2*R*hh)}</b>.`}
  o+=sL([X(-R-.6),Y(y0)],[X(R+.6),Y(y0)],'var(--ink-soft)',1.3,'5 4');o+=sL(C,[C[0],Y(R)],'var(--c-h)',1.6,'5 4');
  o+=sL([X(0),Y(y0)],Rp,'var(--c-r)',2.6)+sT([(C[0]+Rp[0])/2,Y(y0)],'r','var(--c-r)',0,-11);
  o+=sL([X(R+.35),Y(R)],[X(R+.35),Y(y0)],'var(--c-h)',2.4)+sT([X(R+.35),(Y(R)+Y(y0))/2],'h','var(--c-h)',12,0);
  o+=sL(C,[X(R*Math.cos(-2.4)),Y(R*Math.sin(-2.4))],'var(--ink-soft)',1.6)+sT([X(R*Math.cos(-2.4)/2),Y(R*Math.sin(-2.4)/2)],'R','var(--ink-soft)',-10,0)+sD(C)+sT(C,'O','var(--ink)',-12,8);
  sc.svg.innerHTML=o;if(mode==='lay'){live.innerHTML=layTxt;return}
  const Vs=PI_*h*h*(R-h/3),Sc=2*PI_*R*h,Vc=2/3*PI_*R*R*h;
  live.innerHTML=mode==='seg'?`<b>Шар сегменті</b> (R = 5, h = ${F(h)}): қиманың радиусы r = √(h(2R − h)) = <b>${F(r)}</b>.<br>V<sub>сег</sub> = πh²(R − h/3) = <b>${Fp(h*h*(R-h/3))}</b> ≈ ${F(Vs)}; сегмент бетінің (сфералық бөрік) ауданы S = 2πRh = <b>${Fp(2*R*h)}</b>.<br>h = 2R болғанда V = 4πR³/3 (бүкіл шар), h = R болғанда — жарты шар.`
  :`<b>Шар секторы</b> = шар сегменті + төбесі центрде болатын конус (h > R болса, конус алынады). R = 5, h = ${F(h)}.<br>V<sub>сек</sub> = ⅔πR²h = <b>${Fp(2/3*R*R*h)}</b> ≈ ${F(Vc)}. Тексеру: πh²(R − h/3) + ⅓πr²(R − h) = ${F(Vs+PI_*r*r*(R-h)/3)}.`}
 draw()}};

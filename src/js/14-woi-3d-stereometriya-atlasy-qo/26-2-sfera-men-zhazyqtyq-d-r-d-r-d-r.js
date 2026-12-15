/* ---------- 2. Сфера мен жазықтық (d < R, d = R, d > R) ---------- */
const wSP=(mode)=>({t:mode==='sec'?'Шардың жазықтықпен қималары':'Сфера мен жазықтықтың өзара орналасуы',
 def:mode==='sec'?'Жазықтықтың центрден қашықтығын (d) және көлбеуін өзгерт. Қима әрқашан шеңбер, оның центрі H — O-дан жазықтыққа түсірілген перпендикулярдың табаны. «Екінші қима» батырмасымен параллель қиманы қос, «A нүктесі арқылы» режимінде OA радиусы мен жазықтық арасындағы бұрышты бақыла.'
 :'d жүгірткісі жазықтықты сфера центрінен алыстатады. d < R — жазықтық сфераны шеңбер бойымен қияды, d = R — жанайды, d > R — ортақ нүкте жоқ. Жазықтық пен сфера бірін-бірі дұрыс жабады: сфераның жазықтықтан жоғары бөлігі көрінеді, төменгісі жазықтықтың астында. Сүйреп айналдыр.',
 mount(box,live){const st=stage(box,{a:.42,b:.55,aria:'Сфера мен жазықтық'});const R=2,O=[0,0,0];let d=mode==='sec'?.8:1.1,tl=mode==='sec'?20:0,d2=-1.2,two=0,thrA=0;
 const dS=st.slider('d (R бөлігімен)',mode==='sec'?-.95:0,mode==='sec'?.95:1.5,.05,d/R,v=>{d=v*R;st.draw()},v=>F(v)+'·R');
 st.slider('Жазықтықтың көлбеуі',0,75,5,tl,v=>{tl=v;st.draw()},v=>v+'°');
 if(mode==='sec'){const s2=st.slider('d₂ (екінші қима)',-.95,.95,.05,d2/R,v=>{d2=v*R;st.draw()},v=>F(v)+'·R');
  st.btn(0,[['two','Екінші параллель қима'],['great','Үлкен дөңгелек (d = 0)'],['A','A нүктесі арқылы']],(k,b)=>{if(k==='two'){two=!two;b.classList.toggle('on',!!two)}else if(k==='great'){d=0;dS.value=0;dS.parentNode.lastChild.textContent='0·R'}else{thrA=!thrA;b.classList.toggle('on',!!thrA)}st.draw()})}
 else st.btn(0,[['c','Қияды: d < R'],['t','Жанайды: d = R'],['n','Ортақ нүкте жоқ: d > R']],k=>{d={c:.55,t:1,n:1.3}[k]*R;dS.value=d/R;dS.parentNode.lastChild.textContent=F(d/R)+'·R';st.draw()});
 views(st);
 st.draw=()=>{const sc=SC(st),t=tl*D2R,n=[Math.sin(t),Math.cos(t),0],u=[Math.cos(t),-Math.sin(t),0],w=[0,0,1];
  const planes=[[d,CP]].concat(mode==='sec'&&two?[[d2,'var(--c-d)']]:[]);
  sc.sphere(R,O,()=>[CS,.42]);
  planes.forEach(([dd,col])=>sc.plane(mul(n,dd),u,w,R*1.55,col,.34,12));
  let txt='';
  planes.forEach(([dd,col],i)=>{const H=mul(n,dd),ad=Math.abs(dd);sc.line(O,H,'var(--c-h)',2.4,ad<R);sc.pt(H,i?'H₂':'H','var(--c-h)',[-12,10]);
   if(ad<R-1e-6){const r=Math.sqrt(R*R-dd*dd),Mx=add(H,mul(u,r));sc.poly(circ3(H,r,u,w),'var(--c-d)',3,backFn(st,O));sc.line(H,Mx,'var(--c-d)',2.6);sc.line(O,Mx,'var(--ink)',2,1);sc.pt(Mx,i?'M₂':'M','var(--c-d)');if(ad>1e-6)sc.svg(raMark(st,0,0,H,O,Mx,.22))}
   else if(Math.abs(ad-R)<1e-6)sc.pt(H,'',col);});
  sc.pt(O,'O',null,[-12,12]);
  if(mode==='sec'&&thrA&&Math.abs(d)<R){const r=Math.sqrt(R*R-d*d),H=mul(n,d),A=add(H,mul(w,-r));sc.line(O,A,'var(--c-ap)',2.6,1);sc.pt(A,'A','var(--c-ap)');const phi=Math.asin(Math.abs(d)/R)/D2R;
   txt+=`<br><b>A нүктесі арқылы</b>: OA радиусы мен жазықтық арасындағы бұрыш φ = ∠OAH ≈ <b>${F(phi)}°</b>; d = R·sin φ, ал қиманың радиусы <b>r = R·cos φ</b> = ${F(R*Math.cos(phi*D2R))}.`}
  sc.render([0,0,0],R*1.9);
  const r1=Math.abs(d)<R?Math.sqrt(R*R-d*d):0;
  if(mode==='pos'){const ad=Math.abs(d);live.innerHTML=ad<R-1e-6?`<b>d = ${F(ad)} &lt; R = 2</b>: жазықтық сфераны <b>шеңбер</b> бойымен қияды (шарды — дөңгелек бойымен). Центрі H, радиусы r = √(R² − d²) = <b>${F(r1)}</b>; △OHM тік бұрышты (∠H = 90°). Қима ауданы πr² = <b>${F(r1*r1)}π</b>.`
   :Math.abs(ad-R)<1e-6?`<b>d = R = 2</b>: жазықтық сфераға <b>жанайды</b> — жалғыз ортақ нүкте H (жанасу нүктесі). OH радиусы жанама жазықтыққа перпендикуляр.`
   :`<b>d = ${F(ad)} &gt; R = 2</b>: жазықтық пен сфераның <b>ортақ нүктесі жоқ</b> — жазықтық сферадан тыс өтеді.`;live.innerHTML+=`<br>Жазықтықтың көлбеуі нәтижеге әсер етпейді: тек d мен R-дің қатынасы маңызды.`}
  else{let s=`Қима — центрі H, радиусы r = √(R² − d²) шеңбер. R = 2, d = ${F(d)}: r = <b>${F(r1)}</b>${Math.abs(d)<1e-6?' — бұл <b>үлкен шеңбер</b> (r = R, ең үлкен қима).':'.'} Центрге жақын қима үлкенірек.`;
   if(two){const r2=Math.sqrt(Math.max(0,R*R-d2*d2));s+=`<br>Екінші қима: d₂ = ${F(d2)}, r₂ = <b>${F(r2)}</b>. Қималар арақашықтығы |d − d₂| = <b>${F(Math.abs(d-d2))}</b> (${d*d2<0?'центрдің екі жағында: |d| + |d₂|':'центрдің бір жағында: ||d| − |d₂||'}).`}
   live.innerHTML=s+txt}};
 st.draw()}});

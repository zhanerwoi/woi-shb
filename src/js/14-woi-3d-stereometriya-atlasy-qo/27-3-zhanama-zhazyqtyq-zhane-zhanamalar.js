/* ---------- 3. Жанама жазықтық және жанамалар ---------- */
const wTan={t:'Сфераға жанама жазықтық және жанама кесінділер',def:'A жанасу нүктесін жүгірткілермен сфера бетінде жылжыт: жанама жазықтық әрқашан OA радиусына перпендикуляр. «Сыртқы P нүктесі» режимінде P-дан жүргізілген жанамалар бір шеңбер бойымен жанасып, конус бетін құрайды және бәрі тең.',mount(box,live){
 const st=stage(box,{a:.38,b:.6,aria:'Жанама жазықтық'});const R=2,O=[0,0,0];let lo=100,la=40,D=2,showP=0,showPl=1;
 st.slider('A: бойлық',0,360,5,100,v=>{lo=v;st.draw()},v=>v+'°');st.slider('A: ендік',-80,80,5,40,v=>{la=v;st.draw()},v=>v+'°');
 st.slider('OP (R бөлігімен)',1.2,3,.1,D,v=>{D=v;st.draw()},v=>F(v)+'·R');
 st.btn(0,[['pl','Жанама жазықтық'],['P','Сыртқы P нүктесі']],(k,b)=>{if(k==='pl')showPl=!showPl;else showP=!showP;b.classList.toggle('on',k==='pl'?!!showPl:!!showP);st.draw()}).querySelector('button').classList.add('on');views(st);
 st.draw=()=>{const sc=SC(st),A=mul([Math.cos(la*D2R)*Math.cos(lo*D2R),Math.sin(la*D2R),Math.cos(la*D2R)*Math.sin(lo*D2R)],R),n=nrm(A),u=nrm(cr(n,Math.abs(n[1])>.95?[1,0,0]:[0,1,0])),w=cr(n,u);
  sc.sphere(R,O,()=>[CS,.42]);if(showPl)sc.plane(A,u,w,R*.95,CP,.36,10);
  sc.line(O,A,'var(--c-h)',2.6,1);sc.pt(O,'O',null,[-12,12]);sc.pt(A,'A','var(--c-h)');if(showPl){sc.svg(raMark(st,0,0,A,O,add(A,u),.25));const t1=add(A,mul(w,R*.9));sc.line(A,t1,'var(--c-ap)',2.4);sc.pt(t1,'жанама түзу','var(--c-ap)',[0,14])}
  let txt='';
  if(showP){const e=nrm([1,-.25,.45]),P=mul(e,D*R),cc=mul(e,R/D),rho=R*Math.sqrt(D*D-1)/D,q=nrm(cr(e,[0,1,0])),q2=cr(e,q),ring=circ3(cc,rho,q,q2);
   sc.poly(ring,'var(--c-d)',2.6,backFn(st,O));for(let i=0;i<8;i++){const T=ring[i*9];sc.line(P,T,'var(--c-d)',1.6,0)}sc.line(O,P,'var(--ink-soft)',1.6,1);sc.line(O,ring[0],'var(--ink-soft)',1.6,1);sc.pt(P,'P','var(--c-d)');sc.pt(ring[0],'T','var(--c-d)');
   txt=`<br><b>P нүктесі</b>: OP = ${F(D*R)}. Барлық жанама кесінділер тең: PT = √(OP² − R²) = <b>${F(R*Math.sqrt(D*D-1))}</b>. Жанасу нүктелері радиусы ${F(rho)} шеңбер құрайды, жанамалар — конус беті. OT ⊥ PT.`}
  sc.render([0,0,0],R*(showP?Math.max(1.9,D*R/1.6):1.75));
  live.innerHTML=`<b>Жанама жазықтық</b> A нүктесінде сферамен бір ғана ортақ нүктеге ие және <b>OA ⊥ жазықтық</b> (күлгін тік бұрыш). Жазықтықтың кез келген басқа M нүктесі үшін OM — көлбеу, OM &gt; OA = R, сондықтан M сферада жатпайды.<br>A арқылы өтетін жанама түзулердің барлығы осы жазықтықта жатады.`+txt};
 st.draw()}};

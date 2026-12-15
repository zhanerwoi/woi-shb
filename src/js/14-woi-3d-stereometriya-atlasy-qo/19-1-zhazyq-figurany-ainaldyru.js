/* ---------- 1. Жазық фигураны айналдыру ---------- */
const wGen={t:'Айналу денесі қалай пайда болады?',def:'Жазық фигураны таңда да, «Бұрылу бұрышы» жүгірткісін жылжыт немесе ▶ батырмасын бас. Фигура ось (үзік сызық) айналасында айналып, өз ізімен дене сызады. Фигураны сүйреп айналдыруға болады.',mount(box,live){
 const st=stage(box,{a:.38,b:.5,aria:'Айналу денесінің пайда болуы'});let id='cyl',ang=200,raf=0;
 const PR={cyl:{s:'Тіктөртбұрыш → цилиндр',p:[[0,0],[1.5,0],[1.5,2.6],[0,2.6]],txt:'Тіктөртбұрыш бір қабырғасы (OO₁) бойымен айналғанда <b>цилиндр</b> шығады. Оське перпендикуляр қабырғалар табандарды (дөңгелектер), ал оське параллель қабырға бүйір бетті сызады — ол <b>жасаушы</b>. Цилиндрдің барлық жасаушылары тең әрі параллель.'},
  con:{s:'Тік бұрышты үшбұрыш → конус',p:[[0,0],[1.6,0],[0,2.8]],txt:'Тік бұрышты үшбұрыш катеті (SO) бойымен айналғанда <b>конус</b> шығады. Екінші катет табанды (дөңгелек), ал гипотенуза бүйір бетті сызады — гипотенуза конустың <b>жасаушысы</b> l, l² = r² + h².'},
  frs:{s:'Тік бұрышты трапеция → қиық конус',p:[[0,0],[1.7,0],[.8,2.2],[0,2.2]],txt:'Тік бұрышты трапеция табандарға перпендикуляр бүйір қабырғасы бойымен айналғанда <b>қиық конус</b> шығады. Табандар екі дөңгелекті, көлбеу бүйір қабырғасы бүйір бетті сызады.'},
  sph:{s:'Жарты дөңгелек → шар',p:(()=>{const a=[];for(let i=0;i<=24;i++){const t=-PI_/2+PI_*i/24;a.push([1.4*Math.cos(t),1.4+1.4*Math.sin(t)])}return a})(),txt:'Жарты дөңгелек диаметрі бойынша айналғанда <b>шар</b> шығады, ал жарты шеңбер <b>сфераны</b> (шардың бетін) сызады. Сфераның барлық нүктелері центрден R қашықтықта.'},
  dbl:{s:'Үшбұрыш табаны бойымен → қос конус',p:[[0,0],[1.3,1.4],[0,2.8]],txt:'Теңбүйірлі үшбұрыш табаны бойымен айналғанда табандары ортақ <b>екі конус</b> шығады. Мұндай дененің көлемі екі конустың көлемдерінің қосындысына тең.'}};
 const sel=st.btn(0,Object.keys(PR).map(k=>[k,PR[k].s]),k=>{id=k;sel.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));st.draw();info()});box.insertBefore(sel,box.firstChild);
 const aS=st.slider('Бұрылу бұрышы',0,360,5,ang,v=>{ang=v;stop();st.draw()},v=>v+'°');
 st.btn(0,[['play','▶ Айналдыру'],['reset','Бастапқы көрініс']],k=>{if(k==='play'){if(raf){stop();return}if(ang>=360)ang=0;const go=()=>{ang=Math.min(360,ang+3);aS.value=ang;aS.parentNode.lastChild.textContent=ang+'°';st.draw();raf=ang<360?requestAnimationFrame(go):0};raf=requestAnimationFrame(go);return}stop();st.a=.38;st.b=.5;st.zoom=1;st.draw()});
 function stop(){if(raf){cancelAnimationFrame(raf);raf=0}}
 const info=()=>{live.innerHTML=PR[id].txt+'<br>Жүгірткі 360°-қа жеткенде дене толық шығады: әр нүкте оске перпендикуляр жазықтықта шеңбер сызады, ал оның центрі оське жатады.'};
 st.draw=()=>{const P=PR[id].p,th=ang*D2R,R3=(q,a)=>[q[0]*Math.cos(a),q[1],q[0]*Math.sin(a)],ymax=Math.max(...P.map(q=>q[1])),xm=Math.max(...P.map(q=>q[0]));
  const ctr=[0,ymax/2,0],R0=Math.max(ymax/2+.4,xm)*1.25,pj=p=>st.pj(p,ctr,R0);let o='';
  const nS=Math.max(1,Math.round(ang/15));for(let i=0;i<=nS;i++){const a=th*i/nS,q=P.map(p=>pj(R3(p,a)));o+=`<polyline points="${polyStr(q)}" fill="none" stroke="var(--brand)" stroke-opacity=".45" stroke-width="1.2"/>`}
  const lat=id==='sph'?P.filter((_,i)=>i%3===0):P;lat.forEach(p=>{if(p[0]<1e-6)return;const q=[];const n=Math.max(2,Math.round(ang/4));for(let i=0;i<=n;i++)q.push(pj(R3(p,th*i/n)));o+=`<polyline points="${polyStr(q)}" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-opacity=".8"/>`});
  o+=sL(pj([0,-.4,0]),pj([0,ymax+.4,0]),'var(--c-h)',2,'7 5');
  o+=sP(P.map(p=>pj(R3(p,0))),'fill="var(--c-ap)" fill-opacity=".18" stroke="var(--c-ap)" stroke-width="1.6" stroke-dasharray="4 4"');
  o+=sP(P.map(p=>pj(R3(p,th))),'fill="var(--c-ap)" fill-opacity=".45" stroke="var(--c-ap)" stroke-width="2.4"');
  o+=sT(pj([0,ymax+.55,0]),'ось','var(--c-h)');st.svg.innerHTML=o};
 sel.querySelector('button').classList.add('on');st.draw();info()}};

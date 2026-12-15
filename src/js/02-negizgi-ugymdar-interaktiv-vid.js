
/* ===== Негізгі ұғымдар: интерактив виджеттер ===== */
const WD={NS:'http://www.w3.org/2000/svg',
svg(box,w=300,h=220){const s=document.createElementNS(WD.NS,'svg');s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.style.touchAction='none';s.style.overflow='hidden';box.appendChild(s);return s},
el(s,tag,at,txt){const e=document.createElementNS(WD.NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(txt!=null)e.textContent=txt;s.appendChild(e);return e},
btns(box,items,fn){const d=document.createElement('div');d.className='lv';d.style.margin='8px 0';d.innerHTML=items.map(x=>`<button class="btn ghost" data-k="${x[0]}">${x[1]}</button>`).join('');d.onclick=e=>{const b=e.target.closest('button');if(b)fn(b.dataset.k,b,d)};box.appendChild(d);return d},
mark(d,k){d.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k))},
drag(s,pts,fn){pts.forEach(p=>{p.h=WD.el(s,'circle',{r:10,fill:p.c||'var(--brand)',stroke:'#fff','stroke-width':2,style:'cursor:grab'});p.l=WD.el(s,'text',{'font-size':15,'font-weight':700,fill:'var(--ink)','pointer-events':'none'},p.n||'');
 p.h.addEventListener('pointerdown',e=>{p.on=1;p.h.setPointerCapture(e.pointerId);e.preventDefault();if(p.down)p.down()});
 p.h.addEventListener('pointermove',e=>{if(!p.on)return;const r=s.getBoundingClientRect(),v=s.viewBox.baseVal;let x=(e.clientX-r.left)*v.width/r.width,y=(e.clientY-r.top)*v.height/r.height;[p.x,p.y]=p.clamp?p.clamp(x,y):[Math.max(14,Math.min(v.width-14,x)),Math.max(14,Math.min(v.height-14,y))];fn()});
 p.h.addEventListener('pointerup',()=>p.on=0)});
 return()=>pts.forEach(p=>{p.h.setAttribute('cx',p.x);p.h.setAttribute('cy',p.y);p.l.setAttribute('x',p.x+12);p.l.setAttribute('y',p.y-12)})},
n1:v=>v.toFixed(1).replace('.',','),
loop(f){let on=1;const g=t=>{if(on&&f(t)!==false)requestAnimationFrame(g)};requestAnimationFrame(g);return()=>on=0}};
const BASIC_W=[
{t:'Түзу, сәуле, кесінді',def:'A және B нүктелерін тартып көр. Режимді ауыстырғанда фигура қалай созылатынын бақыла.',mount(box,live){
 const s=WD.svg(box),A={x:70,y:150,n:'A',c:'#e0457b'},B={x:200,y:90,n:'B',c:'#2a9d8f'};
 const ln=WD.el(s,'line',{stroke:'var(--brand)','stroke-width':4,'stroke-linecap':'round'});
 const place=WD.drag(s,[A,B],()=>draw());let m='seg',eA=0,eB=0,tA=0,tB=0,run=0;
 const bar=WD.btns(box,[['seg','Кесінді'],['ray','Сәуле'],['line','Түзу']],k=>{m=k;tA=k==='line'?1:0;tB=k==='seg'?0:1;WD.mark(bar,k);if(!run){run=1;const st=WD.loop(()=>{eA+=(tA-eA)*.14;eB+=(tB-eB)*.14;draw();if(Math.abs(tA-eA)+Math.abs(tB-eB)<.01){eA=tA;eB=tB;draw();run=0;return false}})}});
 function draw(){const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
  ln.setAttribute('x1',A.x-ux*500*eA);ln.setAttribute('y1',A.y-uy*500*eA);ln.setAttribute('x2',B.x+ux*500*eB);ln.setAttribute('y2',B.y+uy*500*eB);place();
  live.innerHTML=m==='seg'?`<b>AB кесіндісі:</b> екі ұшы бар, ұзындығы өлшенеді: AB = ${WD.n1(L/30)} см`:m==='ray'?'<b>AB сәулесі:</b> A нүктесінен басталып, B арқылы шексіз жалғасады. Ұзындығы жоқ.':'<b>AB түзуі:</b> екі жаққа шексіз жалғасады. Ұшы да, ұзындығы да жоқ.'}
 WD.mark(bar,'seg');draw()}},
{t:'Бұрыш түрлері',def:'B нүктесін шеңбер бойымен тартыңыз немесе жүгірткіні қолданыңыз. Бұрыш түрі мен түсі өзгереді.',mount(box,live){
 const s=WD.svg(box),O={x:70,y:185},R=125;let th=50;
 const sec=WD.el(s,'path',{opacity:.3}),arc=WD.el(s,'path',{fill:'none','stroke-width':3}),sq=WD.el(s,'path',{fill:'none',stroke:'var(--ink)','stroke-width':2});
 WD.el(s,'line',{x1:O.x,y1:O.y,x2:O.x+R+25,y2:O.y,stroke:'var(--ink)','stroke-width':3,'stroke-linecap':'round'});
 const rb=WD.el(s,'line',{x1:O.x,y1:O.y,stroke:'var(--ink)','stroke-width':3,'stroke-linecap':'round'}),tx=WD.el(s,'text',{'font-size':16,'font-weight':700,fill:'var(--ink)'});
 const B={n:'B',c:'#e0457b',x:0,y:0,clamp(x,y){let a=Math.atan2(O.y-y,x-O.x);if(a<0)a=x<O.x?Math.PI:0;th=Math.round(a*180/Math.PI);if(Math.abs(th-90)<4)th=90;return[O.x+R*Math.cos(th*Math.PI/180),O.y-R*Math.sin(th*Math.PI/180)]}};
 const place=WD.drag(s,[B],()=>{sl.value=th;draw(1)});
 const sl=document.createElement('input');sl.type='range';sl.min=0;sl.max=180;sl.value=th;sl.style.width='100%';sl.oninput=()=>{th=+sl.value;draw()};box.appendChild(sl);
 const bar=WD.btns(box,[['30','30°'],['90','90°'],['120','120°'],['180','180°']],k=>{const to=+k,st=WD.loop(()=>{th+=Math.sign(to-th)*Math.min(3,Math.abs(to-th));sl.value=th;draw();return th!==to})});
 const P=(r,a)=>[O.x+r*Math.cos(a*Math.PI/180),O.y-r*Math.sin(a*Math.PI/180)];
 function draw(fromDrag){const r=th*Math.PI/180;if(!fromDrag){B.x=O.x+R*Math.cos(r);B.y=O.y-R*Math.sin(r)}
  const type=th===0?['нөлдік','#888']:th<90?['сүйір','#2a9d8f']:th===90?['тік','var(--brand)']:th<180?['доғал','#e9a23b']:['жазыңқы','#e0457b'];
  rb.setAttribute('x2',B.x);rb.setAttribute('y2',B.y);const p1=P(45,0),p2=P(45,th);
  sec.setAttribute('d',th?`M${O.x} ${O.y}L${p1}A45 45 0 0 0 ${p2}Z`:'');sec.setAttribute('fill',type[1]);arc.setAttribute('d',th?`M${p1}A45 45 0 0 0 ${p2}`:'');arc.setAttribute('stroke',type[1]);
  sq.setAttribute('d',th===90?`M${O.x+18} ${O.y}v-18h-18`:'');const m=P(70,th/2);tx.setAttribute('x',m[0]-14);tx.setAttribute('y',m[1]+5);tx.textContent=th+'°';place();
  live.innerHTML=`<b>${th}° — ${type[0]} бұрыш.</b> ${th<90?'0°-тан үлкен, 90°-тан кіші.':th===90?'Дәл 90°: қабырғалар перпендикуляр.':th<180?'90°-тан үлкен, 180°-тан кіші.':'Қабырғалары бір түзуді құрайды.'}`}
 draw()}},
{t:'Іргелес және вертикаль бұрыштар',def:'Екінші түзуді айналдырыңыз. Төрт бұрыштың қайсысы қосындысы 180° болатынын, қайсысы тең екенін көр.',mount(box,live){
 const s=WD.svg(box),C={x:150,y:110},col=['#e0457b','#2a9d8f','#e0457b','#2a9d8f'];let f=60,mode='all';
 const sec=[0,1,2,3].map(i=>WD.el(s,'path',{fill:col[i]})),lab=[0,1,2,3].map(()=>WD.el(s,'text',{'font-size':13,'font-weight':700,fill:'var(--ink)','text-anchor':'middle'}));
 WD.el(s,'line',{x1:20,y1:C.y,x2:280,y2:C.y,stroke:'var(--ink)','stroke-width':3,'stroke-linecap':'round'});
 const l2=WD.el(s,'line',{stroke:'var(--brand)','stroke-width':3,'stroke-linecap':'round'});
 const P=(r,a)=>[C.x+r*Math.cos(a*Math.PI/180),C.y-r*Math.sin(a*Math.PI/180)],sl=document.createElement('input');sl.type='range';sl.min=20;sl.max=160;sl.value=f;sl.style.width='100%';sl.oninput=()=>{f=+sl.value;draw()};box.appendChild(sl);
 let stop=null;const bar=WD.btns(box,[['all','Барлығы'],['adj','Іргелес'],['vert','Вертикаль'],['play','Қозғалту']],(k)=>{if(k==='play'){if(stop){stop();stop=null;return}const t0=performance.now();stop=WD.loop(t=>{f=Math.round(90+65*Math.sin((t-t0)/900));sl.value=f;draw()});return}mode=k;WD.mark(bar,k);draw()});
 function draw(){const a=[[0,f],[f,180],[180,180+f],[180+f,360]],v=[f,180-f,f,180-f],op=[1,1,1,1].map((_,i)=>mode==='adj'?(i<2?.75:.1):mode==='vert'?(i%2===0?.75:.1):.45);
  a.forEach((x,i)=>{const p0=P(36,x[0]),p1=P(36,x[1]);sec[i].setAttribute('d',`M${C.x} ${C.y}L${p0}A36 36 0 0 0 ${p1}Z`);sec[i].setAttribute('opacity',op[i]);const m=P(56,(x[0]+x[1])/2);lab[i].setAttribute('x',m[0]);lab[i].setAttribute('y',m[1]+4);lab[i].textContent=v[i]+'°';lab[i].setAttribute('opacity',op[i]>.2?1:.25)});
  const q=P(115,f),r=P(115,f+180);l2.setAttribute('x1',q[0]);l2.setAttribute('y1',q[1]);l2.setAttribute('x2',r[0]);l2.setAttribute('y2',r[1]);
  live.innerHTML=mode==='adj'?`<b>Іргелес бұрыштар:</b> ${f}° + ${180-f}° = 180°`:mode==='vert'?`<b>Вертикаль бұрыштар тең:</b> ${f}° = ${f}°`:`Қарама-қарсы бұрыштар тең (${f}° және ${180-f}°), көрші бұрыштардың қосындысы 180°.`}
 WD.mark(bar,'all');draw()}},
{t:'Перпендикуляр және көлбеу',def:'P нүктесін де, Q нүктесін де тартыңыз. Перпендикуляр әрқашан ең қысқа қашықтық екеніне көз жеткіз.',mount(box,live){
 const s=WD.svg(box),Y=180,P={n:'P',c:'#e0457b',x:140,y:55,clamp:(x,y)=>[Math.max(25,Math.min(275,x)),Math.max(30,Math.min(Y-30,y))]},Q={n:'Q',c:'#2a9d8f',x:235,y:Y,clamp:x=>[Math.max(20,Math.min(280,x)),Y]};
 WD.el(s,'line',{x1:10,y1:Y,x2:290,y2:Y,stroke:'var(--ink)','stroke-width':3});WD.el(s,'text',{x:268,y:Y+22,'font-size':14,fill:'var(--ink)'},'ℓ');
 const pq=WD.el(s,'line',{stroke:'#e9a23b','stroke-width':4,'stroke-linecap':'round'}),ph=WD.el(s,'line',{stroke:'var(--brand)','stroke-width':4,'stroke-linecap':'round'}),sq=WD.el(s,'path',{fill:'none',stroke:'var(--ink)','stroke-width':2}),hl=WD.el(s,'text',{'font-size':15,'font-weight':700,fill:'var(--ink)'},'H');
 let stop=null;const place=WD.drag(s,[P,Q],()=>{if(stop){stop();stop=null}draw()});
 WD.btns(box,[['go','Q-ді жүгірту']],()=>{if(stop){stop();stop=null;return}const t0=performance.now();stop=WD.loop(t=>{Q.x=150+120*Math.sin((t-t0)/700);Q.x=Math.max(20,Math.min(280,Q.x+(P.x-150)));draw()})});
 function draw(){const a=(Y-P.y)/30,dx=Q.x-P.x,b=Math.hypot(dx,Y-P.y)/30,sg=dx>=0?1:-1;
  pq.setAttribute('x1',P.x);pq.setAttribute('y1',P.y);pq.setAttribute('x2',Q.x);pq.setAttribute('y2',Y);ph.setAttribute('x1',P.x);ph.setAttribute('y1',P.y);ph.setAttribute('x2',P.x);ph.setAttribute('y2',Y);
  sq.setAttribute('d',`M${P.x+sg*13} ${Y}v-13h${-sg*13}`);hl.setAttribute('x',P.x-18);hl.setAttribute('y',Y+20);place();
  live.innerHTML=`<b>PH</b> (перпендикуляр) = ${WD.n1(a)} см, <b>PQ</b> (көлбеу) = ${WD.n1(b)} см.<br>`+(Math.abs(dx)<3?'Q нүктесі H нүктесімен беттесті: көлбеу перпендикулярға айналды, қашықтық ең қысқа.':`PQ > PH, себебі PQ² = PH² + HQ² (гипотенуза катеттен ұзын).`)}
 draw()}}];
Object.assign(TOPIC_PAGES.find(p=>p.id===10),{widgets:BASIC_W,
deep:['Геометрия нүктеден басталады. Нүктенің өлшемі жоқ, тек орны бар: оны бас әріппен белгілейміз (A, B, C). Екі нүкте арқылы жалғыз ғана түзу жүргізуге болады.','Түзу екі жаққа шексіз жалғасады, сондықтан оның ұшы да, ұзындығы да жоқ. Сәуле бір нүктеден басталып, бір жаққа шексіз жалғасады. Кесінді екі нүктемен шектелген, сондықтан оның ұзындығы бар және ортасын табуға болады.','Бұрыш — бір нүктеден шыққан екі сәуледен жасалған фигура. Бұрыштың өлшемі градуспен беріледі: 90°-тан кіші бұрыш сүйір, 90° — тік, 90°-тан үлкен және 180°-тан кіші доғал, ал 180° — жазыңқы бұрыш.','Екі түзу қиылысқанда төрт бұрыш шығады. Көрші бұрыштар іргелес деп аталады, олардың қосындысы 180°. Қарама-қарсы бұрыштар вертикаль деп аталады, олар өзара тең.','Екі түзу 90° бұрыш жасап қиылысса, олар перпендикуляр болады. Нүктеден түзуге түсірілген перпендикуляр — сол нүктеден түзуге дейінгі ең қысқа қашықтық, ал кез келген көлбеу одан ұзын.'],
notes:['Екі нүкте арқылы бір ғана түзу өтеді','Кесіндінің ортасы оны екі тең бөлікке бөледі: AM = MB = AB/2','Іргелес бұрыштардың қосындысы 180°','Вертикаль бұрыштар тең','Нүктеден түзуге түсірілген перпендикуляр ең қысқа қашықтық','Бұрыш түрлері: сүйір < 90°, тік = 90°, доғал 90°–180°, жазыңқы = 180°'],
formulas:['∠1 + ∠2 = 180°','∠1 = ∠3','a ⊥ b','AM = MB = AB/2'],
ex:[['Іргелес бұрыштардың бірі 70°. Екіншісі қандай?','Қосындысы 180°, сондықтан 180° − 70° = 110°.'],['Вертикаль бұрыш 35°. Қалған үш бұрышты тап.','Вертикаль бұрыш 35°-қа тең, ал екі іргелес бұрыш 180° − 35° = 145°. Жауабы: 35°, 145°, 145°.'],['Іргелес бұрыштар 2 : 7 қатынасындай. Олардың шамасы қандай?','2x + 7x = 180°, x = 20°. Бұрыштар 40° және 140°.'],['M нүктесі AB кесіндісінің ортасы, AM = 3x + 1, MB = 2x + 4. AB-ны тап.','3x + 1 = 2x + 4, x = 3. AM = 10, AB = 20.']]});

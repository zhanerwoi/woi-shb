/* ---------- THEORY DATA (each renders once, some are fully live/draggable) ---------- */
const theoryData=[
 {t:"Шеңбер",def:"Бір центрден бірдей қашықтықта жатқан нүктелер жиыны.",kind:'point',start:35,
   render:(ang)=>{const[ax,ay]=pt(cx,cy,80,ang);return {svg:`${svgCircle(cx,cy,80)}${svgDot(cx,cy)}${svgLabel(cx+6,cy-6,'O')}<circle class="dragpt" cx="${ax}" cy="${ay}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h0"/>`, live:'Кез келген нүкте центрден бірдей <b>80 px</b> қашықтықта'};}},
 {t:"Дөңгелек",def:"Шеңбермен қоршалған жазықтықтың бөлігі (шеңбердің іші).",kind:'static',
   svg:`${svgCircle(cx,cy,80)}<circle cx="${cx}" cy="${cy}" r="79" fill="var(--brand-soft)" opacity="0.6"/>`},
 {t:"Центр",def:"Шеңбердің барлық нүктелерінен бірдей қашықтықтағы нүкте.",kind:'static',
   svg:`${svgCircle(cx,cy,80)}${svgDot(cx,cy,'var(--brand2)')}${svgLabel(cx+8,cy-8,'O')}`},
 {t:"Радиус",def:"Центрді шеңбер нүктесімен қосатын кесінді.",kind:'point',start:35,
   render:(ang)=>{const[ax,ay]=pt(cx,cy,80,ang);return {svg:`${svgCircle(cx,cy,80)}<line x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}" class="measureLine" stroke="var(--brand)" stroke-width="2.5"/>${svgDot(cx,cy)}<circle class="dragpt" cx="${ax}" cy="${ay}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h0"/>${svgLabel((cx+ax)/2+6,(cy+ay)/2-4,'r')}`, live:'r = <b>8.0</b> см (шартты)'};}},
 {t:"Диаметр",def:"Центр арқылы өтетін хорда; ең ұзын хорда. d = 2r.",kind:'point',start:20,
   render:(ang)=>{const[ax,ay]=pt(cx,cy,80,ang);const[bx,by]=pt(cx,cy,80,ang+180);return {svg:`${svgCircle(cx,cy,80)}<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" class="measureLine" stroke="var(--brand)" stroke-width="2.5"/>${svgDot(bx,by)}${svgDot(cx,cy)}<circle class="dragpt" cx="${ax}" cy="${ay}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h0"/>${svgLabel(cx-10,cy+20,'d')}`, live:'d = 2r = <b>16.0</b> см (шартты)'};}},
 {t:"Хорда",def:"Шеңбердің екі нүктесін қосатын кесінді. Екі ұшын да тартып көр — ұзындығы өзгереді.",kind:'chord',startA:60,startB:170,
   render:(a1,a2)=>{const[ax,ay]=pt(cx,cy,80,a1);const[bx,by]=pt(cx,cy,80,a2);const L=(2*80*Math.sin(Math.abs(a1-a2)*Math.PI/360)/10).toFixed(1);
     return {svg:`${svgCircle(cx,cy,80)}<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" class="measureLine" stroke="var(--brand)" stroke-width="2.5"/>${svgDot(cx,cy)}<circle class="dragpt" cx="${ax}" cy="${ay}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h0"/><circle class="dragpt" cx="${bx}" cy="${by}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h1"/>`, live:'хорда ≈ <b>'+L+'</b> см (шартты)'};}},
 {t:"Доға",def:"Шеңбердің екі нүктесінің арасындағы бөлігі. Ұшын тартып, доғаның өзгеруін көр.",kind:'chord',startA:20,startB:110,
   render:(a1,a2)=>{const[ax,ay]=pt(cx,cy,80,a1);const[bx,by]=pt(cx,cy,80,a2);let lo=Math.min(a1,a2),hi=Math.max(a1,a2);let d='';for(let a=lo;a<=hi;a+=4){const[x,y]=pt(cx,cy,80,a);d+=(a===lo?'M':'L')+x+' '+y+' ';}
     return {svg:`${svgCircle(cx,cy,80)}<path d="${d}" stroke="var(--brand2)" stroke-width="5" fill="none"/><circle class="dragpt" cx="${ax}" cy="${ay}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h0"/><circle class="dragpt" cx="${bx}" cy="${by}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h1"/>`, live:'доға ≈ <b>'+Math.round(hi-lo)+'°</b>'};}},
 {t:"Қиюшы түзу",def:"Шеңберді екі нүктеде қиып өтетін түзу. Оны тартып, екі қиылысу нүктесінің қалай бірге жылжитынын көр.",kind:'secantLine',start:25,
   render:(ang)=>{const[ax,ay]=pt(cx,cy,80,ang);const[bx,by]=pt(cx,cy,80,ang+130);const dx=bx-ax,dy=by-ay;const ex=ax-dx*0.4,ey=ay-dy*0.4,fx=bx+dx*0.4,fy=by+dy*0.4;
     return {svg:`${svgCircle(cx,cy,80)}<line x1="${ex}" y1="${ey}" x2="${fx}" y2="${fy}" class="measureLine" stroke="var(--brand)" stroke-width="2.5"/>${svgDot(ax,ay)}${svgDot(bx,by)}<circle class="dragpt" cx="${ax}" cy="${ay}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h0"/>`, live:'екі қиылысу нүктесі әрдайым шеңберде қалады'};}},
 {t:"Жанама",def:"Шеңбермен тек бір нүктеде жанасатын түзу; жанасу нүктесіне жүргізілген радиусқа перпендикуляр. Нүктені шеңбер бойымен тартып көр.",kind:'point',start:0,
   render:(ang)=>{const[tx,ty]=pt(cx,cy,80,ang);const perp=ang+90;const dx=Math.cos(perp*Math.PI/180)*45, dy=-Math.sin(perp*Math.PI/180)*45;
     return {svg:`${svgCircle(cx,cy,80)}<line x1="${cx}" y1="${cy}" x2="${tx}" y2="${ty}" stroke="var(--ink-soft)" stroke-width="2"/><line x1="${tx-dx}" y1="${ty-dy}" x2="${tx+dx}" y2="${ty+dy}" class="measureLine" stroke="var(--brand)" stroke-width="2.5"/>${svgDot(cx,cy)}<circle class="dragpt" cx="${tx}" cy="${ty}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h0"/>`, live:'радиус пен жанама әрдайым 90°'};}},
 {t:"Центрлік бұрыш",def:"Төбесі центрде жатқан бұрыш. Оның шамасы қарсы жатқан доғаның шамасына тең. Ұшын тартып бұрышты өзгерт.",kind:'chord',startA:20,startB:100,
   render:(a1,a2)=>{const[ax,ay]=pt(cx,cy,80,a1);const[bx,by]=pt(cx,cy,80,a2);const ang=Math.round(Math.abs(a1-a2));
     return {svg:`${svgCircle(cx,cy,80)}<line x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}" stroke="var(--brand)" stroke-width="2.5"/><line x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}" stroke="var(--brand)" stroke-width="2.5"/>${svgDot(cx,cy)}<circle class="dragpt" cx="${ax}" cy="${ay}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h0"/><circle class="dragpt" cx="${bx}" cy="${by}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h1"/>${svgLabel(cx+10,cy-30,'∠O='+ang+'°')}`, live:'∠O = ⌣AB = <b>'+ang+'°</b>'};}},
 {t:"Іштей сызылған бұрыш",def:"Төбесі шеңберде жатқан бұрыш. Оның шамасы қарсы жатқан доғаның жартысына тең. Төбені тартып көр.",kind:'point',start:260,
   render:(ang)=>{const[ax,ay]=pt(cx,cy,80,150);const[bx,by]=pt(cx,cy,80,20);const[vx,vy]=pt(cx,cy,80,ang);
     const arcSpan=Math.round(360-Math.abs(150-20));
     return {svg:`${svgCircle(cx,cy,80)}<line x1="${vx}" y1="${vy}" x2="${ax}" y2="${ay}" stroke="var(--brand)" stroke-width="2.5"/><line x1="${vx}" y1="${vy}" x2="${bx}" y2="${by}" stroke="var(--brand)" stroke-width="2.5"/>${svgDot(ax,ay)}${svgDot(bx,by)}<circle class="dragpt" cx="${vx}" cy="${vy}" r="7" fill="var(--brand2)" stroke="#fff" stroke-width="2" id="h0"/>${svgLabel(vx-16,vy+18,'A')}`, live:'∠A тұрақты — тек бір доғаға сүйенгенде ғана өзгереді'};}},
];
const theoryGrid=document.getElementById('theoryGrid');
const H=(i,x,y)=>`<circle data-h="${i}" class="dragpt" cx="${x}" cy="${y}" r="8" fill="var(--brand2)" stroke="#fff" stroke-width="2"/>`;
const LN=(x1,y1,x2,y2,c,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||'var(--brand)'}" stroke-width="2.5" ${d?'class="measureLine"':''}/>`;
theoryData[1]={t:"Дөңгелек",def:"Шеңбермен қоршалған бөлік. Нүктені тартып радиусты өзгерт — аудан қалай өседі?",kind:'rad',start:[80],
 render:r=>({svg:`<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2.5"/>${svgDot(cx,cy)}${LN(cx,cy,cx+r,cy)}${H(0,cx+r,cy)}`,live:`r = <b>${(r/10).toFixed(1)}</b> см, S = πr² ≈ <b>${(Math.PI*r*r/100).toFixed(1)}</b> см²`})};
theoryData[2]={t:"Центр",def:"Шеңбердің барлық нүктесінен бірдей қашықтықтағы нүкте. Центрді тарт — қашықтық өзгермейді.",kind:'center',start:[120,120],
 render:(x,y)=>{let s=svgCircle(x,y,60);[30,150,270].forEach(a=>{const[px,py]=pt(x,y,60,a);s+=LN(x,y,px,py,0,1)+svgDot(px,py)});return{svg:s+H(0,x,y),live:'OA = OB = OC = <b>6.0</b> см'}}};
theoryData[7]={t:"Қиюшы түзу",def:"Шеңберді екі нүктеде қиып өтетін түзу. Екі нүктені де тарт — түзу бірге қозғалады.",kind:'chord',startA:25,startB:155,
 render:(a1,a2)=>{const[ax,ay]=pt(cx,cy,80,a1),[bx,by]=pt(cx,cy,80,a2),dx=bx-ax,dy=by-ay;return{svg:svgCircle(cx,cy,80)+LN(ax-dx*.4,ay-dy*.4,bx+dx*.4,by+dy*.4,0,1)+H(0,ax,ay)+H(1,bx,by),live:'қиылысу нүктелері әрдайым шеңберде'}}};
theoryData[10]={t:"Іштей сызылған бұрыш",def:"Төбесі шеңберде жатқан бұрыш. Үш нүктенің кез келгенін тарт: бұрыш сүйенген доғаның жартысы болып қалады.",kind:'tri',start:[260,150,20],
 render:(v,a,b)=>{const[vx,vy]=pt(cx,cy,80,v),[ax,ay]=pt(cx,cy,80,a),[bx,by]=pt(cx,cy,80,b);let d=Math.abs(Math.atan2(ay-vy,ax-vx)-Math.atan2(by-vy,bx-vx))*180/Math.PI;if(d>180)d=360-d;
  return{svg:svgCircle(cx,cy,80)+LN(vx,vy,ax,ay)+LN(vx,vy,bx,by)+LN(cx,cy,ax,ay,'var(--ink-soft)',1)+LN(cx,cy,bx,by,'var(--ink-soft)',1)+svgDot(cx,cy)+H(0,vx,vy)+H(1,ax,ay)+H(2,bx,by),live:`∠A = <b>${d.toFixed(0)}°</b>, ⌣BC = <b>${(2*d).toFixed(0)}°</b> (2 есе көп)`}}};
function mountInteractive(svgEl,c,liveEl){
 const S=c.S?[...c.S]:c.kind==='chord'?[c.startA,c.startB]:c.kind==='tri'||c.kind==='center'||c.kind==='rad'?[...c.start]:[c.start];
 const draw=()=>{const o=c.render(...S);svgEl.innerHTML=o.svg.replace(/id="h(\d)"/g,'data-h="$1"');if(liveEl)liveEl.innerHTML=o.live;};
 draw();
 makeDraggable(svgEl,(h,x,y)=>{
  if(c.drag){c.drag(S,h,x,y);draw();return;}
  if(c.kind==='rad')S[0]=Math.min(105,Math.max(20,dist(cx,cy,x,y)));
  else if(c.kind==='center'){S[0]=Math.min(175,Math.max(65,x));S[1]=Math.min(175,Math.max(65,y));}
  else S[h]=Math.atan2(cy-y,x-cx)*180/Math.PI;
  draw();});
}
const RAD=Math.PI/180;
theoryData.push(
{t:"Түзу мен шеңбер",def:"Орналасуы центрден түзуге дейінгі d қашықтыққа байланысты. Нүктені жоғары-төмен тарт.",S:[40],
 drag:(S,h,x,y)=>{let d=Math.abs(y-cy);if(Math.abs(d-60)<5)d=60;S[0]=cy-Math.min(d,105)},
 render:Y=>{const d=(cy-Y)/10,k=Math.abs(d-6)<.01?1:d<6?2:0;let g=`<circle cx="${cx}" cy="${cy}" r="60" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2.5"/>`+svgDot(cx,cy)+LN(10,Y,230,Y,'var(--brand2)')+LN(cx,cy,cx,Y,0,1);
  if(k==2){const w=Math.sqrt(3600-(Y-cy)**2);g+=svgDot(cx-w,Y,'var(--brand2)')+svgDot(cx+w,Y,'var(--brand2)')}if(k==1)g+=svgDot(cx,Y,'var(--brand2)');
  return{svg:g+H(0,215,Y),live:`d = <b>${d.toFixed(1)}</b>, r = 6.0 → `+['d &gt; r: <b>0</b> ортақ нүкте (қиылыспайды)','d = r: <b>1</b> ортақ нүкте (жанама)','d &lt; r: <b>2</b> ортақ нүкте (қиюшы)'][k]}}},
{t:"Екі шеңбердің орналасуы",def:"Кіші шеңбердің центрін тартып, d қашықтығын өзгерт (R = 5, r = 3).",S:[170,120],
 drag:(S,h,x,y)=>{let dx=x-90,dy=y-120,d=Math.hypot(dx,dy),t=[80,20,0].find(v=>Math.abs(d-v)<4);if(t!==undefined){const f=d?t/d:0;dx*=f;dy*=f;d=t}if(d>105){dx*=105/d;dy*=105/d}S[0]=90+dx;S[1]=120+dy},
 render:(x,y)=>{const d=Math.hypot(x-90,y-120)/10,e=.05;const k=d<e?5:Math.abs(d-8)<e?1:d>8?0:Math.abs(d-2)<e?3:d>2?2:4;
  return{svg:`<circle cx="90" cy="120" r="50" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="30" fill="var(--brand2)" fill-opacity=".25" stroke="var(--brand2)" stroke-width="2.5"/>`+LN(90,120,x,y,0,1)+svgDot(90,120)+H(0,x,y),
  live:`d = <b>${d.toFixed(1)}</b> (R+r = 8, |R−r| = 2)<br>`+['d &gt; R+r — сырттай орналасқан (ортақ нүкте жоқ)','d = R+r — сырттай жанасады','|R−r| &lt; d &lt; R+r — екі нүктеде қиылысады','d = |R−r| — іштей жанасады','d &lt; |R−r| — бірінің ішінде','d = 0 — концентрлік шеңберлер'][k]}}},
{t:"Сектор және сегмент",def:"Нүктені тартып бұрышты өзгерт. Сектор — екі радиус пен доға; сегмент — хорда мен доға (қою түспен).",S:[70],
 drag:(S,h,x,y)=>{let a=Math.atan2(cy-y,x-cx)/RAD;if(a<0)a+=360;S[0]=Math.min(345,Math.max(15,a))},
 render:a=>{const R=80,[x0,y0]=pt(cx,cy,R,0),[x1,y1]=pt(cx,cy,R,a),b=a>180?1:0,sec=Math.PI*64*a/360,tri=32*Math.sin(a*RAD);
  return{svg:`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--line)" stroke-width="2"/><path d="M${cx} ${cy}L${x0} ${y0}A${R} ${R} 0 ${b} 0 ${x1} ${y1}Z" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2"/><path d="M${x0} ${y0}A${R} ${R} 0 ${b} 0 ${x1} ${y1}Z" fill="var(--brand2)" fill-opacity=".55"/>`+svgDot(cx,cy)+H(0,x1,y1),
  live:`α = <b>${a.toFixed(0)}°</b>, r = 8 см<br>сектор = <b>${sec.toFixed(1)}</b> см², сегмент = сектор − △ = <b>${(sec-tri).toFixed(1)}</b> см²`}}},
{t:"Іштей сызылған төртбұрыш",def:"Төрт нүктені шеңбер бойымен тарт: қарама-қарсы бұрыштардың қосындысы әрдайым 180°.",S:[100,190,260,340],
 drag:(S,h,x,y)=>{S[h]=Math.atan2(cy-y,x-cx)/RAD},
 render:(...a)=>{const P=a.map(v=>(v%360+360)%360).sort((p,q)=>p-q).map(v=>pt(cx,cy,80,v));
  const g=P.map((p,i)=>{const u=P[(i+3)%4],w=P[(i+1)%4];let d=Math.abs(Math.atan2(u[1]-p[1],u[0]-p[0])-Math.atan2(w[1]-p[1],w[0]-p[0]))/RAD;return d>180?360-d:d});
  return{svg:svgCircle(cx,cy,80)+`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2.5"/>`+a.map((v,i)=>H(i,...pt(cx,cy,80,v))).join(''),
  live:`∠A + ∠C = <b>${(g[0]+g[2]).toFixed(0)}°</b>, ∠B + ∠D = <b>${(g[1]+g[3]).toFixed(0)}°</b>`}}});
const SQ=f=>{const b=140*Math.cos(f*RAD),d=Math.sqrt(Math.max(0,b*b-17100));return[b-d,b+d]},PP=(f,t)=>[220-Math.cos(f*RAD)*t,120+Math.sin(f*RAD)*t],CL=v=>Math.max(-19,Math.min(19,v)),CIR=`<circle cx="80" cy="120" r="50" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2.5"/>`;
theoryData.push(
{t:"Доға түрлері",def:"Екі нүкте шеңберді екі доғаға бөледі. Нүктені тартып кіші, жарты және үлкен доғаны ажырат.",S:[80],
 drag:(S,h,x,y)=>{let a=Math.atan2(cy-y,x-cx)/RAD;if(a<0)a+=360;if(Math.abs(a-180)<5)a=180;S[0]=Math.min(350,Math.max(10,a))},
 render:a=>{const R=80,[x0,y0]=pt(cx,cy,R,0),[x1,y1]=pt(cx,cy,R,a);
  return{svg:`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--line)" stroke-width="3"/><path d="M${x0} ${y0}A${R} ${R} 0 ${a>180?1:0} 0 ${x1} ${y1}" fill="none" stroke="var(--brand)" stroke-width="5"/>`+LN(cx,cy,x0,y0,0,1)+LN(cx,cy,x1,y1,0,1)+svgDot(cx,cy)+svgDot(x0,y0)+H(0,x1,y1),
  live:`∠AOB = ⌣AB = <b>${a.toFixed(0)}°</b> (${a<180?'кіші доға':a==180?'жарты шеңбер':'үлкен доға'}), қалған доға = <b>${(360-a).toFixed(0)}°</b>`}}},
{t:"Екі қиюшы (сырттан)",def:"P — шеңберден тыс нүкте. Қиюшылардың шеткі нүктелерін тарт: PA·PB әрдайым бірдей.",S:[10,-14],
 drag:(S,h,x,y)=>{S[h]=CL(Math.atan2(y-120,220-x)/RAD)},
 render:(f1,f2)=>{let g=CIR+svgDot(220,120),L='';[f1,f2].forEach((f,i)=>{const[t1,t2]=SQ(f),A=PP(f,t1),B=PP(f,t2),c=i?'var(--brand2)':'var(--brand)';g+=LN(220,120,B[0],B[1],c)+svgDot(A[0],A[1])+H(i,B[0],B[1]);L+=(i?'PC·PD':'PA·PB')+` = ${(t1/10).toFixed(1)} · ${(t2/10).toFixed(1)} = <b>${(t1*t2/100).toFixed(1)}</b><br>`});return{svg:g,live:L}}},
{t:"Жанама + қиюшы",def:"Қиюшының шетін тарт: PT² әрдайым PA·PB-ға тең.",S:[8],
 drag:(S,h,x,y)=>{S[0]=CL(Math.atan2(y-120,220-x)/RAD)},
 render:f=>{const[t1,t2]=SQ(f),A=PP(f,t1),B=PP(f,t2),pt2=17100,ff=Math.asin(50/140)/RAD,T=PP(ff,Math.sqrt(pt2));
  return{svg:CIR+svgDot(220,120)+LN(220,120,T[0],T[1],'var(--brand2)')+svgDot(T[0],T[1])+LN(220,120,B[0],B[1])+svgDot(A[0],A[1])+H(0,B[0],B[1]),live:`PT² = <b>${(pt2/100).toFixed(1)}</b>, PA·PB = ${(t1/10).toFixed(1)} · ${(t2/10).toFixed(1)} = <b>${(t1*t2/100).toFixed(1)}</b>`}}});

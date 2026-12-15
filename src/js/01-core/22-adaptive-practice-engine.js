/* ---------- ADAPTIVE PRACTICE ENGINE ---------- */
const TOPICS=['radius_diameter','chord','central_angle','inscribed_angle','tangent','arc','secant'];
const TOPIC_LABEL={radius_diameter:'Радиус және диаметр',chord:'Хорда',central_angle:'Центрлік бұрыш',inscribed_angle:'Іштей сызылған бұрыш',tangent:'Жанама',arc:'Доға ұзындығы',secant:'Қиюшы түзу'};
function loadStats(){ try{return JSON.parse(localStorage.getItem(K('woi_stats')))||{topics:{},history:[],streak:0,points:0,correctTotal:0,total:0};}catch(e){return {topics:{},history:[],streak:0,points:0,correctTotal:0,total:0};} }
function saveStats(s){ try{localStorage.setItem(K('woi_stats'), JSON.stringify(s));localStorage.setItem(K('woi_upd'),String(Date.now()));}catch(e){} cloudPush(); }
function ensureTopics(s){ TOPICS.forEach(t=>{ if(!s.topics[t]) s.topics[t]={correct:0,total:0}; }); return s; }
let stats = ensureTopics(loadStats());
document.getElementById('streakPill').textContent=''+stats.streak;

function pickTopic(){
  if(sessionTopic) return sessionTopic;
  const weights=TOPICS.map(t=>{
    const st=stats.topics[t]; const total=st.total, err = total? (total-st.correct)/total : 0;
    let w=10;
    if(total>=3){ if(err>0.6) w=42; else if(err>0.4) w=26; else if(total>=5 && err<0.15) w=5; else w=13; }
    const recent=stats.history.slice(-2).map(h=>h.topic);
    if(recent.includes(t)) w*=0.35;
    return w;
  });
  const sum=weights.reduce((a,b)=>a+b,0); let r=Math.random()*sum;
  for(let i=0;i<TOPICS.length;i++){ r-=weights[i]; if(r<=0) return TOPICS[i]; }
  return TOPICS[TOPICS.length-1];
}
function rnd(a,b){return Math.floor(Math.random()*(b-a+1))+a;}
function pick(arr){return arr[Math.floor(Math.random()*arr.length)];}
const TRIPLES=[[3,4,5],[6,8,10],[9,12,15],[5,12,13],[8,15,17],[7,24,25]];

function genRadiusDiameter(){
  const r=rnd(3,24); const d=2*r;
  const mode=pick(['r2d','d2r','tf']);
  if(mode==='r2d'){
    const q=pick([`Шеңбердің радиусы ${r} см. Диаметрін тап.`,`Радиус r = ${r} см болса, диаметр қандай?`]);
    return {topic:'radius_diameter',sub:'r2d',type:'numeric',q,answer:d,unit:'см',
      svgf:()=>{const[ax,ay]=pt(cx,cy,75,25);const[bx,by]=pt(cx,cy,75,205);return svgCircle(cx,cy,75)+svgLine(ax,ay,bx,by)+svgDot(cx,cy)+svgLabel(cx+6,cy-30,'r='+r)},
      hints:['Радиус пен диаметрдің арасындағы байланысты еске түсір.','Диаметр радиустан 2 есе үлкен.','d = 2r','d = 2 × '+r+' = '+d+' см']};
  } else if(mode==='d2r'){
    const q=pick([`Диаметрі ${d} см болатын шеңбердің радиусын тап.`,`d = ${d} см болса, r неге тең?`]);
    return {topic:'radius_diameter',sub:'d2r',type:'numeric',q,answer:r,unit:'см',
      svgf:()=>{const[ax,ay]=pt(cx,cy,75,25);const[bx,by]=pt(cx,cy,75,205);return svgCircle(cx,cy,75)+svgLine(ax,ay,bx,by)+svgDot(cx,cy)+svgLabel(cx-10,cy-8,'d='+d)},
      hints:['Кері қатынасты қолдан.','r = d/2','r = '+d+' / 2','r = '+r+' см']};
  } else {
    const wrongD = d + pick([-2,2,4,-4]);
    const shown = pick([d, wrongD]);
    const isTrue = shown===d;
    return {topic:'radius_diameter',sub:'tf',type:'tf',q:`Шеңбердің радиусы ${r} см, ал диаметрі ${shown} см. Бұл дұрыс па?`,answer:isTrue,
      svgf:()=>svgCircle(cx,cy,75)+svgDot(cx,cy)+svgLabel(cx-14,cy-8,'r='+r),
      hints:['Формуланы еске түсір.','d = 2r','2 × '+r+' = '+d,'Дұрыс мән: '+d+' см']};
  }
}
const PRODUCT_SET=[24,36,48,60,72,84,96,108,120,144,150,180];
function divisorPairs(n){const p=[];for(let d=2;d<=Math.min(20,Math.floor(n/2));d++){if(n%d===0 && n/d<=25) p.push([d,n/d]);}return p;}
function findProductQuad(){
  for(let tries=0;tries<20;tries++){
    const P=pick(PRODUCT_SET); const pairs=divisorPairs(P);
    if(pairs.length>=2){
      const shuffled=pairs.slice().sort(()=>Math.random()-0.5);
      let [p1,p2]=shuffled;
      if(Math.random()<0.5) p1=[p1[1],p1[0]]; if(Math.random()<0.5) p2=[p2[1],p2[0]];
      return [p1[0],p1[1],p2[0],p2[1]]; // AE,EC,BE,DE  (AE*EC = BE*DE)
    }
  }
  return [4,9,6,6];
}
function genChord(){
  const [half,distv,r]=pick(TRIPLES);
  const chord=half*2;
  const mode=pick(['findR','findChord','findDist','intersect']);
  const svgBase=(showM)=>{const[ax,ay]=pt(cx,cy,78,120);const[bx,by]=pt(cx,cy,78,60);const mx=(ax+bx)/2,my=(ay+by)/2;
    return svgCircle(cx,cy,78)+svgLine(ax,ay,bx,by)+svgDot(ax,ay)+svgDot(bx,by)+svgDot(cx,cy)+(showM?svgLine(cx,cy,mx,my)+svgDot(mx,my,'var(--brand2)'):'')+svgLabel(cx-12,cy-6,'O');};
  if(mode==='intersect'){
    const [AE,EC,BE,DE]=findProductQuad();
    const vals={AE,EC,BE,DE}; const known=['AE','EC','BE','DE']; const hide=pick(known);
    const ans=vals[hide];
    const [ax,ay]=pt(cx,cy,78,150),[cx2,cy2]=pt(cx,cy,78,330),[bx,by]=pt(cx,cy,78,60),[dx,dy]=pt(cx,cy,78,240);
    const shownParts=known.filter(k=>k!==hide).map(k=>k+' = '+vals[k]).join(', ');
    return {topic:'chord',sub:'intersect',type:'numeric',
      q:`Шеңбердің ішінде AC және BD хордалары E нүктесінде қиылысады. ${shownParts} болса, ${hide} кесіндісін тап.`,answer:ans,unit:'',
      svgf:()=>svgCircle(cx,cy,78)+svgLine(ax,ay,cx2,cy2)+svgLine(bx,by,dx,dy)+svgDot(ax,ay)+svgDot(bx,by)+svgDot(cx2,cy2)+svgDot(dx,dy)+svgDot(cx,cy,'var(--brand2)')+svgLabel(cx+4,cy-10,'E')+svgLabel(ax-14,ay,'A')+svgLabel(bx+4,by-8,'B')+svgLabel(cx2+4,cy2+4,'C')+svgLabel(dx-14,dy+4,'D'),
      hints:['Екі хорда бір шеңбердің ішінде қиылысса, кесінділердің көбейтіндісі қатынасын қолдан.','AE·EC = BE·DE','Белгілі үш кесіндіні қойып, теңдеуді шеш.',hide+' = '+ans]};
  }
  if(mode==='findR'){
    return {topic:'chord',sub:'findR',type:'numeric',q:`Хорданың ұзындығы ${chord} см, ал центрден оған дейінгі қашықтық ${distv} см. Радиусты тап.`,answer:r,unit:'см',
      svgf:()=>svgBase(true),
      hints:['Центрден хордаға түсірілген перпендикулярды жүргіз.','Тік бұрышты үшбұрыштың гипотенузасы — радиус, катеттері — жарты хорда ('+half+') және қашықтық ('+distv+'): r² = (жарты хорда)² + қашықтық²','r² = '+half+'² + '+distv+'²','r = '+r+' см']};
  } else if(mode==='findChord'){
    return {topic:'chord',sub:'findChord',type:'numeric',q:`Шеңбердің радиусы ${r} см, центрден хордаға дейінгі қашықтық ${distv} см. Хорданың ұзындығын тап.`,answer:chord,unit:'см',
      svgf:()=>svgBase(true),
      hints:['Центрден хордаға перпендикуляр түсір: ол хорданы қақ бөледі. Шыққан тік бұрышты үшбұрышта гипотенуза — радиус ('+r+'), катеттер — қашықтық ('+distv+') және жарты хорда.','(жарты хорда)² = r² − қашықтық² = '+r+'² − '+distv+'²','жарты хорда = '+half,'хорда = 2 × '+half+' = '+chord+' см']};
  } else {
    return {topic:'chord',sub:'findDist',type:'numeric',q:`Радиус ${r} см, хорда ${chord} см. Центрден хордаға дейінгі қашықтықты тап.`,answer:distv,unit:'см',
      svgf:()=>svgBase(true),
      hints:['Хорданы центрден перпендикулярмен қақ бөл.','қашықтық² = r² − (жарты хорда)²','қашықтық² = '+r+'² − '+half+'²','қашықтық = '+distv+' см']};
  }
}
function genCentralAngle(){
  const ang=rnd(2,32)*5;
  const mode=pick(['arc2angle','angle2arc','major']);
  const svgf=(spread)=>{const[ax,ay]=pt(cx,cy,78,90-spread/2);const[bx,by]=pt(cx,cy,78,90+spread/2);
    return svgCircle(cx,cy,78)+svgLine(cx,cy,ax,ay)+svgLine(cx,cy,bx,by)+svgDot(cx,cy)+svgLabel(cx+8,cy-24,ang+'°');};
  if(mode==='arc2angle'){
    return {topic:'central_angle',sub:'arc2angle',type:'numeric',q:`Центрлік бұрыш ${ang}°. Оған сәйкес доғаның градустық өлшемін тап.`,answer:ang,unit:'°',svgf:()=>svgf(ang),
      hints:['Центрлік бұрыш пен доғаның арасындағы қатынасты еске түсір.','Минор доғаның өлшемі центрлік бұрышқа тең.','⌣AB = ∠AOB','⌣AB = '+ang+'°']};
  } else if(mode==='angle2arc'){
    return {topic:'central_angle',sub:'angle2arc',type:'numeric',q:`Доғаның өлшемі ${ang}°. Оған сәйкес центрлік бұрышты тап.`,answer:ang,unit:'°',svgf:()=>svgf(ang),
      hints:['Байланыс екі жаққа да жұмыс істейді.','∠O = ⌣AB','Сан бірдей қалады','∠O = '+ang+'°']};
  } else {
    const major=360-ang;
    return {topic:'central_angle',sub:'major',type:'numeric',q:`Центрлік бұрыш ${ang}°. Осы бұрышқа сәйкес үлкен (майор) доғаның өлшемін тап.`,answer:major,unit:'°',svgf:()=>svgf(ang),
      hints:['Толық шеңбер 360° құрайды.','Майор доға = 360° − минор доға','360 − '+ang,'= '+major+'°']};
  }
}
function genInscribedAngle(){
  const arc=rnd(2,32)*10;
  const insc=arc/2;
  const mode=pick(['arc2insc','insc2arc','diameter']);
  const svgf=(spread)=>{const[ax,ay]=pt(cx,cy,78,90-spread/2);const[bx,by]=pt(cx,cy,78,90+spread/2);const[vx,vy]=pt(cx,cy,78,260);
    return svgCircle(cx,cy,78)+svgLine(vx,vy,ax,ay)+svgLine(vx,vy,bx,by)+svgDot(vx,vy,'var(--brand2)')+svgLabel(vx-8,vy+18,'A');};
  if(mode==='diameter'){
    return {topic:'inscribed_angle',sub:'diameter',type:'numeric',q:`AB — шеңбердің диаметрі, C — шеңбердегі нүкте. ∠ACB бұрышын тап.`,answer:90,unit:'°',
      svgf:()=>{const[ax,ay]=pt(cx,cy,78,20);const[bx,by]=pt(cx,cy,78,200);const[vx,vy]=pt(cx,cy,78,290);return svgCircle(cx,cy,78)+svgLine(ax,ay,bx,by)+svgLine(vx,vy,ax,ay)+svgLine(vx,vy,bx,by)+svgDot(vx,vy,'var(--brand2)')+svgDot(cx,cy);},
      hints:['Диаметрге сүйенген іштей сызылған бұрышты еске түсір.','Ол әрдайым тұрақты шама.','Бұрыш = 90°','∠ACB = 90°']};
  } else if(mode==='arc2insc'){
    return {topic:'inscribed_angle',sub:'arc2insc',type:'numeric',q:`Доғаның өлшемі ${arc}°. Осы доғаға сүйенген іштей сызылған бұрышты тап.`,answer:insc,unit:'°',svgf:()=>svgf(arc>150?150:arc),
      hints:['Іштей сызылған бұрыш пен доғаның арасындағы қатынасты еске түсір.','Іштей сызылған бұрыш = доғаның жартысы.','∠A = ⌣ / 2 = '+arc+'/2','= '+insc+'°']};
  } else {
    return {topic:'inscribed_angle',sub:'insc2arc',type:'numeric',q:`Іштей сызылған бұрыш ${insc}°. Оған сүйенетін доғаның өлшемін тап.`,answer:arc,unit:'°',svgf:()=>svgf(arc>150?150:arc),
      hints:['Кері бағытта қолдан.','Доға = 2 × іштей сызылған бұрыш','2 × '+insc,'= '+arc+'°']};
  }
}
function genTangent(){
  const [t,r,d]=pick(TRIPLES);
  const mode=pick(['findT','findD','findR']);
  const svgf=()=>{const[tx,ty]=pt(cx,cy,70,0);const px=tx+70,py=ty;
    return svgCircle(cx,cy,70)+svgLine(cx,cy,tx,ty)+svgLine(tx,ty,px,py)+svgLine(cx,cy,px,py)+svgDot(tx,ty,'var(--brand2)')+svgDot(px,py)+svgDot(cx,cy)+svgLabel(px+4,py+14,'P')+svgLabel(tx-4,ty-10,'T');};
  if(mode==='findT'){
    return {topic:'tangent',sub:'findT',type:'numeric',q:`Шеңбердің радиусы ${r} см. Сыртқы нүкте P центрден ${d} см қашықтықта. Жанама кесіндісінің ұзындығын (PT) тап.`,answer:t,unit:'см',svgf,
      hints:['Радиус жанамаға перпендикуляр екенін еске түсір.','OT ⊥ PT, сондықтан △OTP тік бұрышты, гипотенуза — PO: PO² = OT² + PT², яғни PT² = PO² − r²','PT² = '+d+'² − '+r+'²','PT = '+t+' см']};
  } else if(mode==='findD'){
    return {topic:'tangent',sub:'findD',type:'numeric',q:`Радиус ${r} см, жанама кесіндісі ${t} см. Сыртқы нүктеден центрге дейінгі қашықтықты (PO) тап.`,answer:d,unit:'см',svgf,
      hints:['Тікбұрышты үшбұрышты елестет: катеттер r және PT.','PO² = r² + PT²','PO² = '+r+'² + '+t+'²','PO = '+d+' см']};
  } else {
    return {topic:'tangent',sub:'findR',type:'numeric',q:`Жанама кесіндісі ${t} см, PO = ${d} см. Шеңбердің радиусын тап.`,answer:r,unit:'см',svgf,
      hints:['∠OTP = 90° екенін пайдалан.','r² = PO² − PT²','r² = '+d+'² − '+t+'²','r = '+r+' см']};
  }
}
function genArc(){
  const combos=[[30,6,1],[45,8,2],[60,9,3],[90,4,2],[90,6,3],[120,3,2],[180,5,5],[60,12,4],[45,16,4]];
  const [ang,r,k]=pick(combos);
  const mode=pick(['findLen','findAngle']);
  const svgf=()=>{const[ax,ay]=pt(cx,cy,75,90-ang/2);const[bx,by]=pt(cx,cy,75,90+ang/2);
    return svgCircle(cx,cy,75)+svgLine(cx,cy,ax,ay)+svgLine(cx,cy,bx,by)+svgDot(cx,cy)+svgLabel(cx+8,cy-22,ang+'°, r='+r);};
  if(mode==='findLen'){
    return {topic:'arc',sub:'findLen',type:'numeric',q:`Радиусы ${r} см шеңберде центрлік бұрышы ${ang}° доғаның ұзындығын тап (жауапты kπ түрінде, к санын жаз).`,answer:k,unit:'π см',svgf,
      hints:['Доға ұзындығы формуласын еске түсір.','L = (бұрыш/360) × 2πr','L = ('+ang+'/360) × 2π×'+r,'L = '+k+'π см → жауап: '+k]};
  } else {
    return {topic:'arc',sub:'findAngle',type:'numeric',q:`Радиусы ${r} см шеңберде доғаның ұзындығы ${k}π см. Центрлік бұрышты градуспен тап.`,answer:ang,unit:'°',svgf,
      hints:['Формуланы кері бағытта қолдан.','L = (бұрыш/360) × 2πr','бұрыш = L×360/(2πr)','бұрыш = '+ang+'°']};
  }
}
const TANSEC_SETS=[[6,4],[8,4],[6,2],[10,5],[12,8],[9,3],[10,4],[8,2],[12,6]];
function genSecant(){
  const mode=pick(['tanSec','twoSec','tanAngle']);
  if(mode==='tanSec'){
    const [AD,AB]=pick(TANSEC_SETS); const AC=AD*AD/AB; const BC=AC-AB;
    const sub=pick(['findAD','findAC','findBC']);
    const svgf=()=>{const[dx0,dy0]=pt(cx,cy,70,90);const ax=cx+30,ay=210;const cxp=cx-40,cyp=30;
      return svgCircle(cx,cy,70)+svgLine(ax,ay,dx0,dy0)+svgLine(ax,ay,cxp,cyp)+svgDot(dx0,dy0,'var(--brand2)')+svgDot(ax,ay)+svgLabel(ax+4,ay+14,'A')+svgLabel(dx0+6,dy0-6,'D')+svgLabel(cxp-14,cyp,'C');};
    if(sub==='findAD') return {topic:'secant',sub:'tanSec_AD',type:'numeric',q:`AD — шеңберге жүргізілген жанама, AC — қиюшы (B және C нүктелерінде қияды). AB = ${AB}, AC = ${AC}. AD кесіндісін тап.`,answer:AD,unit:'',svgf,
      hints:['Жанама мен қиюшы арасындағы қатынасты қолдан.','AD² = AB · AC','AD² = '+AB+' · '+AC,'AD = '+AD]};
    if(sub==='findAC') return {topic:'secant',sub:'tanSec_AC',type:'numeric',q:`AD — шеңберге жүргізілген жанама (AD = ${AD}), AC — қиюшы, AB = ${AB}. AC кесіндісін тап.`,answer:AC,unit:'',svgf,
      hints:['AD² = AB · AC қатынасын пайдалан.','AC = AD²/AB','AC = '+AD+'²/'+AB,'AC = '+AC]};
    return {topic:'secant',sub:'tanSec_BC',type:'numeric',q:`AD — шеңберге жүргізілген жанама (AD = ${AD}), AC — қиюшы, AB = ${AB}. BC кесіндісін тап.`,answer:BC,unit:'',svgf,
      hints:['Алдымен AC-ны тап, содан соң BC = AC − AB.','AC = AD²/AB = '+AC,'BC = AC − AB','BC = '+AC+' − '+AB+' = '+BC]};
  } else if(mode==='twoSec'){
    const [NB,NA,NC,ND]=findProductQuad();
    const vals={NB,NA,NC,ND}; const known=['NB','NA','NC','ND']; const hide=pick(known); const ans=vals[hide];
    const shownParts=known.filter(k=>k!==hide).map(k=>k+' = '+vals[k]).join(', ');
    const svgf=()=>{const ax=cx+20,ay=220;const[b1x,b1y]=pt(cx,cy,72,70);const[a1x,a1y]=pt(cx,cy,72,110);const[c1x,c1y]=pt(cx,cy,72,20);const[d1x,d1y]=pt(cx,cy,72,160);
      return svgCircle(cx,cy,72)+svgLine(ax,ay,c1x,c1y)+svgLine(ax,ay,a1x,a1y)+svgDot(b1x,b1y)+svgDot(a1x,a1y)+svgDot(c1x,c1y)+svgDot(d1x,d1y)+svgDot(ax,ay)+svgLabel(ax-6,ay+16,'N');};
    return {topic:'secant',sub:'twoSec',type:'numeric',q:`Сыртқы N нүктесінен екі қиюшы жүргізілген: бірі B, A нүктелерінен, екіншісі C, D нүктелерінен өтеді. ${shownParts} болса, ${hide} тап.`,answer:ans,unit:'',svgf,
      hints:['Бір сыртқы нүктеден жүргізілген екі қиюшы үшін көбейтінділер тең.','NB·NA = NC·ND','Белгілі үш шаманы қойып, теңдеуді шеш.',hide+' = '+ans]};
  } else {
    const sub=pick(['acb2aob','aob2acb','isosceles']);
    const svgf=()=>{const ax=cx+20,ay=225;const[t1x,t1y]=pt(cx,cy,68,150);const[t2x,t2y]=pt(cx,cy,68,30);
      return svgCircle(cx,cy,68)+svgLine(ax,ay,t1x,t1y)+svgLine(ax,ay,t2x,t2y)+svgLine(cx,cy,t1x,t1y)+svgLine(cx,cy,t2x,t2y)+svgDot(t1x,t1y,'var(--brand2)')+svgDot(t2x,t2y,'var(--brand2)')+svgDot(cx,cy)+svgDot(ax,ay)+svgLabel(ax-6,ay+16,'C')+svgLabel(cx-14,cy-10,'O');};
    if(sub==='acb2aob'){ const acb=rnd(20,70); const aob=180-acb;
      return {topic:'secant',sub:'acb2aob',type:'numeric',q:`C нүктесінен шеңберге A мен B нүктелерінде екі жанама жүргізілген. ∠ACB = ${acb}°. ∠AOB бұрышын тап.`,answer:aob,unit:'°',svgf,
        hints:['OACB төртбұрышында OA⊥CA, OB⊥CB.','Төртбұрыштың бұрыштар қосындысы 360°, сондықтан ∠ACB + ∠AOB = 180°','∠AOB = 180 − '+acb,'∠AOB = '+aob+'°']};
    } else if(sub==='aob2acb'){ const aob=rnd(90,160); const acb=180-aob;
      return {topic:'secant',sub:'aob2acb',type:'numeric',q:`C нүктесінен шеңберге A мен B нүктелерінде екі жанама жүргізілген. ∠AOB = ${aob}°. ∠ACB бұрышын тап.`,answer:acb,unit:'°',svgf,
        hints:['∠ACB + ∠AOB = 180° қатынасын қолдан.','∠ACB = 180 − ∠AOB','∠ACB = 180 − '+aob,'∠ACB = '+acb+'°']};
    } else { const cab=rnd(30,80); const acb=180-2*cab;
      return {topic:'secant',sub:'isosceles',type:'numeric',q:`C нүктесінен жүргізілген CA және CB — жанама кесінділер (CA = CB). ∠CAB = ${cab}°. ∠ACB бұрышын тап.`,answer:acb,unit:'°',svgf,
        hints:['CA = CB болғандықтан, ABC үшбұрышы теңбүйірлі.','∠CAB = ∠CBA','∠ACB = 180 − 2×∠CAB','∠ACB = 180 − '+2*cab+' = '+acb+'°']};
    }
  }
}
const GEN={radius_diameter:genRadiusDiameter,chord:genChord,central_angle:genCentralAngle,inscribed_angle:genInscribedAngle,tangent:genTangent,arc:genArc,secant:genSecant};

let currentProblem=null, hintLevel=0, answered=false, qCount=0, sessionTopic=null;

function renderTopicPicker(){
  const grid=document.getElementById('topicPicker'); if(!grid) return; grid.innerHTML='';
  stats=ensureTopics(loadStats());
  TOPICS.forEach(t=>{
    const st=stats.topics[t]||{correct:0,total:0};
    const pct = st.total? Math.round(100*st.correct/st.total):null;
    const div=document.createElement('div'); div.className='pcard'; div.style.cursor='pointer';
    div.innerHTML=`<h3>${TOPIC_LABEL[t]}</h3><p style="font-size:13.5px;color:var(--ink-soft);margin-bottom:8px">${pct===null?'Әлі жаттықпадың':'Нәтиже: '+pct+'%, '+st.total+' тапсырма'}</p><div class="barTrack" style="height:8px"><div class="barFill" style="width:${pct||0}%"></div></div>`;
    div.onclick=()=>startTopicSession(t);
    grid.appendChild(div);
  });
}
function startTopicSession(t){ sessionMode=null; sessionTopic=t; enterSession(); }
function startMixedSession(){ sessionMode=null; sessionTopic=null; enterSession(); }
function enterSession(){
  document.getElementById('trainerHome').style.display='none';
  document.getElementById('trainerSession').style.display='block';
  qCount=0; currentProblem=null;
  loadProblem();
}
function backToTopics(){
  document.getElementById('trainerSession').style.display='none';
  document.getElementById('trainerHome').style.display='block';
  currentProblem=null;
  renderTopicPicker();
}
function loadProblem(){
  const topic=pickTopic();
  currentProblem=genWithLevel(topic);
  hintLevel=0; answered=false; qCount++; tfSelected=null; mcSel=null;
  document.getElementById('trainerCounter').textContent=(sessionTopic?TOPIC_LABEL[sessionTopic]+' — ':'')+'Тапсырма '+qCount;
  document.getElementById('qText').textContent=currentProblem.q;
  {const w=document.getElementById('qSvgWrap');w.innerHTML=`<div class="bdFig"><div class="bdOrig"><svg viewBox="0 0 240 240">${currentProblem.svgf()}</svg></div></div>`;try{window.woiFig&&woiFig(w.firstElementChild,null,{tab:'orig'})}catch(e){}}
  document.getElementById('hintText').style.display='none';
  document.getElementById('hintText').textContent='';
  document.getElementById('hintToggle').style.display='block';
  document.getElementById('feedback').className='feedback';
  document.getElementById('feedback').textContent='';
  document.getElementById('checkBtn').style.display='inline-block';
  document.getElementById('nextBtn').style.display='none';
  const area=document.getElementById('qAnswerArea');
  if(currentProblem.type==='numeric'){
    area.innerHTML=`<input type="number" step="any" class="numInput" id="numAns" placeholder="Жауап"> <span style="color:var(--ink-soft)">${currentProblem.unit||''}</span>`;
  } else if(currentProblem.type==='tf'){
    area.innerHTML=`<div class="choicesCol" style="flex-direction:row"><button class="choiceBtn" data-v="true" onclick="selectTF(this,true)">Иә, дұрыс</button><button class="choiceBtn" data-v="false" onclick="selectTF(this,false)">Жоқ, қате</button></div>`;
  } else if(currentProblem.type==='mc'){
    area.innerHTML='<div class="choicesCol">'+currentProblem.opts.map((o,i)=>`<button class="choiceBtn" onclick="selectMC(this,${i})">${o}</button>`).join('')+'</div>';
  }
}
let mcSel=null;function selectMC(b,i){mcSel=i;document.querySelectorAll('#qAnswerArea .choiceBtn').forEach(x=>x.style.borderColor='var(--line)');b.style.borderColor='var(--brand)';}
let tfSelected=null;
function selectTF(btn,v){ tfSelected=v; document.querySelectorAll('#qAnswerArea .choiceBtn').forEach(b=>b.style.borderColor='var(--line)'); btn.style.borderColor='var(--brand)'; }

function showHint(){
  if(!currentProblem) return;
  if(hintLevel>=currentProblem.hints.length) return;
  const box=document.getElementById('hintText'); box.style.display='block';
  box.textContent=(hintLevel+1)+'-кеңес: '+currentProblem.hints[hintLevel];
  hintLevel++;
  if(hintLevel>=currentProblem.hints.length) document.getElementById('hintToggle').style.display='none';
}

function checkAnswer(){
  if(!currentProblem || answered) return;
  let correct=false, userVal=null;
  if(currentProblem.type==='numeric'){
    const el=document.getElementById('numAns'); userVal=parseFloat(String(el.value).replace(/\s/g,'').replace(',','.').replace(/[−–]/g,'-'));
    if(isNaN(userVal)) return;
    correct = Math.abs(userVal-currentProblem.answer)<0.01;
  } else if(currentProblem.type==='tf'){
    if(tfSelected===null) return;
    correct = tfSelected===currentProblem.answer;
  } else if(currentProblem.type==='mc'){
    if(mcSel===null) return;
    correct = mcSel===currentProblem.answer;
  }
  answered=true;
  const fb=document.getElementById('feedback');
  const st=stats.topics[currentProblem.topic];
  st.total++; stats.total++;
  {const lvA=typeof level==='number'?level:1;if(lvA>=2){stats.mast=stats.mast||{};const m=stats.mast[currentProblem.topic]=stats.mast[currentProblem.topic]||{c:0,t:0};m.t++;if(correct)m.c++}}
  if(correct){
    st.correct++; stats.correctTotal++; stats.streak++; stats.points+=10;
    fb.className='feedback good';FX.ok();FX.confetti();const wasErr=ErrQ.done(currentProblem); fb.textContent='Дұрыс! '+explain(currentProblem,true);
  } else {
    stats.streak=0;logErr(currentProblem);
    fb.className='feedback bad';FX.bad(); fb.textContent='Бұл жауап дұрыс емес. '+explain(currentProblem,false);
    document.getElementById('hintText').style.display='block';
    document.getElementById('hintText').textContent='Дұрыс шешім: '+currentProblem.hints[currentProblem.hints.length-1];
  }
  stats.history.push({topic:currentProblem.topic,sub:currentProblem.sub,correct,ts:Date.now()});
  if(stats.history.length>60) stats.history.shift();
  try{clsLog({k:'t',ref:currentProblem.topic,t:TOPIC_LABEL[currentProblem.topic]||currentProblem.topic,q:currentProblem.q,lv:typeof level==='number'?level:1,ok:correct})}catch(e){}
  saveStats(stats);Badges.check(correct,currentProblem,typeof wasErr!=='undefined'&&wasErr);
  document.getElementById('streakPill').textContent=''+stats.streak;
  document.getElementById('checkBtn').style.display='none';
  document.getElementById('nextBtn').style.display='inline-block';
}
function explain(p,ok){
  const map={radius_diameter:'Радиус пен диаметрдің қатынасы: d = 2r.',chord:'Центрден хордаға перпендикуляр мен Пифагор теоремасы осы есептің негізі.',
    central_angle:'Центрлік бұрыш қарсы жатқан доғаға әрдайым тең болады.',inscribed_angle:'Іштей сызылған бұрыш — қарсы доғаның жартысы.',
    tangent:'Радиус жанама нүктесінде жанамаға перпендикуляр болады.',arc:'Доға ұзындығы центрлік бұрышқа тура пропорционал.',
    secant:'Қиюшылар мен жанамалардың кесінділер көбейтіндісі бойынша тұрақты қатынасы бар.'};
  return map[p.topic]||'';
}

/* ---------- 3. Архимед/Кавальери: шардың көлемі ---------- */
const wArch={t:'Шардың көлемі: Кавальери принципі',def:'Жарты шар (сол жақта) және цилиндрден конус алынған дене (сол сызбадағы сары аймақ) бір биіктікте. y жүгірткісі табаннан y қашықтықта қиюшы жазықтықты жылжытады. Оң жақта екі қима: дөңгелек және сақина — олардың аудандары әрқашан тең.',mount(box,live){
 const sc=flat(box,'Кавальери принципі');let y=.5;sc.slider('Қима биіктігі y (R бөлігімен)',0,1,.01,y,v=>{y=v;draw()});
 function draw(){const R=88,O=[110,226],X=x=>O[0]+x*R,Y=v=>O[1]-v*R,rs=Math.sqrt(Math.max(0,1-y*y));let o='';
  o+=`<path d="M${X(-1)} ${Y(0)}A${R} ${R} 0 0 1 ${X(1)} ${Y(0)}Z" fill="var(--c-r)" fill-opacity=".14" stroke="var(--c-r)" stroke-width="2"/>`;
  o+=sP([[X(-1),Y(0)],[X(1),Y(0)],[X(1),Y(1)],[X(-1),Y(1)]],'fill="none" stroke="var(--c-ap)" stroke-width="2"');
  o+=sP([[X(-1),Y(1)],[X(0),Y(0)],[X(1),Y(1)]],'fill="var(--panel)" fill-opacity=".0" stroke="var(--c-ap)" stroke-width="1.6" stroke-dasharray="5 4"');
  o+=sP([[X(-1),Y(0)],[X(0),Y(0)],[X(-1),Y(1)]],'fill="var(--c-ap)" fill-opacity=".12" stroke="none"')+sP([[X(1),Y(0)],[X(0),Y(0)],[X(1),Y(1)]],'fill="var(--c-ap)" fill-opacity=".12" stroke="none"');
  o+=sL([X(-1.15),Y(y)],[X(1.15),Y(y)],'var(--ink-soft)',1.2,'4 4');
  o+=sL([X(-rs),Y(y)],[X(rs),Y(y)],'var(--c-r)',4);o+=sL([X(-1),Y(y)],[X(-y),Y(y)],'var(--c-ap)',4)+sL([X(y),Y(y)],[X(1),Y(y)],'var(--c-ap)',4);
  o+=sD(O)+sT(O,'O','var(--ink)',0,14)+sT([X(1.12),Y(y)],'y','var(--ink-soft)',8,0);
  const k=46,c1=[288,72],c2=[288,200];o+=sC(c1,rs*k,'fill="var(--c-r)" fill-opacity=".35" stroke="var(--c-r)" stroke-width="2"');
  o+=`<path d="M${c2[0]-k} ${c2[1]}a${k} ${k} 0 1 0 ${2*k} 0a${k} ${k} 0 1 0 ${-2*k} 0M${c2[0]-y*k} ${c2[1]}a${y*k} ${y*k} 0 1 1 ${2*y*k} 0a${y*k} ${y*k} 0 1 1 ${-2*y*k} 0" fill="var(--c-ap)" fill-opacity=".35" fill-rule="evenodd" stroke="var(--c-ap)" stroke-width="2"/>`;
  o+=`<text x="${c1[0]}" y="${c1[1]-58}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--c-r)">шар қимасы</text><text x="${c2[0]}" y="${c2[1]-58}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--c-ap)">цилиндр − конус</text>`;
  sc.svg.innerHTML=o;
  live.innerHTML=`R = 1 деп алайық, y = <b>${F(y)}</b>. Жарты шардың қимасы — радиусы √(R² − y²) дөңгелек: S₁ = π(R² − y²) = <b>${Fp(1-y*y)}</b>.<br>Цилиндрдің қимасы — радиусы R дөңгелек, ал төбесі O нүктесінде, табаны жоғарғы табан болатын конустың қимасы — радиусы y дөңгелек. Олардың айырмасы — сақина: S₂ = πR² − πy² = <b>${Fp(1-y*y)}</b> = S₁.<br>Кавальери принципі бойынша көлемдер тең: V<sub>жарты шар</sub> = πR³ − ⅓πR³ = ⅔πR³, яғни <b>V<sub>шар</sub> = 4πR³/3</b>. Сондай-ақ цилиндр : шар : конус = 3 : 2 : 1 (Архимед).`}
 draw()}};

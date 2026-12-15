
/* ===== 3D: айналу денелері, денелер комбинациясы, диагональ, көлбеу ===== */
(()=>{try{
const{V3,sl,F}=window.S3,TAU=2*Math.PI,K=n=>[...Array(n).keys()];
const ring=(n,r,y)=>K(n).map(i=>[r*Math.cos(TAU*i/n),y,r*Math.sin(TAU*i/n)]);
const cyl=(r,h,N=28)=>{const v=[...ring(N,r,-h/2),...ring(N,r,h/2)],f=[K(N).reverse(),K(N).map(i=>N+i)],e=[];for(let i=0;i<N;i++){const j=(i+1)%N;f.push([i,j,N+j,N+i]);e.push([i,j],[N+i,N+j]);if(i%7===0)e.push([i,N+i])}return{v,f,e,nd:1,l:[[[0,-h/2,0],[0,h/2,0],'#2a9d8f',1],[[0,h/2,0],[r,h/2,0],'#e0457b']]}};
const cone=(r,h,N=28)=>{const v=[...ring(N,r,-h/2),[0,h/2,0]],f=[K(N).reverse()],e=[];for(let i=0;i<N;i++){const j=(i+1)%N;f.push([i,j,N]);e.push([i,j]);if(i%4===0)e.push([i,N])}return{v,f,e,nd:1,l:[[[0,-h/2,0],[0,h/2,0],'#2a9d8f',1],[[0,-h/2,0],[r,-h/2,0],'#e0457b'],[[r,-h/2,0],[0,h/2,0],'#e9a23b']]}};
const sph=(R,NL=10,NO=22)=>{const v=[[0,R,0]];for(let i=1;i<NL;i++){const t=Math.PI*i/NL;v.push(...ring(NO,R*Math.sin(t),R*Math.cos(t)))}v.push([0,-R,0]);const f=[],e=[],id=(i,j)=>1+(i-1)*NO+(j%NO),L=v.length-1;
 for(let j=0;j<NO;j++){f.push([0,id(1,j),id(1,j+1)]);e.push([0,id(1,j)]);f.push([L,id(NL-1,j+1),id(NL-1,j)]);e.push([L,id(NL-1,j)])}
 for(let i=1;i<NL;i++)for(let j=0;j<NO;j++){e.push([id(i,j),id(i,j+1)]);if(i<NL-1){f.push([id(i,j),id(i+1,j),id(i+1,j+1),id(i,j+1)]);e.push([id(i,j),id(i+1,j)])}}
 return{v,f,e,nd:1}};
const spinBtn=(box,v3,items,fn)=>WD.btns(box,items.concat([['sp','⟳ Айналдыру']]),k=>{if(k==='sp')v3.spin();else fn(k)});
const rot3={t:'3D айналу денелері',def:'Денені сүйреп айналдыр. Цилиндр, конус немесе шарды таңдап, r мен h өзгерт. Қызыл — радиус, жасыл үзік сызық — ось.',mount(box,live){
 let m='cyl';const r=sl(box,'r',1,6,3,u),h=sl(box,'h',1,8,4,u),v3=V3(box,()=>{const R=+r.value,H=+h.value;return m==='cyl'?cyl(R,H):m==='con'?cone(R,H):sph(R)});
 spinBtn(box,v3,[['cyl','Цилиндр'],['con','Конус'],['sph','Шар']],k=>{m=k;u()});
 function u(){v3.draw();const R=+r.value,H=+h.value;live.innerHTML=m==='cyl'?`V = πr²h = <b>${R*R*H}π</b>, S = 2πr(r + h) = <b>${2*R*(R+H)}π</b>. Осьтік қима — ${2*R}×${H} тіктөртбұрыш.`:m==='con'?(()=>{const l=Math.hypot(R,H);return`l = √(r² + h²) = <b>${F(l)}</b> (сары — жасаушы), V = ⅓πr²h = <b>${F(R*R*H/3)}π</b>, S = πr(r + l) = <b>${F(R*(R+l))}π</b>.`})():`V = 4πr³/3 = <b>${F(4*R**3/3)}π</b>, S = 4πr² = <b>${4*R*R}π</b> (h қажет емес).`}u()}};
const ball3={t:'3D: кубқа шар сызу',def:'Кубты шармен бірге айналдыр. Іштей шар жақтарға, ортаңғы шар қырларға тиеді, сырттай шар төбелерден өтеді.',mount(box,live){
 let m='i';const a=sl(box,'a',2,10,4,u,2),cv=[],ce=[];for(let i=0;i<8;i++){cv.push([i&1?1:-1,i>>2&1?1:-1,i>>1&1?1:-1]);for(let k=0;k<3;k++)if(!(i>>k&1))ce.push([i,i|1<<k])}
 const v3=V3(box,()=>{const R={i:1,m:Math.SQRT2,o:Math.sqrt(3)}[m],S=sph(R,10,20),n=S.v.length;return{v:S.v.concat(cv),f:S.f,e:S.e.concat(ce.map(x=>[x[0]+n,x[1]+n])),nd:1}});
 spinBtn(box,v3,[['i','Іштей'],['m','Қырларға жанайтын'],['o','Сырттай']],k=>{m=k;u()});
 function u(){v3.draw();const A=+a.value,R={i:A/2,m:A*Math.SQRT1_2,o:A*Math.sqrt(3)/2}[m];live.innerHTML=`${m==='i'?'R = a/2':m==='m'?'R = a√2/2':'R = a√3/2'} = <b>${F(R)}</b> (a = ${A}), V<sub>шар</sub> = 4πR³/3 ≈ <b>${F(4*Math.PI*R**3/3)}</b>.`}u()}};
const diag3={t:'3D параллелепипед диагоналі',def:'Денені айналдыр. Қызыл — дене диагоналі, үзік сызық — табан диагоналі. a, b, c өлшемдерін өзгерт.',mount(box,live){
 const a=sl(box,'a',1,6,2,u),b=sl(box,'b',1,6,3,u),c=sl(box,'c',1,6,6,u),F6=[[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6],[0,1,3,2],[4,5,7,6]];
 const v3=V3(box,()=>{const A=+a.value,B=+b.value,C=+c.value,v=K(8).map(i=>[(i&1?1:-1)*A/2,(i>>2&1?1:-1)*C/2,(i>>1&1?1:-1)*B/2]);return{v,f:F6,l:[[v[0],v[7],'#e0457b'],[v[0],v[3],'var(--ink)',1]]}});
 WD.btns(box,[['sp','⟳ Айналдыру']],()=>v3.spin());
 function u(){v3.draw();const A=+a.value,B=+b.value,C=+c.value,d=Math.sqrt(A*A+B*B+C*C);live.innerHTML=`Табан диагоналі = √(${A*A} + ${B*B}) = ${F(Math.hypot(A,B))}. d = √(${A*A} + ${B*B} + ${C*C}) = <b>${F(d)}</b>. Табанмен бұрышы φ ≈ <b>${F(Math.asin(C/d)*180/Math.PI)}°</b>.`}u()}};
const perp3={t:'3D перпендикуляр және көлбеу',def:'Сахнаны айналдыр. P нүктесінен жазықтыққа PH перпендикуляры (көк) және PQ көлбеуі (қызыл) түсірілген. h пен p-ны өзгерт.',mount(box,live){
 const h=sl(box,'h',1,8,4,u),p=sl(box,'p',1,8,3,u),v3=V3(box,()=>{const H=+h.value,Pp=+p.value,v=[[-5,0,-5],[5,0,-5],[5,0,5],[-5,0,5],[0,H,0],[0,0,0],[Pp,0,0]];return{v,f:[[0,1,2,3]],l:[[v[4],v[5],'var(--brand)'],[v[5],v[6],'#2a9d8f'],[v[4],v[6],'#e0457b']]}});
 WD.btns(box,[['sp','⟳ Айналдыру']],()=>v3.spin());
 function u(){v3.draw();const H=+h.value,Pp=+p.value;live.innerHTML=`PH = ${H}, HQ = ${Pp}, көлбеу PQ = √(${H*H} + ${Pp*Pp}) = <b>${F(Math.hypot(H,Pp))}</b>. PH ⟂ жазықтық, сондықтан PQ-дың проекциясы HQ; φ ≈ <b>${F(Math.atan2(H,Pp)*180/Math.PI)}°</b>.`}u()}};
const pre=(id,w)=>{const q=TOPIC_PAGES.find(x=>x.id===id);if(q)q.widgets=[w].concat(q.widgets||[])};
pre(22,perp3);pre(23,diag3);pre(25,rot3);pre(28,ball3);
}catch(e){console.error('s3d2',e)}})();

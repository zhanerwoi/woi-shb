
/* ===== 3D көпжақтар: айналдырылатын интерактивтер ===== */
(()=>{try{
const E=WD.el,F=v=>(Math.round(v*100)/100).toString().replace('.',','),ph=(1+Math.sqrt(5))/2,sg=[-1,1];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sb=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const rot=(p,a,b)=>{let[x,y,z]=p,c=Math.cos(b),s=Math.sin(b);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(a);s=Math.sin(a);[y,z]=[y*c-z*s,y*s+z*c];return[x,y,z]};
const ordPts=(pts,n)=>{const c=pts.reduce((t,p)=>[t[0]+p[0],t[1]+p[1],t[2]+p[2]],[0,0,0]).map(t=>t/pts.length),u=sb(pts[0],c),w=cr(n,u);return pts.map(p=>[p,Math.atan2(dot(sb(p,c),w),dot(sb(p,c),u))]).sort((x,y)=>x[1]-y[1]).map(x=>x[0])};
const hull=(v,nm)=>nm.map(n=>{const d=v.map(p=>dot(p,n)),m=Math.max(...d),idx=d.map((x,i)=>Math.abs(x-m)<1e-6?i:-1).filter(i=>i>=0),o=ordPts(idx.map(i=>v[i].concat(i)),n);return o.map(p=>p[3])});
const icoV=()=>{const v=[];for(const a of sg)for(const b of sg)v.push([0,a,b*ph],[a,b*ph,0],[b*ph,0,a]);return v};
const dodV=()=>{const v=[];for(const x of sg)for(const y of sg)for(const z of sg)v.push([x,y,z]);for(const a of sg)for(const b of sg)v.push([0,a*ph,b/ph],[a*ph,b/ph,0],[b/ph,0,a*ph]);return v};
const octN=[];for(const x of sg)for(const y of sg)for(const z of sg)octN.push([x,y,z]);
const AX=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const pr=(n,up)=>{const v=[];for(const y of[-1,1])for(let i=0;i<n;i++)v.push([Math.cos(2*Math.PI*i/n),y,Math.sin(2*Math.PI*i/n)]);const f=[[...Array(n).keys()].reverse(),[...Array(n).keys()].map(i=>n+i)];for(let i=0;i<n;i++)f.push([i,(i+1)%n,n+(i+1)%n,n+i]);return{v,f}};
const py=n=>{const v=[];for(let i=0;i<n;i++)v.push([Math.cos(2*Math.PI*i/n),-.8,Math.sin(2*Math.PI*i/n)]);v.push([0,1.2,0]);const f=[[...Array(n).keys()].reverse()];for(let i=0;i<n;i++)f.push([i,(i+1)%n,n]);return{v,f}};
const SH={tet:()=>{const v=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];return{v,f:hull(v,v.map(p=>p.map(t=>-t)))}},
 cube:()=>{const v=octN;return{v,f:hull(v,AX)}},oct:()=>({v:AX,f:hull(AX,octN)}),ico:()=>{const v=icoV();return{v,f:hull(v,dodV())}},dod:()=>{const v=dodV();return{v,f:hull(v,icoV())}}};
const NM={tet:['Тетраэдр','үшбұрыш','3 қыр'],cube:['Куб (гексаэдр)','квадрат','3 қыр'],oct:['Октаэдр','үшбұрыш','4 қыр'],dod:['Додекаэдр','бесбұрыш','3 қыр'],ico:['Икосаэдр','үшбұрыш','5 қыр']};
const V3=(box,getM)=>{const s=WD.svg(box,300,240);s.style.cursor='grab';let a=-.5,b=.6,on=0,tv=0;
 const draw=()=>{const M=getM(),mx=Math.max(...M.v.map(p=>Math.hypot(...p))),k=88/mx,P=M.v.map(p=>rot(p,a,b).map(t=>t*k)),X=p=>`${(150+p[0]).toFixed(1)},${(120-p[1]).toFixed(1)}`,L=[.3,.5,.8];
  const fs=M.f.map(f=>{const q=f.map(i=>P[i]),z=q.reduce((t,p)=>t+p[2],0)/q.length,n=cr(sb(q[1],q[0]),sb(q[2],q[0])),l=Math.hypot(...n)||1;return{q,z,sh:Math.abs(dot(n,L))/l}}).sort((x,y)=>x.z-y.z);
  let h=fs.map(f=>`<polygon points="${f.q.map(X).join(' ')}" fill="var(--brand)" fill-opacity="${(.15+.45*f.sh).toFixed(2)}" stroke="none"/>`).join(''),seen={};
  (M.e||[].concat(...M.f.map(f=>f.map((i,j)=>[i,f[(j+1)%f.length]])))).forEach(([i,m])=>{const key=Math.min(i,m)+'-'+Math.max(i,m);if(seen[key])return;seen[key]=1;h+=`<line x1="${(150+P[i][0]).toFixed(1)}" y1="${(120-P[i][1]).toFixed(1)}" x2="${(150+P[m][0]).toFixed(1)}" y2="${(120-P[m][1]).toFixed(1)}" stroke="var(--ink)" stroke-width="1.8" stroke-linecap="round"/>`});
  (M.l||[]).forEach(l=>{const u=rot(l[0],a,b).map(t=>t*k),w=rot(l[1],a,b).map(t=>t*k);h+=`<line x1="${(150+u[0]).toFixed(1)}" y1="${(120-u[1]).toFixed(1)}" x2="${(150+w[0]).toFixed(1)}" y2="${(120-w[1]).toFixed(1)}" stroke="${l[2]}" stroke-width="3.5" stroke-linecap="round"${l[3]?' stroke-dasharray="5 4"':''}/>`});
  if(!M.nd)P.forEach(p=>h+=`<circle cx="${150+p[0]}" cy="${120-p[1]}" r="2.6" fill="var(--brand2)"/>`);
  if(M.x){const q=M.x.map(p=>rot(p,a,b).map(t=>t*k));h+=`<polygon points="${q.map(X).join(' ')}" fill="#e0457b" fill-opacity=".55" stroke="#e0457b" stroke-width="2.5" stroke-linejoin="round"/>`}
  s.innerHTML=h;return Object.keys(seen).length};
 let dn=0,px,py_;s.addEventListener('pointerdown',e=>{dn=1;px=e.clientX;py_=e.clientY;s.setPointerCapture(e.pointerId);s.style.cursor='grabbing'});
 s.addEventListener('pointermove',e=>{if(!dn)return;b+=(e.clientX-px)*.012;a+=(e.clientY-py_)*.012;px=e.clientX;py_=e.clientY;draw();if(on&&on.cb)on.cb()});
 s.addEventListener('pointerup',()=>{dn=0;s.style.cursor='grab'});
 return{draw,spin(cb){if(tv){tv();tv=0;return}tv=WD.loop(()=>{b+=.012;draw();return true})}}};
const poly3={t:'3D көпжақтар: айналдыр және санап көр',def:'Денені тышқанмен (саусақпен) сүйреп айналдыр. Көпжақты таңда, Т (төбе), Қ (қыр), Ж (жақ) санын тексер: Т − Қ + Ж = 2.',mount(box,live){
 let m='cube';const n=sl(box,'n',3,8,5,upd);box.insertBefore(n.parentNode,box.firstChild);
 const get=()=>SH[m]?SH[m]():m==='pr'?pr(+n.value):py(+n.value),v3=V3(box,get);
 WD.btns(box,[['tet','Тетраэдр'],['cube','Куб'],['oct','Октаэдр'],['dod','Додекаэдр'],['ico','Икосаэдр'],['pr','Призма'],['py','Пирамида'],['sp','⟳ Айналдыру']],k=>{if(k==='sp'){v3.spin();return}m=k;upd()});
 function upd(){n.parentNode.style.display=(m==='pr'||m==='py')?'':'none';const M=get(),Ed=v3.draw(),T=M.v.length,Q=Ed,J=M.f.length,r=SH[m]?NM[m]:null;
  live.innerHTML=`<b>${r?r[0]:m==='pr'?n.value+'-бұрышты призма':n.value+'-бұрышты пирамида'}</b>: Т = ${T}, Қ = ${Q}, Ж = ${J} → ${T} − ${Q} + ${J} = <b>${T-Q+J}</b>.`+(r?`<br>Жақтары — дұрыс ${r[1]}, әр төбеден ${r[2]} шығады. Бес дұрыс көпжақтың бірі.`:m==='pr'?`<br>Екі табан (${n.value}-бұрыш) және ${n.value} бүйір жақ — параллелограмм. V = S·h.`:`<br>Табан (${n.value}-бұрыш) және ${n.value} бүйір үшбұрыш жақ. V = ⅓·S·h.`)}
 upd()}};
const sl=(box,nm,min,max,v,f,st)=>{const w=document.createElement('label');w.style.cssText='display:flex;gap:8px;align-items:center;margin:4px 0';w.innerHTML=`<b style="min-width:22px">${nm}</b><input type="range" min="${min}" max="${max}" step="${st||1}" value="${v}" style="flex:1"><span>${v}</span>`;box.appendChild(w);const r=w.querySelector('input');r.oninput=()=>{w.lastChild.textContent=r.value;f()};return r};
const cut3={t:'3D куб қимасы',def:'Кубты айналдыр және s жүгірткісімен қиюшы жазықтықты (x + y + z = s) жылжыт. Қызыл фигура — қима.',mount(box,live){
 const q=sl(box,'s×10',2,28,15,upd),n=[1,1,1];
 const get=()=>{const sv=q.value/10,U=[],C=SH.cube();for(let i=0;i<8;i++)for(let k=0;k<3;k++)if(!(i>>k&1)){const v=[i&1,i>>1&1,i>>2&1],t=sv-(v[0]+v[1]+v[2]);if(t>=-1e-9&&t<=1+1e-9){v[k]=t;if(!U.some(o=>Math.hypot(o[0]-v[0],o[1]-v[1],o[2]-v[2])<1e-6))U.push(v)}}
  C.x=U.length>2?ordPts(U.map(p=>p.map(t=>2*t-1)),n):null;C.n=U.length;return C};
 const v3=V3(box,get);WD.btns(box,[['sp','⟳ Айналдыру']],()=>v3.spin());
 function upd(){const M=get();v3.draw();let A=0;if(M.x)M.x.forEach((p,i)=>{const o=M.x[(i+1)%M.x.length],c=cr(p,o);A+=dot(c,[1,1,1])/Math.sqrt(3)});A=Math.abs(A)/2/4;
  live.innerHTML=`s = ${F(q.value/10)}: қима — <b>${['','','','үшбұрыш','төртбұрыш','бесбұрыш','алтыбұрыш'][M.n]||'—'}</b>, ауданы ≈ <b>${F(A)}·a²</b>. s = 1,5 болғанда дұрыс алтыбұрыш.`}
 upd()}};
const pre=(id,w)=>{const p=TOPIC_PAGES.find(x=>x.id===id);if(p)p.widgets=[w].concat(p.widgets||[])};
window.S3={V3,sl,F};pre(24,poly3);pre(27,cut3);
}catch(e){console.error('s3d',e)}})();

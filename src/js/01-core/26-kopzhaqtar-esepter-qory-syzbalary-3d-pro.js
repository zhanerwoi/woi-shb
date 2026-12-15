/* ===== Көпжақтар: есептер қоры (сызбалары 3D проекцияда) ===== */
{
const ad=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sb=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],ml=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cx=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],SUBS='₀₁₂₃₄₅₆₇₈₉',nm=s=>String(s).replace(/\d/g,d=>SUBS[d]);
const rt=p=>{let[x,y,z]=p,c=Math.cos(.62),s=Math.sin(.62);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(.38);s=Math.sin(.38);[y,z]=[y*c-z*s,y*s+z*c];return[x,y,z]};
/* V — төбелер, F — жақтар, o.s — қосымша кесінділер [a,b,түс,жазу,көрінеді?], o.hide — белгісі жасырын нүктелер, o.ra — тік бұрыш [төбе,u,v] */
const FG=(V,F,o={})=>{const names=Object.keys(V),R={};names.forEach(n=>R[n]=rt(V[n]));const xs=names.map(n=>R[n][0]),ys=names.map(n=>R[n][1]);
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),k=Math.min(230/((x1-x0)||1),180/((y1-y0)||1)),ox=150-(x0+x1)/2*k,oy=125+(y0+y1)/2*k;
 const P={};names.forEach(n=>P[n]=[ox+R[n][0]*k,oy-R[n][1]*k]);
 const used=new Set();F.forEach(f=>f.forEach(n=>used.add(n)));const c=ml([...used].map(n=>V[n]).reduce(ad),1/used.size);
 const vis=F.map(f=>{const p=f.map(n=>V[n]);let nr=cx(sb(p[1],p[0]),sb(p[2],p[0]));const fc=ml(p.reduce(ad),1/p.length);if(dt(nr,sb(fc,c))<0)nr=ml(nr,-1);return rt(nr)[2]>1e-9});
 const E={};F.forEach((f,i)=>f.forEach((a,j)=>{const b=f[(j+1)%f.length],key=a<b?a+'|'+b:b+'|'+a;(E[key]=E[key]||{a,b,v:false}).v=E[key].v||vis[i]}));
 const L=(a,b,st)=>`<line x1="${P[a][0].toFixed(1)}" y1="${P[a][1].toFixed(1)}" x2="${P[b][0].toFixed(1)}" y2="${P[b][1].toFixed(1)}" ${st}/>`;
 let h=F.map((f,i)=>vis[i]?`<polygon points="${f.map(n=>P[n].map(t=>t.toFixed(1)).join(',')).join(' ')}" fill="var(--brand)" fill-opacity=".08"/>`:'').join('');
 const es=Object.values(E);h+=es.filter(e=>!e.v).map(e=>L(e.a,e.b,'stroke="var(--ink-soft)" stroke-width="1.5" stroke-dasharray="5 4"')).join('')+es.filter(e=>e.v).map(e=>L(e.a,e.b,'stroke="var(--ink)" stroke-width="2"')).join('');
 (o.s||[]).forEach(([a,b,col,tx,v])=>{h+=L(a,b,`stroke="${col||'var(--brand)'}" stroke-width="2.4"${v?'':' stroke-dasharray="6 4"'}`);if(tx){const mx=(P[a][0]+P[b][0])/2,my=(P[a][1]+P[b][1])/2;h+=`<text x="${(mx+6).toFixed(1)}" y="${(my-5).toFixed(1)}" font-size="13" font-weight="700" fill="${col||'var(--brand)'}">${tx}</text>`}});
 (o.ra||[]).forEach(([q,u,w])=>{const Q=P[q],e1=sb(P[u].concat(0),Q.concat(0)),e2=sb(P[w].concat(0),Q.concat(0)),l1=Math.hypot(e1[0],e1[1])||1,l2=Math.hypot(e2[0],e2[1])||1,a1=[e1[0]/l1*9,e1[1]/l1*9],a2=[e2[0]/l2*9,e2[1]/l2*9];h+=`<path d="M${(Q[0]+a1[0]).toFixed(1)} ${(Q[1]+a1[1]).toFixed(1)}L${(Q[0]+a1[0]+a2[0]).toFixed(1)} ${(Q[1]+a1[1]+a2[1]).toFixed(1)}L${(Q[0]+a2[0]).toFixed(1)} ${(Q[1]+a2[1]).toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`});
 const cc=[150,125],hid=new Set(o.hide||[]);names.filter(n=>!hid.has(n)).forEach(n=>{const p=P[n];let dx=p[0]-cc[0],dy=p[1]-cc[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;h+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.8" fill="var(--ink)"/><text x="${(p[0]+dx*13-5).toFixed(1)}" y="${(p[1]+dy*13+5).toFixed(1)}" font-size="14" font-weight="700" fill="var(--ink)">${nm(n)}</text>`});
 (o.n||[]).forEach(([x,y,t])=>h+=`<text x="${x}" y="${y}" font-size="13" font-weight="700" fill="var(--brand)">${t}</text>`);
 return`<svg viewBox="0 0 300 250" role="img" aria-label="Есеп сызбасы" style="width:100%;max-width:420px;height:auto">${h}</svg>`};
/* дайын пішіндер */
const BOX=(a,b,c)=>{const x=a/2,y=c/2,z=b/2;return{V:{A:[-x,-y,z],B:[x,-y,z],C:[x,-y,-z],D:[-x,-y,-z],A1:[-x,y,z],B1:[x,y,z],C1:[x,y,-z],D1:[-x,y,-z]},F:[['A','B','C','D'],['A1','B1','C1','D1'],['A','B','B1','A1'],['B','C','C1','B1'],['C','D','D1','C1'],['D','A','A1','D1']]}};
const PR=(n,h,nms)=>{const V={},F=[[],[]];nms=nms||'ABCDEF'.slice(0,n).split('');for(let i=0;i<n;i++){const t=2*Math.PI*i/n+Math.PI/2+Math.PI/n;V[nms[i]]=[1.6*Math.cos(t),0,1.6*Math.sin(t)];V[nms[i]+'1']=[1.6*Math.cos(t),h,1.6*Math.sin(t)];F[0].push(nms[i]);F[1].push(nms[i]+'1')}for(let i=0;i<n;i++){const a=nms[i],b=nms[(i+1)%n];F.push([a,b,b+'1',a+'1'])}return{V,F}};
const TRP=(A,B,C,h,sh)=>{sh=sh||[0,0,0];const V={A,B,C,A1:ad(ad(A,sh),[0,h,0]),B1:ad(ad(B,sh),[0,h,0]),C1:ad(ad(C,sh),[0,h,0])};return{V,F:[['A','B','C'],['A1','B1','C1'],['A','B','B1','A1'],['B','C','C1','B1'],['C','A','A1','C1']]}};
const PY=(base,apex)=>{const V=Object.assign({},base,{S:apex}),ks=Object.keys(base),F=[ks];ks.forEach((k,i)=>F.push([k,ks[(i+1)%ks.length],'S']));return{V,F}};
const SQ=s=>({A:[-s,0,s],B:[s,0,s],C:[s,0,-s],D:[-s,0,-s]});
const RT=(r,ph)=>{const o={};'ABCDEF'.slice(0,ph.length).split('').forEach((k,i)=>o[k]=[r*Math.cos(ph[i]),0,r*Math.sin(ph[i])]);return o};
const TET=()=>{const a=2,Rb=a/Math.sqrt(3);return{V:{A:[-1,0,Rb/2],B:[1,0,Rb/2],C:[0,0,-Rb],D:[0,a*Math.sqrt(2/3),0]},F:[['A','B','C'],['A','B','D'],['B','C','D'],['C','A','D']]}};
const FR4=(a,b,h)=>{const x=a/2,y=b/2;return{V:{A:[-x,0,x],B:[x,0,x],C:[x,0,-x],D:[-x,0,-x],A1:[-y,h,y],B1:[y,h,y],C1:[y,h,-y],D1:[-y,h,-y]},F:[['A','B','C','D'],['A1','B1','C1','D1'],['A','B','B1','A1'],['B','C','C1','B1'],['C','D','D1','C1'],['D','A','A1','D1']]}};
const fg=(sh,o)=>FG(sh.V,sh.F,o),W=(sh,add)=>{Object.assign(sh.V,add);return sh};
const Q=(t,lv,o)=>T.push(Object.assign({t,lv,type:'num',fb:[]},o));
const R3=Math.sqrt(3),R2=Math.sqrt(2);

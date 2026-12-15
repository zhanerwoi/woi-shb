/* ---------- дайындау ---------- */
const prep=f=>{const V=f.V;
 if(f.kind==='poly'){const nms=new Set();f.F.forEach(q=>q.forEach(n=>nms.add(n)));f.names=[...nms];f.ctr=mul([...nms].map(n=>V[n]).reduce(add),1/nms.size);
  f.fc=f.F.map(q=>{const p=q.map(n=>V[n]);let n=cr(sub(p[1],p[0]),sub(p[2],p[0]));const c=mul(p.reduce(add),1/p.length);if(dot(n,sub(c,f.ctr))<0)n=mul(n,-1);return nrm(n)});
  const E={};f.F.forEach((q,i)=>q.forEach((a,j)=>{const b=q[(j+1)%q.length],k=a<b?a+'|'+b:b+'|'+a;(E[k]=E[k]||{a,b,fs:[]}).fs.push(i)}));f.E=Object.values(E);}
 else if(f.kind==='rev'){f.ctr=[0,(f.y0+f.y1)/2,0];f.names=f.lab}
 else{f.ctr=[0,0,0];f.names=f.lab}
 const dist=(c,skip)=>Math.max(...Object.keys(V).filter(n=>!(skip&&n==='S')).map(n=>len(sub(V[n],c))))*1.02;
 f.R0=f.kind==='sph'?f.R*1.12:dist(f.ctr,f.hasExt);
 if(f.hasExt){f.ctrE=mid(f.ctr,V.S);f.R0E=dist(f.ctrE,0)}
 return f};
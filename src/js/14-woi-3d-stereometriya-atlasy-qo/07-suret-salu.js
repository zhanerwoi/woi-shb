/* ---------- сурет салу ---------- */
const pts2=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
const runs=(P,fl)=>{const out=[];let cur=null;for(let i=0;i<fl.length;i++){if(!cur||cur.f!==fl[i]){if(cur)out.push(cur);cur={f:fl[i],d:`M${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)}`}}cur.d+=`L${P[i+1][0].toFixed(1)} ${P[i+1][1].toFixed(1)}`}if(cur)out.push(cur);return out};
function render(st){const f=st.cur,T=st.T,a=st.a,b=st.b,ext=T.ext&&f.ctrE,ctr=ext?f.ctrE:f.ctr,R0=ext?f.R0E:f.R0,k=100/R0*st.zoom;
 const pj=p=>{const q=rot(sub(p,ctr),a,b);return[180+q[0]*k,150-q[1]*k,q[2]]},P={};for(const n in f.V)P[n]=pj(f.V[n]);
 const lbl=[],q={},sg=[];let o='';
 const Ur=rot([1,0,0],a,b),Wr=rot([0,0,1],a,b),Ar=rot([0,1,0],a,b),isRev=f.kind==='rev',kk=isRev?(f.rb-f.rt)/(f.y1-f.y0):0;
 const nzf=th=>Math.cos(th)*Ur[2]+Math.sin(th)*Wr[2]+kk*Ar[2];
 const fr=f.kind==='poly'?f.fc.map(n=>rot(n,a,b)[2]):[];
 q.f=(...ns)=>{const i=f.F.findIndex(F=>ns.every(n=>F.includes(n)));return i<0||fr[i]>1e-6};q.nz=nzf;q.cap=t=>t==='b'?-Ar[2]>1e-6:Ar[2]>1e-6;
 const op=(f.kind==='poly'||isRev||f.kind==='sph');
 /* дене */
 if(f.kind==='poly'){const L=nrm([-.3,.5,.8]);
  f.F.forEach((F,i)=>{if(fr[i]<=1e-6)return;const sh=Math.max(0,dot(rot(f.fc[i],a,b),L)),oc=T.col?(T.trans?.16:.34):(T.trans?0:.07+.16*sh);if(oc>0)o+=`<polygon points="${pts2(F.map(n=>P[n]))}" fill="${T.col?PAL[i%PAL.length]:'var(--brand)'}" fill-opacity="${oc.toFixed(2)}"/>`});
  o+=planes(f,T,P);
  const hd=[],vs=[];f.E.forEach(e=>{const vv=e.fs.some(i=>fr[i]>1e-6),l=`<line x1="${P[e.a][0].toFixed(1)}" y1="${P[e.a][1].toFixed(1)}" x2="${P[e.b][0].toFixed(1)}" y2="${P[e.b][1].toFixed(1)}"`;if(vv)vs.push(l+' stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>');else if(T.hid)hd.push(l+' stroke="var(--ink-soft)" stroke-width="1.7" stroke-dasharray="6 5" stroke-linecap="round"/>')});
  o+=hd.join('')+vs.join('')}
 else if(isRev){const N=72,circ=(y,r,cap)=>{const pp=[],fl=[];for(let i=0;i<=N;i++){const th=2*Math.PI*i/N;pp.push(pj([r*Math.cos(th),y,r*Math.sin(th)]))}for(let i=0;i<N;i++)fl.push(nzf(2*Math.PI*(i+.5)/N)>1e-6||cap);return{pp,fl}};
  const cb=circ(f.y0,f.rb,-Ar[2]>1e-6),ct=f.rt>0?circ(f.y1,f.rt,Ar[2]>1e-6):null,apex=f.rt>0?null:pj([0,f.y1,0]);
  const hp=hull(cb.pp.concat(ct?ct.pp:[apex]).map(p=>[p[0],p[1]]));
  o+=`<polygon points="${pts2(hp)}" fill="${T.col?'var(--c-ap)':'var(--brand)'}" fill-opacity="${T.trans?(T.col?.12:0):(T.col?.22:.09)}"/>`;
  if(!T.trans||T.col){if(-Ar[2]>1e-6)o+=`<polygon points="${pts2(cb.pp)}" fill="var(--c-ang)" fill-opacity="${T.col?.3:.1}"/>`;if(ct&&Ar[2]>1e-6)o+=`<polygon points="${pts2(ct.pp)}" fill="var(--c-ang)" fill-opacity="${T.col?.3:.1}"/>`}
  o+=planes(f,T,P);
  [cb,ct].forEach(c=>{if(!c)return;runs(c.pp,c.fl).forEach(r=>{if(r.f)o+=`<path d="${r.d}" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>`;else if(T.hid)o+=`<path d="${r.d}" fill="none" stroke="var(--ink-soft)" stroke-width="1.7" stroke-dasharray="6 5"/>`})});
  const A_=Ur[2],B_=Wr[2],Rr=Math.hypot(A_,B_);if(Rr>1e-4){const cc=-kk*Ar[2]/Rr;if(Math.abs(cc)<1){const ph=Math.atan2(B_,A_),dl=Math.acos(cc);[ph+dl,ph-dl].forEach(th=>{const p1=pj([f.rb*Math.cos(th),f.y0,f.rb*Math.sin(th)]),p2=f.rt>0?pj([f.rt*Math.cos(th),f.y1,f.rt*Math.sin(th)]):apex;o+=`<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>`})}}}
 else{const Rs=f.R*k;o+=`<circle cx="180" cy="150" r="${Rs.toFixed(1)}" fill="var(--brand)" fill-opacity="${T.trans?0:.08}" stroke="var(--ink)" stroke-width="2.4"/>`;
  const gc=(fn,col,w,dash)=>{const N=72,pp=[],fl=[];for(let i=0;i<=N;i++)pp.push(pj(fn(2*Math.PI*i/N)));for(let i=0;i<N;i++)fl.push((pp[i][2]+pp[i+1][2])>0);runs(pp,fl).forEach(r=>{if(r.f)o+=`<path d="${r.d}" fill="none" stroke="${col}" stroke-width="${w}"/>`;else if(T.hid)o+=`<path d="${r.d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash}" opacity=".85"/>`});return pp};
  gc(t=>[f.R*Math.cos(t),0,f.R*Math.sin(t)],'var(--ink)',1.9,'5 4');gc(t=>[f.R*Math.cos(t),f.R*Math.sin(t),0],'var(--ink-soft)',1.4,'4 4');
  if(T.sec){const pp=gc(t=>[f.r1*Math.cos(t),f.d,f.r1*Math.sin(t)],'var(--c-d)',2.6,'5 4');o+=`<polygon points="${pts2(pp)}" fill="var(--c-d)" fill-opacity=".16"/>`}}
 /* қосымша элементтер */
 const on=x=>T[x.g]&&(x.dep||[]).every(g=>T[g]),dirOut=(p,c)=>{const dx=p[0]-c[0],dy=p[1]-c[1],d=Math.hypot(dx,dy);return d<14?[.6,-.8]:[dx/d,dy/d]};
 (f.X||[]).forEach(x=>{
  if(x.t==='s'&&T[x.g]){const A=P[x.a],B=P[x.b],vs=x.v?x.v(q):false,ex=x.g==='ext',w=ex?1.8:3.4;
   if(len(sub(f.V[x.a],f.V[x.b]))<1e-6)return;
   sg.push(`<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${VAR[x.g]}" stroke-width="${w}" stroke-linecap="round"${vs?'':` stroke-dasharray="${ex?'2 5':'8 5'}"`}/>`);
   if(x.l){const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,dx=B[0]-A[0],dy=B[1]-A[1],dl=Math.hypot(dx,dy)||1;let nx=-dy/dl,ny=dx/dl;const o2=dirOut([mx,my],[180,150]);if(nx*o2[0]+ny*o2[1]<-.15||(Math.abs(nx*o2[0]+ny*o2[1])<=.15&&nx<0)){nx=-nx;ny=-ny}lbl.push({x:mx+nx*15,y:my+ny*15,t:nm(x.l),c:VAR[x.g]})}}
  else if(x.t==='pl'&&T[x.g]&&x.g==='sec'){sg.unshift(`<polygon points="${pts2(x.n.map(n=>P[n]))}" fill="var(--c-ang)" fill-opacity=".2" stroke="var(--c-ang)" stroke-width="2.2" stroke-linejoin="round"/>`)}
  else if(x.t==='ra'&&T.ang&&(x.dep||[]).every(g=>T[g])){const O=f.V[x.at],e1=nrm(sub(f.V[x.u],O)),e2=nrm(sub(f.V[x.v],O)),s=.12*f.R0;sg.push(`<path d="M${pts2([pj(add(O,mul(e1,s)))])}L${pts2([pj(add(O,mul(add(e1,e2),s)))])}L${pts2([pj(add(O,mul(e2,s)))])}" fill="none" stroke="var(--c-ang)" stroke-width="2"/>`)}
  else if(x.t==='ang'&&T.ang&&(x.dep||[]).every(g=>T[g])){const O=f.V[x.at],du=sub(f.V[x.u],O),dv=sub(f.V[x.v],O),e1=nrm(du),e2=nrm(dv),th=Math.acos(Math.max(-1,Math.min(1,dot(e1,e2))));if(th<.05||th>3.1)return;const r=Math.min(.3*f.R0,.5*Math.min(len(du),len(dv))),ar=[];
   for(let i=0;i<=16;i++){const t=i/16,dr=mul(add(mul(e1,Math.sin((1-t)*th)),mul(e2,Math.sin(t*th))),1/Math.sin(th));ar.push(pj(add(O,mul(dr,r))))}
   const O2=pj(O);sg.push(`<path d="M${O2[0].toFixed(1)} ${O2[1].toFixed(1)}L${pts2(ar).replace(/ /g,'L')}Z" fill="var(--c-ang)" fill-opacity=".2" stroke="none"/><path d="M${pts2(ar).replace(/ /g,'L')}" fill="none" stroke="var(--c-ang)" stroke-width="2.4"/>`);
   const bm=pj(add(O,mul(nrm(add(e1,e2)),r*1.7)));lbl.push({x:bm[0],y:bm[1],t:nm(x.l),c:'var(--c-ang)'})}});
 o+=sg.join('');
 /* нүктелер мен белгілер */
 const shown=new Set(f.names||[]);for(const n in(f.aux||{}))if(f.aux[n].some(g=>T[g]))shown.add(n);
 const c2=[180,150];shown.forEach(n=>{const p=P[n];o+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.1" fill="var(--ink)"/>`;const d=dirOut(p,c2),off=(f.aux&&f.aux[n])?13:15;lbl.push({x:p[0]+d[0]*off,y:p[1]+d[1]*off,t:nm(n),c:'var(--ink)'})});
 if(T.lab){for(let it=0;it<5;it++)for(let i=0;i<lbl.length;i++)for(let j=i+1;j<lbl.length;j++){const dx=lbl[j].x-lbl[i].x,dy=lbl[j].y-lbl[i].y,d=Math.hypot(dx,dy);if(d<17){const m=(17-d)/2+.5,ux=d?dx/d:1,uy=d?dy/d:-.5;lbl[i].x-=ux*m;lbl[i].y-=uy*m;lbl[j].x+=ux*m;lbl[j].y+=uy*m}}
  lbl.forEach(l=>{l.x=Math.max(12,Math.min(348,l.x));l.y=Math.max(14,Math.min(288,l.y));o+=`<text class="s3t" x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}" text-anchor="middle" dy=".35em" fill="${l.c}">${l.t}</text>`})}
 st.svg.innerHTML=o}
function planes(f,T,P){let s='';(f.X||[]).forEach(x=>{if(x.t==='pl'&&x.g==='r'&&T.r)s+=`<polygon points="${pts2(x.n.map(n=>P[n]))}" fill="var(--c-r)" fill-opacity=".07" stroke="var(--c-r)" stroke-width="1.2" stroke-dasharray="3 4"/>`});return s}
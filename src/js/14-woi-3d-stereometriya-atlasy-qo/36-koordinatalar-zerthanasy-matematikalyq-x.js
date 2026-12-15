/* ---------- координаталар зертханасы: математикалық (x; y; z) → әлемдік [y, z, x] ---------- */
const W3=p=>[p[1],p[2],p[0]];
const COORD=(title,def,params,build,opt={})=>({t:title,def,mount(box,live){
 const st=stage(box,{a:opt.a??.3,b:opt.b??-.55,aria:title});const P={};
 params.forEach(([k,lb,mn,mx,sp,df])=>{P[k]=df;st.slider(lb,mn,mx,sp,df,v=>{P[k]=v;st.draw()},v=>String(v).replace('.',','))});
 if(opt.modes){const md=st.btn(0,opt.modes,k=>{P.mode=k;md.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));st.draw()});P.mode=opt.modes[0][0];md.querySelector('button').classList.add('on');box.insertBefore(md,st.svg)}
 st.btn(0,[['reset','Бастапқы көрініс'],['top','Oxy жазықтығынан'],['in','＋'],['out','−']],k=>{if(k==='reset'){st.a=opt.a??.3;st.b=opt.b??-.55;st.zoom=1}else if(k==='top'){st.a=1.5;st.b=-Math.PI/2}else if(k==='in')st.zoom=Math.min(2.5,st.zoom*1.2);else st.zoom=Math.max(.5,st.zoom/1.2);st.draw()});
 st.draw=()=>{const S=build(P),M=opt.M||5,R0=M*.8,ctr=[0,0,0],pj=p=>st.pj(W3(p),ctr,R0);let o='';
  const L=(p,q,c,w,d)=>{const A=pj(p),B=pj(q);return`<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${c}" stroke-width="${w}"${d?' stroke-dasharray="5 4"':''} stroke-linecap="round"/>`};
  const AR=(p,q,c,w,t)=>{const A=pj(p),B=pj(q),dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy);let s=L(p,q,c,w||3);if(d>4){const ux=dx/d,uy=dy/d,h=Math.min(12,d*.4);s+=`<path d="M${B[0].toFixed(1)} ${B[1].toFixed(1)}L${(B[0]-ux*h-uy*h*.45).toFixed(1)} ${(B[1]-uy*h+ux*h*.45).toFixed(1)}L${(B[0]-ux*h+uy*h*.45).toFixed(1)} ${(B[1]-uy*h-ux*h*.45).toFixed(1)}Z" fill="${c}"/>`}if(t){const m=pj(MID(p,q));s+=`<text class="s3t" x="${(m[0]+9).toFixed(1)}" y="${(m[1]-9).toFixed(1)}" text-anchor="middle" fill="${c}">${t}</text>`}return s};
  (S.planes||[]).forEach(([pts,col])=>o+=`<polygon points="${polyStr(pts.map(pj))}" fill="${col}" fill-opacity=".2" stroke="${col}" stroke-width="1.4"/>`);
  (S.spheres||[]).forEach(([c,R,col])=>{const C=pj(c),k=R*110/R0*st.zoom;o+=`<circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="${k.toFixed(1)}" fill="${col}" fill-opacity=".14" stroke="${col}" stroke-width="2"/>`;const eq=[];for(let i=0;i<=48;i++){const t=2*Math.PI*i/48;eq.push(pj(add(c,[R*Math.cos(t),R*Math.sin(t),0])))}o+=`<polyline points="${polyStr(eq)}" fill="none" stroke="${col}" stroke-width="1.3" stroke-dasharray="4 4"/>`});
  [[[M,0,0],'x'],[[0,M,0],'y'],[[0,0,M],'z']].forEach(([e,t])=>{o+=L(mul(e,-.25),e,'var(--ink-soft)',1.6);const a=pj(e);o+=`<text class="s3t" x="${a[0].toFixed(1)}" y="${(a[1]-8).toFixed(1)}" text-anchor="middle" fill="var(--ink-soft)">${t}</text>`;for(let i=1;i<M;i++){const q=pj(mul(nrm(e),i));o+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="1.6" fill="var(--ink-soft)"/>`}});
  const O=pj([0,0,0]);o+=`<text class="s3t" x="${(O[0]-10).toFixed(1)}" y="${(O[1]+12).toFixed(1)}" fill="var(--ink-soft)">O</text>`;
  (S.lines||[]).forEach(([p,q,c,d,w])=>o+=L(p,q,c,w||1.6,d!==0));
  (S.vecs||[]).forEach(([p,q,c,t])=>o+=AR(p,q,c,3,t));
  (S.pts||[]).forEach(([p,t,c])=>{const q=pj(p);o+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3.6" fill="${c||'var(--ink)'}"/><text class="s3t" x="${(q[0]+12).toFixed(1)}" y="${(q[1]-10).toFixed(1)}" text-anchor="middle" fill="${c||'var(--ink)'}">${t}</text>`});
  st.svg.innerHTML=o;live.innerHTML=S.info||''};
 st.draw()}});
const boxTo=(p,col)=>{const[x,y,z]=p,c=col||'var(--ink-soft)';return[[[x,0,0],[x,y,0],c],[[0,y,0],[x,y,0],c],[[x,y,0],[x,y,z],c],[[0,0,z],[x,0,z],c],[[0,0,z],[0,y,z],c],[[x,0,0],[x,0,z],c],[[0,y,0],[0,y,z],c],[[x,0,z],[x,y,z],c],[[0,y,z],[x,y,z],c]]};
const fv=v=>'('+v.map(t=>F(t)).join('; ')+')',vlen=v=>Math.hypot(v[0],v[1],v[2]);

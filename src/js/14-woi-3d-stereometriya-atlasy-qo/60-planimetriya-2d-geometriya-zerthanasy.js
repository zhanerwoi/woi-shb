/* ===================== ПЛАНИМЕТРИЯ: 2D геометрия зертханасы ===================== */
const V2={a:(p,q)=>[p[0]+q[0],p[1]+q[1]],s:(p,q)=>[p[0]-q[0],p[1]-q[1]],m:(p,k)=>[p[0]*k,p[1]*k],d:(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),mid:(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],
 dot:(p,q)=>p[0]*q[0]+p[1]*q[1],crs:(p,q)=>p[0]*q[1]-p[1]*q[0],n:p=>{const l=Math.hypot(p[0],p[1])||1;return[p[0]/l,p[1]/l]},
 ang:(A,O,B)=>{const u=V2.s(A,O),v=V2.s(B,O);return Math.acos(Math.max(-1,Math.min(1,V2.dot(u,v)/((Math.hypot(...u)*Math.hypot(...v))||1))))*180/Math.PI},
 rot:(p,o,deg)=>{const t=-deg*Math.PI/180,c=Math.cos(t),s=Math.sin(t),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c]},
 foot:(p,a,b)=>{const d=V2.s(b,a),t=V2.dot(V2.s(p,a),d)/(V2.dot(d,d)||1);return V2.a(a,V2.m(d,t))},
 refl:(p,a,b)=>{const f=V2.foot(p,a,b);return V2.s(V2.m(f,2),p)},
 inter:(a,b,c,d)=>{const r=V2.s(b,a),s=V2.s(d,c),den=V2.crs(r,s);if(Math.abs(den)<1e-9)return null;const t=V2.crs(V2.s(c,a),s)/den;return V2.a(a,V2.m(r,t))},
 circ:(a,b,c)=>{const d=2*(a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1]));if(Math.abs(d)<1e-9)return a;const A=a[0]**2+a[1]**2,B=b[0]**2+b[1]**2,C=c[0]**2+c[1]**2;return[(A*(b[1]-c[1])+B*(c[1]-a[1])+C*(a[1]-b[1]))/d,(A*(c[0]-b[0])+B*(a[0]-c[0])+C*(b[0]-a[0]))/d]},
 inc:(a,b,c)=>{const la=V2.d(b,c),lb=V2.d(a,c),lc=V2.d(a,b),s=la+lb+lc;return[(la*a[0]+lb*b[0]+lc*c[0])/s,(la*a[1]+lb*b[1]+lc*c[1])/s]},
 cen:(...p)=>[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length],
 orth:(a,b,c)=>V2.inter(a,V2.foot(a,b,c),b,V2.foot(b,a,c))||a,
 area:pts=>{let s=0;for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];s+=p[0]*q[1]-q[0]*p[1]}return Math.abs(s)/2},
 onC:(c,r)=>(x,y)=>{const v=V2.n([x-c[0],y-c[1]]);return[c[0]+v[0]*r,c[1]+v[1]*r]}};
const U2=20,L2=(p,q)=>V2.d(p,q)/U2,F1=v=>F(Math.round(v*10)/10),FA=v=>F(Math.round(v))+'°';
const G2=(title,def,scenes,opt={})=>({t:title,def,mount(box,live){
 box.classList.add('s3d');const card=box.closest('.tcard');if(card)card.style.gridColumn='1/-1';
 const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 360 280');sv.setAttribute('class','s3v');sv.setAttribute('role','img');sv.setAttribute('aria-label',title);sv.style.touchAction='none';sv.style.cursor='default';
 let cur=0,P={},S={},drag=null;
 if(scenes.length>1){const sel=document.createElement('div');sel.className='lv';sel.innerHTML=scenes.map((s,i)=>`<button class="btn ghost${i?'':' on'}" data-k="${i}">${s.s}</button>`).join('');sel.onclick=e=>{const b=e.target.closest('button');if(!b)return;sel.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));load(+b.dataset.k)};box.appendChild(sel)}
 box.appendChild(sv);const sw=document.createElement('div');box.appendChild(sw);
 const tip=document.createElement('div');tip.className='s3lg';tip.textContent='✋ Түрлі түсті нүктелерді сүйреп жылжыт.';box.appendChild(tip);
 function load(i){cur=i;const sc=scenes[i];P=JSON.parse(JSON.stringify(sc.pts||{}));S={};sw.innerHTML='';(sc.sl||[]).forEach(([k,lb,mn,mx,st,df,fm])=>{S[k]=df;const w=document.createElement('label');w.className='s3sl';w.innerHTML=`<b>${lb}</b><input type="range" min="${mn}" max="${mx}" step="${st}" value="${df}"><span>${fm?fm(df):F(df)}</span>`;const r=w.querySelector('input');r.oninput=()=>{S[k]=+r.value;w.lastChild.textContent=fm?fm(+r.value):F(+r.value);draw()};sw.appendChild(w)});tip.style.display=(sc.fix==='all'||!Object.keys(P).length)?'none':'';draw()}
 const toSvg=e=>{const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const m=sv.getScreenCTM();if(!m)return[0,0];const q=pt.matrixTransform(m.inverse());return[q.x,q.y]};
 sv.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-p]');if(!t)return;drag=t.dataset.p;try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
 sv.addEventListener('pointermove',e=>{if(!drag)return;let[x,y]=toSvg(e);x=Math.max(10,Math.min(350,x));y=Math.max(10,Math.min(270,y));const sc=scenes[cur];if(sc.c){const r=sc.c(drag,x,y,P,S);if(r){x=r[0];y=r[1]}}P[drag]=[x,y];draw()});
 const end=()=>{drag=null};sv.addEventListener('pointerup',end);sv.addEventListener('pointercancel',end);
 function draw(){const sc=scenes[cur],R=sc.build(P,S)||{},Q=Object.assign({},P,R.pts||{}),g=p=>typeof p==='string'?Q[p]:p;let o='';const lbl=[];
  const L=(a,b,c,w,d)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}"${d?' stroke-dasharray="6 5"':''} stroke-linecap="round"/>`;
  const ext=(a,b,k)=>{const d=V2.n(V2.s(b,a));return[V2.s(a,V2.m(d,k)),V2.a(b,V2.m(d,k))]};
  (R.poly||[]).forEach(([pts,c,op,st])=>o+=`<polygon points="${pts.map(g).map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="${c}" fill-opacity="${op??.2}" stroke="${st?c:'none'}" stroke-width="1.6"/>`);
  (R.grid||[]).forEach(([x0,y0,w,h,s])=>{for(let x=x0;x<=x0+w+.1;x+=s)o+=L([x,y0],[x,y0+h],'var(--ink-soft)',.6);for(let y=y0;y<=y0+h+.1;y+=s)o+=L([x0,y],[x0+w,y],'var(--ink-soft)',.6)});
  (R.circ||[]).forEach(([c,r,col,fill,d])=>o+=`<circle cx="${g(c)[0].toFixed(1)}" cy="${g(c)[1].toFixed(1)}" r="${Math.max(0,r).toFixed(1)}" fill="${fill||'none'}" fill-opacity=".15" stroke="${col||'var(--ink)'}" stroke-width="2"${d?' stroke-dasharray="6 5"':''}/>`);
  (R.arcs||[]).forEach(([c,r,a0,a1,col,w])=>{const p=t=>[g(c)[0]+r*Math.cos(t*Math.PI/180),g(c)[1]-r*Math.sin(t*Math.PI/180)],A=p(a0),B=p(a1),sw=((a1-a0)%360+360)%360;o+=`<path d="M${A[0].toFixed(1)} ${A[1].toFixed(1)}A${r} ${r} 0 ${sw>180?1:0} 0 ${B[0].toFixed(1)} ${B[1].toFixed(1)}" fill="none" stroke="${col}" stroke-width="${w||4}"/>`});
  (R.lines||[]).forEach(([a,b,c,lb,d])=>{const[p,q]=ext(g(a),g(b),500);o+=L(p,q,c||'var(--ink)',1.8,d);if(lb){const e=ext(g(a),g(b),30)[1];lbl.push([e[0],e[1]-8,lb,c||'var(--ink)'])}});
  (R.rays||[]).forEach(([a,b,c,lb])=>{const d=V2.n(V2.s(g(b),g(a))),q=V2.a(g(a),V2.m(d,600));o+=L(g(a),q,c||'var(--ink)',2);if(lb){const e=V2.a(g(b),V2.m(d,26));lbl.push([e[0],e[1]-8,lb,c||'var(--ink)'])}});
  (R.seg||[]).forEach(([a,b,c,lb,d,w])=>{o+=L(g(a),g(b),c||'var(--ink)',w||2.4,d);if(lb){const A=g(a),B=g(b),m=V2.mid(A,B),nv=V2.n([B[1]-A[1],A[0]-B[0]]),cc=R.cen?g(R.cen):[180,140],s=V2.dot(nv,V2.s(m,cc))<0?-1:1;lbl.push([m[0]+nv[0]*13*s,m[1]+nv[1]*13*s,lb,c||'var(--ink)'])}});
  (R.tk||[]).forEach(([a,b,n,c])=>{const A=g(a),B=g(b),m=V2.mid(A,B),d=V2.n(V2.s(B,A)),nv=[-d[1],d[0]];for(let i=0;i<n;i++){const o2=V2.a(m,V2.m(d,(i-(n-1)/2)*4));o+=L(V2.a(o2,V2.m(nv,5)),V2.s(o2,V2.m(nv,5)),c||'var(--ink)',1.8)}});
  (R.ang||[]).forEach(([a,O,b,lb,c,r,n])=>{const A=g(a),C=g(O),B=g(b);r=r||22;const t1=Math.atan2(-(A[1]-C[1]),A[0]-C[0]),t2=Math.atan2(-(B[1]-C[1]),B[0]-C[0]);let dt=t2-t1;while(dt<=-Math.PI)dt+=2*Math.PI;while(dt>Math.PI)dt-=2*Math.PI;
   for(let k=0;k<(n||1);k++){const rr=r+k*4,ps=[];for(let i=0;i<=20;i++){const t=t1+dt*i/20;ps.push([C[0]+rr*Math.cos(t),C[1]-rr*Math.sin(t)])}o+=`<path d="M${ps.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}" fill="none" stroke="${c||'var(--c-ang)'}" stroke-width="2.4"/>`}
   if(lb){const tm=t1+dt/2;lbl.push([C[0]+(r+15)*Math.cos(tm),C[1]-(r+15)*Math.sin(tm),lb,c||'var(--c-ang)'])}});
  (R.ra||[]).forEach(([a,O,b])=>{const C=g(O),u=V2.n(V2.s(g(a),C)),v=V2.n(V2.s(g(b),C)),s=10;o+=`<path d="M${(C[0]+u[0]*s).toFixed(1)} ${(C[1]+u[1]*s).toFixed(1)}L${(C[0]+u[0]*s+v[0]*s).toFixed(1)} ${(C[1]+u[1]*s+v[1]*s).toFixed(1)}L${(C[0]+v[0]*s).toFixed(1)} ${(C[1]+v[1]*s).toFixed(1)}" fill="none" stroke="var(--c-ang)" stroke-width="2"/>`});
  (R.vec||[]).forEach(([a,b,c,lb])=>{const A=g(a),B=g(b),d=V2.n(V2.s(B,A)),h=11;o+=L(A,V2.s(B,V2.m(d,4)),c,3);o+=`<path d="M${B[0].toFixed(1)} ${B[1].toFixed(1)}L${(B[0]-d[0]*h-d[1]*h*.45).toFixed(1)} ${(B[1]-d[1]*h+d[0]*h*.45).toFixed(1)}L${(B[0]-d[0]*h+d[1]*h*.45).toFixed(1)} ${(B[1]-d[1]*h-d[0]*h*.45).toFixed(1)}Z" fill="${c}"/>`;if(lb){const m=V2.mid(A,B);lbl.push([m[0]-d[1]*13,m[1]+d[0]*13,lb,c])}});
  const cc=R.cen?g(R.cen):V2.cen(...Object.values(Q).filter(Array.isArray).concat([[180,140]]));
  const hid=new Set(R.hide||[]),fix=new Set(sc.fix==='all'?Object.keys(P):(sc.fix||[]));
  Object.keys(Q).forEach(k=>{if(hid.has(k)||!Array.isArray(Q[k]))return;const p=Q[k],isP=k in P&&!fix.has(k),dv=V2.s(p,cc),dl=Math.hypot(...dv)||1;
   o+=isP?`<circle data-p="${k}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="8" fill="var(--brand2,var(--brand))" stroke="#fff" stroke-width="2" style="cursor:grab"/>`:`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="var(--ink)"/>`;
   if(!(R.nolab||[]).includes(k))lbl.push([p[0]+dv[0]/dl*17,p[1]+dv[1]/dl*17,k.replace(/(\d)/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]),'var(--ink)'])});
  (R.txt||[]).forEach(t=>lbl.push(t));
  lbl.forEach(([x,y,t,c])=>o+=`<text class="s3t" x="${Math.max(10,Math.min(350,x)).toFixed(1)}" y="${Math.max(12,Math.min(272,y)).toFixed(1)}" text-anchor="middle" dy=".35em" fill="${c}">${t}</text>`);
  sv.innerHTML=o;live.innerHTML=R.info||''}
 load(0)}});
const C2={r:'var(--c-r)',d:'var(--c-d)',h:'var(--c-h)',ap:'var(--c-ap)',an:'var(--c-ang)',b:'var(--brand)',k:'var(--ink)',s:'var(--ink-soft)'};
/* бет конструкторы: карталар, дәлелдемелер, виджеттер */
const PP=(id,topic,t,deep,notes,f,ex,w,extra)=>{PT(id,topic,t,deep,notes,f,ex,w);const o=TOPIC_PAGES.find(p=>p.id===id);if(extra)Object.assign(o,extra)};
const OW=(id,re)=>wOf(id,re||/./);

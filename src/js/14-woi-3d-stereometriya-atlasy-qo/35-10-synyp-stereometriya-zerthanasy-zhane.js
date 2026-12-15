/* ===================== 10-СЫНЫП: стереометрия зертханасы және координаталар ===================== */
const nmS=s=>String(s).replace(/(\d)/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
/* денелер: куб, тетраэдр, табанға перпендикуляр қыры бар пирамида, жазықтық */
const BODY={
 cube:a=>{const V={A:[0,0,a],B:[a,0,a],C:[a,0,0],D:[0,0,0],A1:[0,a,a],B1:[a,a,a],C1:[a,a,0],D1:[0,a,0]};return{V,F:[['A','B','C','D'],['A1','B1','C1','D1'],['A','B','B1','A1'],['B','C','C1','B1'],['C','D','D1','C1'],['D','A','A1','D1']]}},
 box:(a)=>{const b=a*.7,c=a*.55,V={A:[0,0,b],B:[a,0,b],C:[a,0,0],D:[0,0,0],A1:[0,c,b],B1:[a,c,b],C1:[a,c,0],D1:[0,c,0]};return{V,F:[['A','B','C','D'],['A1','B1','C1','D1'],['A','B','B1','A1'],['B','C','C1','B1'],['C','D','D1','C1'],['D','A','A1','D1']]}},
 tet:a=>{const r=a/Math.sqrt(3),V={A:[-a/2,0,r/2],B:[a/2,0,r/2],C:[0,0,-r],D:[0,a*Math.sqrt(2/3),0]};return{V,F:[['A','B','C'],['A','B','D'],['B','C','D'],['C','A','D']]}},
 pyr:a=>{const V={A:[0,0,0],B:[a*1.1,0,a*.55],C:[a*.95,0,-a*.55],S:[0,a*.95,0]};return{V,F:[['A','B','C'],['S','A','B'],['S','B','C'],['S','C','A']]}},
 plane:a=>({V:{},F:[],pl:[[-a*.55,0,a*.6],[a*1.1,0,a*.6],[a*1.1,0,-a*.75],[-a*.55,0,-a*.75]]})
};
const LAB=(title,def,body,scen,opt={})=>({t:title,def,mount(box,live){
 const st=stage(box,{a:opt.a??.38,b:opt.b??.62,aria:title});let a=opt.a0||4,cur=0;
 const sel=st.btn(0,scen.map((s,i)=>[String(i),s.s]),k=>{cur=+k;sel.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));st.draw()});box.insertBefore(sel,box.firstChild);sel.querySelector('button').classList.add('on');
 if(!opt.noA)st.slider(opt.al||'Қыры a',2,6,1,a,v=>{a=v;st.draw()});
 const extra={};(opt.sl||[]).forEach(([k,lb,mn,mx,sp,df,fm])=>{extra[k]=df;st.slider(lb,mn,mx,sp,df,v=>{extra[k]=v;st.draw()},fm)});
 st.btn(0,[['front','Алдынан'],['top','Үстінен'],['reset','Бастапқы көрініс']],k=>{if(k==='front'){st.a=0;st.b=0}else if(k==='top'){st.a=1.5;st.b=0}else{st.a=opt.a??.38;st.b=opt.b??.62;st.zoom=1}st.draw()});
 st.draw=()=>{const Bd=BODY[scen[cur].body||body](a),S=scen[cur].build(Object.assign({a},extra),Bd.V)||{},V=Object.assign({},Bd.V,S.pts||{});
  const all=Object.values(V).concat(Bd.pl||[]).concat(...(S.planes||[]).map(p=>p[0])),ctr=mul(all.reduce(add),1/all.length),R0=Math.max(...all.map(p=>len(sub(p,ctr))))*1.12,pj=p=>st.pj(p,ctr,R0);
  const used=new Set();Bd.F.forEach(f=>f.forEach(n=>used.add(n)));const bc=used.size?mul([...used].map(n=>Bd.V[n]).reduce(add),1/used.size):[0,0,0];
  const fn=Bd.F.map(f=>{const p=f.map(n=>Bd.V[n]);let nr=nrm(cr(sub(p[1],p[0]),sub(p[2],p[0])));if(dot(nr,sub(p[0],bc))<0)nr=mul(nr,-1);return{nr,p0:p[0],vis:rot(nr,st.a,st.b)[2]>1e-6}});
  const segVis=(p,q)=>{if(!Bd.F.length)return true;const m=mul(add(p,q),.5),ds=fn.map(f=>dot(f.nr,sub(m,f.p0)));if(ds.every(d=>d<-1e-6))return false;const on=fn.filter((f,i)=>Math.abs(dot(f.nr,sub(p,f.p0)))<1e-6&&Math.abs(dot(f.nr,sub(q,f.p0)))<1e-6);if(on.length)return on.some(f=>f.vis);return true};
  const L=(p,q,c,w,d)=>{const A=pj(p),B=pj(q);return`<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${c}" stroke-width="${w}"${d?' stroke-dasharray="7 5"':''} stroke-linecap="round"/>`};
  let o='';if(Bd.pl)o+=`<polygon points="${polyStr(Bd.pl.map(pj))}" fill="var(--c-r)" fill-opacity=".12" stroke="var(--c-r)" stroke-width="1.4"/>`;
  Bd.F.forEach((f,i)=>{if(fn[i].vis)o+=`<polygon points="${polyStr(f.map(n=>pj(Bd.V[n])))}" fill="var(--brand)" fill-opacity=".06"/>`});
  (S.planes||[]).forEach(([pts,col,lab])=>{o+=`<polygon points="${polyStr(pts.map(pj))}" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="1.6" stroke-linejoin="round"/>`;if(lab){const c=pj(mul(pts.reduce(add),1/pts.length));o+=`<text class="s3t" x="${c[0].toFixed(1)}" y="${c[1].toFixed(1)}" text-anchor="middle" fill="${col}">${lab}</text>`}});
  const E={};Bd.F.forEach((f,i)=>f.forEach((x,j)=>{const y=f[(j+1)%f.length],k=x<y?x+'|'+y:y+'|'+x;(E[k]=E[k]||{a:x,b:y,v:false}).v=E[k].v||fn[i].vis}));
  Object.values(E).forEach(e=>o+=L(Bd.V[e.a],Bd.V[e.b],e.v?'var(--ink)':'var(--ink-soft)',e.v?2.2:1.5,!e.v));
  const lbl=[];(S.segs||[]).forEach(([p,q,c,t,w])=>{const P=V[p]||p,Q=V[q]||q;o+=L(P,Q,c,w||3.2,!segVis(P,Q));if(t){const m=pj(mul(add(P,Q),.5));lbl.push([m[0]+8,m[1]-9,t,c])}});
  (S.ras||[]).forEach(([at,u,v])=>{const O=V[at]||at,e1=nrm(sub(V[u]||u,O)),e2=nrm(sub(V[v]||v,O)),s=.09*R0,p1=pj(add(O,mul(e1,s))),p2=pj(add(O,mul(add(e1,e2),s))),p3=pj(add(O,mul(e2,s)));o+=`<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}L${p3[0].toFixed(1)} ${p3[1].toFixed(1)}" fill="none" stroke="var(--c-ang)" stroke-width="2"/>`});
  (S.angs||[]).forEach(([at,u,v,t])=>{const O=V[at]||at,e1=nrm(sub(V[u]||u,O)),e2=nrm(sub(V[v]||v,O)),th=Math.acos(Math.max(-1,Math.min(1,dot(e1,e2)))),r=.2*R0,ar=[];if(th<.03)return;for(let i=0;i<=16;i++){const t2=i/16,d=mul(add(mul(e1,Math.sin((1-t2)*th)),mul(e2,Math.sin(t2*th))),1/Math.sin(th));ar.push(pj(add(O,mul(d,r))))}o+=`<path d="M${polyStr(ar).replace(/ /g,'L')}" fill="none" stroke="var(--c-ang)" stroke-width="2.6"/>`;const m=pj(add(O,mul(nrm(add(e1,e2)),r*1.55)));lbl.push([m[0],m[1],t,'var(--c-ang)'])});
  const c2=pj(ctr),show=new Set(Object.keys(Bd.V).concat(Object.keys(S.pts||{})));(S.hide||[]).forEach(n=>show.delete(n));
  show.forEach(n=>{const p=pj(V[n]),dx=p[0]-c2[0],dy=p[1]-c2[1],d=Math.hypot(dx,dy)||1;o+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" fill="var(--ink)"/>`;lbl.push([p[0]+dx/d*14,p[1]+dy/d*14,nmS(n),'var(--ink)'])});
  lbl.forEach(([x,y,t,c])=>o+=`<text class="s3t" x="${Math.max(10,Math.min(350,x)).toFixed(1)}" y="${Math.max(12,Math.min(290,y)).toFixed(1)}" text-anchor="middle" dy=".35em" fill="${c}">${t}</text>`);
  st.svg.innerHTML=o;live.innerHTML=S.info||''};
 st.draw()}});
const C_={r:'var(--c-r)',d:'var(--c-d)',h:'var(--c-h)',ap:'var(--c-ap)',an:'var(--c-ang)'};
const MID=(p,q)=>mul(add(p,q),.5),DG=x=>F(x/D2R);

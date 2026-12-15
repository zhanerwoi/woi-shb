/* ===================== 11-СЫНЫП: ұқсастық, іштей/сырттай, комбинациялар, практикалық есептер ===================== */
/* тор-денелер (SC қозғалтқышына) */
const cylM=(sc,c,r,h,col,op,n)=>{n=n||36;const P=(t,y)=>add(c,[r*Math.cos(t),y,r*Math.sin(t)]);for(let i=0;i<n;i++){const t0=2*Math.PI*i/n,t1=t0+2*Math.PI/n,tm=(t0+t1)/2;sc.quad([P(t0,0),P(t1,0),P(t1,h),P(t0,h)],col,op,{n:[Math.cos(tm),0,Math.sin(tm)]})}
 const cap=y=>{const a=[];for(let i=0;i<n;i++)a.push(P(2*Math.PI*i/n,y));return a};sc.quad(cap(0),col,op,{n:[0,-1,0]});sc.quad(cap(h),col,op,{n:[0,1,0]})};
const coneM=(sc,c,r,h,col,op,n,rt)=>{n=n||36;rt=rt||0;const P=(t,y,rr)=>add(c,[rr*Math.cos(t),y,rr*Math.sin(t)]);for(let i=0;i<n;i++){const t0=2*Math.PI*i/n,t1=t0+2*Math.PI/n,tm=(t0+t1)/2,sl=(r-rt)/h;const nn=nrm([Math.cos(tm),sl,Math.sin(tm)]);sc.quad(rt>0?[P(t0,0,r),P(t1,0,r),P(t1,h,rt),P(t0,h,rt)]:[P(t0,0,r),P(t1,0,r),add(c,[0,h,0])],col,op,{n:nn})}
 const cap=(y,rr)=>{const a=[];for(let i=0;i<n;i++)a.push(P(2*Math.PI*i/n,y,rr));return a};sc.quad(cap(0,r),col,op,{n:[0,-1,0]});if(rt>0)sc.quad(cap(h,rt),col,op,{n:[0,1,0]})};
const polyM=(sc,st,V,Fc,col,op,ecol)=>{const c=mul(V.reduce(add),1/V.length),vis=[];Fc.forEach((f,i)=>{const p=f.map(k=>V[k]);let n=nrm(cr(sub(p[1],p[0]),sub(p[2],p[0])));if(dot(n,sub(p[0],c))<0)n=mul(n,-1);vis[i]=rot(n,st.a,st.b)[2]>1e-6;sc.quad(p,col,op,{n,flat:1})});
 const E={};Fc.forEach((f,i)=>f.forEach((a,j)=>{const b=f[(j+1)%f.length],k=a<b?a+'|'+b:b+'|'+a;(E[k]=E[k]||{a,b,v:false}).v=E[k].v||vis[i]}));Object.values(E).forEach(e=>sc.line(V[e.a],V[e.b],ecol||'var(--ink)',e.v?2:1.3,!e.v))};
const rim=(sc,st,c,r,col,w)=>sc.poly(circ3(c,r,[1,0,0],[0,0,1]),col||'var(--ink)',w||1.8,backFn(st,[c[0],c[1]-1e-3,c[2]]));
const regPrism=(n,R,h,y0,ph)=>{const V=[];for(let i=0;i<n;i++){const t=2*Math.PI*i/n+(ph||0);V.push([R*Math.cos(t),y0,R*Math.sin(t)])}for(let i=0;i<n;i++)V.push([V[i][0],y0+h,V[i][2]]);const F=[[...Array(n).keys()],[...Array(n).keys()].map(i=>i+n)];for(let i=0;i<n;i++)F.push([i,(i+1)%n,n+(i+1)%n,n+i]);return{V,F}};
const regPyr=(n,R,h,y0,ph)=>{const V=[];for(let i=0;i<n;i++){const t=2*Math.PI*i/n+(ph||0);V.push([R*Math.cos(t),y0,R*Math.sin(t)])}V.push([0,y0+h,0]);const F=[[...Array(n).keys()]];for(let i=0;i<n;i++)F.push([i,(i+1)%n,n]);return{V,F}};
/* жалпы режимдік 3D виджет */
const MODE3=(t,def,modes,sl,opt={})=>({t,def,mount(box,live){const st=stage(box,{a:opt.a??.32,b:opt.b??.55,aria:t});const P={};let m=modes[0][0];
 const md=st.btn(0,modes.map(x=>[x[0],x[1]]),k=>{m=k;md.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));mkS();st.draw()});box.insertBefore(md,box.firstChild);md.querySelector('button').classList.add('on');
 const sw=document.createElement('div');box.appendChild(sw);
 const mkS=()=>{sw.innerHTML='';const M=modes.find(x=>x[0]===m);(M[2]||[]).forEach(k=>{const s=sl[k];if(P[k]==null)P[k]=s[4];const w=document.createElement('label');w.className='s3sl';w.innerHTML=`<b>${s[0]}</b><input type="range" min="${s[1]}" max="${s[2]}" step="${s[3]}" value="${P[k]}"><span>${(s[5]||F)(P[k])}</span>`;const r=w.querySelector('input');r.oninput=()=>{P[k]=+r.value;w.lastChild.textContent=(s[5]||F)(+r.value);st.draw()};sw.appendChild(w)})};
 views(st);st.draw=()=>{const sc=SC(st),M=modes.find(x=>x[0]===m),out=M[3](sc,P,st)||{};sc.render(out.ctr||[0,0,0],out.R0||3);live.innerHTML=out.info||''};mkS();st.draw()}});
const CI='var(--c-d)',CO='var(--brand)',CA='var(--c-ap)';

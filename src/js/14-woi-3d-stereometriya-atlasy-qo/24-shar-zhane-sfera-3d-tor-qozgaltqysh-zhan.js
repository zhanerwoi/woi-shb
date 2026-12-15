/* ===================== ШАР ЖӘНЕ СФЕРА: 3D тор-қозғалтқыш және интерактивтер ===================== */
/* Барлық бет төртбұрыштарға бөлініп, тереңдігі бойынша сұрыпталады — шар мен жазықтық бірін-бірі дұрыс жабады */
const SC=(st)=>{const Q=[],L=[],P=[],X=[];const LT=nrm([-.35,.55,.75]);
 const api={
  quad(p,fill,op,o={}){Q.push({p,fill,op,o})},
  line(a,b,col,w,dash){L.push({a,b,col,w:w||2.4,dash})},
  poly(pts,col,w,dashFn){for(let i=0;i<pts.length-1;i++)L.push({a:pts[i],b:pts[i+1],col,w:w||2.4,dash:dashFn?dashFn(pts[i],pts[i+1]):0})},
  pt(p,lab,col,off){P.push({p,lab,col,off})},
  svg(s){X.push(s)},
  sphere(R,c,colFn,skip,nLat,nLon){nLat=nLat||16;nLon=nLon||32;const S=(la,lo)=>add(c,[R*Math.cos(la)*Math.cos(lo),R*Math.sin(la),R*Math.cos(la)*Math.sin(lo)]);
   for(let i=0;i<nLat;i++)for(let j=0;j<nLon;j++){const a0=-Math.PI/2+Math.PI*i/nLat,a1=a0+Math.PI/nLat,b0=2*Math.PI*j/nLon,b1=b0+2*Math.PI/nLon,am=(a0+a1)/2,bm=(b0+b1)/2;
    if(skip&&skip(am,bm))continue;const cf=colFn(am,bm);api.quad([S(a0,b0),S(a0,b1),S(a1,b1),S(a1,b0)],cf[0],cf[1],{n:[Math.cos(am)*Math.cos(bm),Math.sin(am),Math.cos(am)*Math.sin(bm)],innerCol:cf[2]})}},
  plane(c,u,w,s,fill,op,n){n=n||10;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=(x,y)=>add(c,add(mul(u,(-1+2*x/n)*s),mul(w,(-1+2*y/n)*s)));api.quad([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],fill,op,{n:cr(u,w),flat:1,grid:(i===0||j===0||i===n-1||j===n-1)})}},
  render(ctr,R0){let o='';const pj=p=>st.pj(p,ctr,R0);
   const qs=Q.map(q=>{const pp=q.p.map(pj),z=pp.reduce((s,p)=>s+p[2],0)/pp.length;let sh=1;if(q.o.n){const nr=rot(q.o.n,st.a,st.b);sh=q.o.flat?.75+.25*Math.abs(dot(nr,LT)):(nr[2]<0?.45:.55+.45*Math.max(0,dot(nr,LT)))}return{pp,z,q,sh}}).sort((a,b)=>a.z-b.z);
   qs.forEach(({pp,q,sh})=>{const fl=(q.o.innerCol&&sh<.5)?q.o.innerCol:q.fill;o+=`<polygon points="${polyStr(pp)}" fill="${fl}" fill-opacity="${(q.op*sh).toFixed(3)}" stroke="${q.fill}" stroke-opacity="${(q.op*.5).toFixed(3)}" stroke-width=".5"/>`});
   L.forEach(l=>{const a=pj(l.a),b=pj(l.b);o+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${l.col}" stroke-width="${l.w}" stroke-linecap="round"${l.dash?' stroke-dasharray="6 5"':''}/>`});
   X.forEach(s=>o+=typeof s==='function'?s(pj):s);
   P.forEach(t=>{const p=pj(t.p),f=t.off||[10,-10];o+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4" fill="${t.col||'var(--ink)'}"/>`+(t.lab?`<text class="s3t" x="${(p[0]+f[0]).toFixed(1)}" y="${(p[1]+f[1]).toFixed(1)}" text-anchor="middle" dy=".35em" fill="${t.col||'var(--ink)'}">${t.lab}</text>`:'')});
   st.svg.innerHTML=o}};return api};
/* көрінетін/көрінбейтін бөліктерге бөлінген шеңбер: center c, радиус r, жазықтығының базисі u,w */
const circ3=(c,r,u,w,n)=>{const a=[];n=n||72;for(let i=0;i<=n;i++){const t=2*Math.PI*i/n;a.push(add(c,add(mul(u,r*Math.cos(t)),mul(w,r*Math.sin(t)))))}return a};
const backFn=(st,O)=>(p,q)=>{const m=mul(add(p,q),.5),v=rot(sub(m,O),st.a,st.b);return v[2]<-1e-6};
const raMark=(st,ctr,R0,At,u,v,s)=>pj=>{const e1=nrm(sub(u,At)),e2=nrm(sub(v,At)),a=pj(add(At,mul(e1,s))),b=pj(add(At,add(mul(e1,s),mul(e2,s)))),c=pj(add(At,mul(e2,s)));return`<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}" fill="none" stroke="var(--c-ang)" stroke-width="2"/>`};
const tog=(st,box,items,state,fn)=>{const d=document.createElement('div');d.className='lv';d.innerHTML=items.map(([k,t])=>`<button class="btn ghost${state[k]?' on':''}" data-k="${k}">${t}</button>`).join('');d.onclick=e=>{const b=e.target.closest('button');if(!b)return;state[b.dataset.k]=!state[b.dataset.k];b.classList.toggle('on',!!state[b.dataset.k]);fn()};box.appendChild(d);return d};
const views=(st,extra)=>st.btn(0,[['front','Алдынан'],['top','Үстінен'],['reset','Бастапқы көрініс'],['in','＋'],['out','−']].concat(extra||[]),k=>{if(k==='front'){st.a=0;st.b=0}else if(k==='top'){st.a=1.5;st.b=0}else if(k==='in')st.zoom=Math.min(2.5,st.zoom*1.2);else if(k==='out')st.zoom=Math.max(.5,st.zoom/1.2);else if(k==='reset'){st.a=.42;st.b=.55;st.zoom=1}st.draw()});
const CS='var(--brand)',CP='var(--c-r)';

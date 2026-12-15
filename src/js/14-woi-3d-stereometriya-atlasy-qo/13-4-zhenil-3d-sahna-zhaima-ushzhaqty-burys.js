/* ---------- 4. Жеңіл 3D сахна (жайма, үшжақты бұрыш, призманы бөлу виджеттері үшін) ---------- */
const stage=(box,opt)=>{box.classList.add('s3d');const card=box.closest('.tcard');if(card)card.style.gridColumn='1/-1';
 const st={a:opt.a??.55,b:opt.b??.6,zoom:1,draw:null};
 const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 360 300');sv.setAttribute('class','s3v');sv.setAttribute('role','img');sv.setAttribute('aria-label',opt.aria||'3D сызба');sv.style.touchAction='none';box.appendChild(sv);st.svg=sv;
 const ptr=new Map();let pd=0;
 sv.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);try{sv.setPointerCapture(e.pointerId)}catch(_){}sv.style.cursor='grabbing';if(ptr.size===2){const q=[...ptr.values()];pd=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])}});
 sv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;const o=ptr.get(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptr.size===1){st.b+=(e.clientX-o[0])*.012;st.a=Math.max(-1.55,Math.min(1.55,st.a+(e.clientY-o[1])*.012))}else{const q=[...ptr.values()],d=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);if(pd>0)st.zoom=Math.max(.5,Math.min(2.5,st.zoom*d/pd));pd=d}st.draw&&st.draw()});
 const up=e=>{ptr.delete(e.pointerId);pd=0;if(!ptr.size)sv.style.cursor='grab'};sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
 sv.addEventListener('wheel',e=>{e.preventDefault();st.zoom=Math.max(.5,Math.min(2.5,st.zoom*(e.deltaY<0?1.1:.9)));st.draw&&st.draw()},{passive:false});
 st.pj=(p,ctr,R0)=>{const q=rot(sub(p,ctr),st.a,st.b),k=110/R0*st.zoom;return[180+q[0]*k,150-q[1]*k,q[2]]};
 st.btn=(row,list,fn)=>{const d=document.createElement('div');d.className='lv';d.innerHTML=list.map(([k,t])=>`<button class="btn ghost" data-k="${k}">${t}</button>`).join('');d.onclick=e=>{const b=e.target.closest('button');if(b)fn(b.dataset.k,b,d)};box.appendChild(d);return d};
 st.slider=(lb,mn,mx,sp,v,fn,fmt)=>{const w=document.createElement('label');w.className='s3sl';w.innerHTML=`<b>${lb}</b><input type="range" min="${mn}" max="${mx}" step="${sp}" value="${v}"><span>${fmt?fmt(v):F(v)}</span>`;const r=w.querySelector('input');r.oninput=()=>{w.lastChild.textContent=fmt?fmt(+r.value):F(+r.value);fn(+r.value)};box.appendChild(w);return r};
 return st};
const rodr=(p,o,u,th)=>{const v=sub(p,o),c=Math.cos(th),s=Math.sin(th);return add(o,add(add(mul(v,c),mul(cr(u,v),s)),mul(u,dot(u,v)*(1-c))))};
const pArea=pts=>{let s=[0,0,0];for(let i=0;i<pts.length;i++)s=add(s,cr(pts[i],pts[(i+1)%pts.length]));return len(s)/2};
const polyStr=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');

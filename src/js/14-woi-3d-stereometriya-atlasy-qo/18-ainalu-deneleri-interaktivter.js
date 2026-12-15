/* ===================== АЙНАЛУ ДЕНЕЛЕРІ: интерактивтер ===================== */
const PI_=Math.PI,Fp=v=>F(v)+'π';
/* 2D сахна */
const flat=(box,aria)=>{box.classList.add('s3d');const card=box.closest('.tcard');if(card)card.style.gridColumn='1/-1';
 const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 360 270');sv.setAttribute('class','s3v');sv.setAttribute('role','img');sv.setAttribute('aria-label',aria);sv.style.cursor='default';box.appendChild(sv);
 const o={svg:sv};o.slider=(lb,mn,mx,sp,v,fn,fmt)=>{const w=document.createElement('label');w.className='s3sl';w.innerHTML=`<b>${lb}</b><input type="range" min="${mn}" max="${mx}" step="${sp}" value="${v}"><span>${fmt?fmt(v):F(v)}</span>`;const r=w.querySelector('input');r.oninput=()=>{w.lastChild.textContent=fmt?fmt(+r.value):F(+r.value);fn(+r.value)};box.appendChild(w);return r};
 o.btn=(list,fn)=>{const d=document.createElement('div');d.className='lv';d.innerHTML=list.map(([k,t])=>`<button class="btn ghost" data-k="${k}">${t}</button>`).join('');d.onclick=e=>{const b=e.target.closest('button');if(!b)return;d.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.k)};box.appendChild(d);return d};
 return o};
const sL=(a,b,col,w,dash)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${col}" stroke-width="${w||2}"${dash?` stroke-dasharray="${dash}"`:''} stroke-linecap="round"/>`;
const sT=(p,t,col,dx,dy)=>`<text class="s3t" x="${(p[0]+(dx||0)).toFixed(1)}" y="${(p[1]+(dy||0)).toFixed(1)}" text-anchor="middle" dy=".35em" fill="${col||'var(--ink)'}">${t}</text>`;
const sD=(p,col)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" fill="${col||'var(--ink)'}"/>`;
const sC=(c,r,st)=>`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${Math.max(0,r).toFixed(1)}" ${st}/>`;
const sP=(pts,st)=>`<polygon points="${polyStr(pts)}" ${st}/>`;

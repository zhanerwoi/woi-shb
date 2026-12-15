/* ===== Стереометрия: 3D атлас — көрінетін/көрінбейтін қырлар, биіктік, диагональ, апофема, бұрыштар ===== */
(()=>{try{
const SUB='₀₁₂₃₄₅₆₇₈₉',nm=s=>String(s).replace(/\d/g,d=>SUB[d]),D2R=Math.PI/180,LT='ABCDEFGH';
const F=v=>(Math.round(v*100)/100).toString().replace('.',',');
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>mul(a,1/(len(a)||1)),mid=(a,b)=>mul(add(a,b),.5);
const rot=(p,a,b)=>{let[x,y,z]=p,c=Math.cos(b),s=Math.sin(b);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(a);s=Math.sin(a);[y,z]=[y*c-z*s,y*s+z*c];return[x,y,z]};
const cr2=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
const hull=pts=>{pts=pts.slice().sort((p,q)=>p[0]-q[0]||p[1]-q[1]);const lo=[],up=[];for(const p of pts){while(lo.length>1&&cr2(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(let i=pts.length-1;i>=0;i--){const p=pts[i];while(up.length>1&&cr2(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}lo.pop();up.pop();return lo.concat(up)};
const css=`.s3d{--c-h:#d6336c;--c-d:#0f8a78;--c-ap:#b87400;--c-r:#2563c9;--c-ang:#6b46d9}
:root[data-theme="dark"] .s3d,:root:not([data-theme]) .s3d{--c-h:#ff7aa8;--c-d:#4fd1b9;--c-ap:#ffc457;--c-r:#7db4ff;--c-ang:#b9a8ff}
.s3d svg.s3v{width:100%;max-width:560px;max-height:none!important;height:auto;display:block;margin:0 auto;cursor:grab;user-select:none;-webkit-user-select:none}
.s3d .s3t{font:700 15px Manrope,sans-serif;paint-order:stroke;stroke:var(--panel2);stroke-width:3.5px;stroke-linejoin:round}
.s3d .lv{margin:6px 0}.s3d .lv .btn{padding:7px 12px;font-size:13px}
.s3d .s3lg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;color:var(--ink-soft);margin:6px 0}
.s3d .s3lg i{display:inline-block;width:22px;height:0;border-top:3px solid;vertical-align:middle;margin-right:5px}
.s3d .s3sl{display:flex;gap:8px;align-items:center;margin:4px 0;font-size:14px}.s3d .s3sl input{flex:1}.s3d .s3sl b{min-width:120px}`;
const stl=document.createElement('style');stl.textContent=css;document.head.appendChild(stl);
const VAR={h:'var(--c-h)',d:'var(--c-d)',ap:'var(--c-ap)',r:'var(--c-r)',ang:'var(--c-ang)',sec:'var(--c-ang)',ext:'var(--ink-soft)'};
const GL={hid:'Көрінбейтін қырлар',h:'Биіктік',d:'Диагональдар',ap:'Апофема',r:'Радиус / проекция',ang:'Бұрыштар',lab:'Белгілер',sec:'Қима',ext:'Толықтыру',trans:'Мөлдір',col:'Жақтарды бояу'};
const PAL=['#8b6cff','#e9a23b','#2a9d8f','#4f8cff','#e0457b','#a35bd6','#e08a3b','#3bb0c9','#7aa83b','#c25b8a'];
const tri=(a,b)=>Math.abs(cr(a,b)[1])/2;
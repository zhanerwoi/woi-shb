/* ===== WOI Гардероб: SVG персонаж рендері ===== */
window.WAV=(function(){
const VB_TOP=-48,VB_H=400;
const hx=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const sh=(h,k)=>{const[r,g,b]=hx(h),t=k<0?0:255,a=Math.abs(k),m=v=>Math.round(v+(t-v)*a);return'#'+[m(r),m(g),m(b)].map(v=>v.toString(16).padStart(2,'0')).join('')};
const lum=h=>{const[r,g,b]=hx(h);return(.299*r+.587*g+.114*b)/255};
const ink=c=>lum(c)>.62?'#2a2438':'#ffffff';
const GOLD='#f0b93a',GOLD2='#c98f1c';
const mir=s=>`<g transform="translate(240 0) scale(-1 1)">${s}</g>`;
const LR=s=>s+mir(s);
const lerp=(a,b,t)=>a+(b-a)*t;

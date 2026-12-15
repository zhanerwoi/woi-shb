/* ---------- DRAG ENGINE: one listener set per svg, pointer capture ---------- */
function makeDraggable(svg,cb){let cur=null;const vb=svg.viewBox.baseVal;
 svg.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-h]');if(!h)return;cur=+h.dataset.h;svg.setPointerCapture(e.pointerId);e.preventDefault();});
 svg.addEventListener('pointermove',e=>{if(cur===null)return;const r=svg.getBoundingClientRect();cb(cur,(e.clientX-r.left)/r.width*vb.width+vb.x,(e.clientY-r.top)/r.height*vb.height+vb.y);});
 svg.addEventListener('touchstart',e=>{if(e.target.closest('[data-h]'))e.preventDefault()},{passive:false});svg.addEventListener('touchmove',e=>{if(cur!==null)e.preventDefault()},{passive:false});const up=()=>cur=null;svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);}
const dist=(x1,y1,x2,y2)=>Math.hypot(x2-x1,y2-y1);

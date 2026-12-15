/* ---------- дене геометриясы ---------- */
function geo(g){return g==='b'
 ?{aw:16,lw:18,A:[[89,178,74,236],[151,178,166,236]],L:[[108,246,108,311],[132,246,132,311]],tp:h=>`M88 172 Q120 164 152 172 L154 ${h} L86 ${h}Z`,hip:[88,152]}
 :{aw:14,lw:16,A:[[93,178,81,236],[147,178,159,236]],L:[[109,246,109,311],[131,246,131,311]],tp:h=>`M92 172 Q120 165 148 172 L143 207 L150 ${h} L90 ${h}Z`,hip:[90,150]}}
const pt=(a,t)=>[lerp(a[0],a[2],t),lerp(a[1],a[3],t)];
const slv=(G,c,t0,t1,w)=>G.A.map(a=>{const p=pt(a,t0),q=pt(a,t1);return`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`}).join('');
const crew=(S,c)=>`<path d="M108 167 Q120 183 132 167Z" fill="${S}"/><path d="M106 166 Q120 187 134 166" fill="none" stroke="${sh(c,-.22)}" stroke-width="3" stroke-linecap="round"/>`;
const clipT=(X,id,d,inner)=>`<clipPath id="${id}${X.u}"><path d="${d}"/></clipPath><g clip-path="url(#${id}${X.u})">${inner}</g>`;

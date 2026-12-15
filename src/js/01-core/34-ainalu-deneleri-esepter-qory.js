/* ===== Айналу денелері: есептер қоры ===== */
{
const PI=Math.PI,K3=0.32,f1=v=>v.toFixed(1);
const ln=(a,b,o={})=>`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${o.c||'var(--ink)'}" stroke-width="${o.w||2}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const el=(c,rx,ry,o={})=>`<path d="M${f1(c[0]-rx)} ${f1(c[1])}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(c[0]+rx)} ${f1(c[1])}" fill="none" stroke="${o.c||'var(--ink)'}" stroke-width="${o.w||2}"/><path d="M${f1(c[0]-rx)} ${f1(c[1])}A${f1(rx)} ${f1(ry)} 0 0 1 ${f1(c[0]+rx)} ${f1(c[1])}" fill="none" stroke="${o.c||'var(--ink)'}" stroke-width="${o.w||1.5}"${o.full?'':' stroke-dasharray="5 4"'}/>`;
const tx=(p,t,o={})=>`<text x="${f1(p[0]+(o.dx||0))}" y="${f1(p[1]+(o.dy||0))}" font-size="${o.s||14}" font-weight="700" fill="${o.c||'var(--ink)'}" text-anchor="middle">${t}</text>`;
const dt=(p,c)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="2.8" fill="${c||'var(--ink)'}"/>`;
const wrap=h=>`<svg viewBox="0 0 300 250" role="img" aria-label="Есеп сызбасы" style="width:100%;max-width:420px;height:auto">${h}</svg>`;
/* дайын сызбалар: o.s — қосымша кесінділер [a,b,жазу,көрінеді?], o.l — белгілер {нүкте:'атау'} */
const BR='var(--brand)';
const extra=(P,o)=>{let h='';(o.s||[]).forEach(([a,b,t,v])=>{h+=ln(P[a],P[b],{c:BR,w:2.4,d:!v});if(t)h+=tx([(P[a][0]+P[b][0])/2,(P[a][1]+P[b][1])/2],t,{c:BR,dx:9,dy:-5})});(o.p||[]).forEach(k=>h+=dt(P[k]));for(const k in(o.l||{}))h+=tx(P[k],o.l[k],{dx:(o.ld&&o.ld[k]||[0,0])[0],dy:(o.ld&&o.ld[k]||[0,16])[1]});(o.n||[]).forEach(([x,y,t])=>h+=tx([x,y],t,{c:BR,s:13}));return h};
const CYL=(r,hh,o={})=>{const cx=150,yb=200,yt=yb-hh,ry=r*K3,P={O:[cx,yb],O1:[cx,yt],A:[cx+r,yb],B:[cx-r,yb],A1:[cx+r,yt],B1:[cx-r,yt],C:[cx+r*.6,yb+ry*.8],C1:[cx+r*.6,yt+ry*.8],D:[cx-r*.6,yb+ry*.8],D1:[cx-r*.6,yt+ry*.8]};
 let h=`<ellipse cx="${cx}" cy="${yt}" rx="${r}" ry="${f1(ry)}" fill="var(--brand)" fill-opacity=".08" stroke="var(--ink)" stroke-width="2"/>`+el(P.O,r,ry)+ln(P.B,P.B1)+ln(P.A,P.A1)+ln(P.O,P.O1,{c:'var(--ink-soft)',w:1.4,d:1});if(o.ball)h+=`<circle cx="${cx}" cy="${f1(yb-o.ball-4)}" r="${o.ball}" fill="var(--brand)" fill-opacity=".25" stroke="var(--brand)" stroke-width="2"/>`+tx([cx,yb-o.ball],'шар',{c:BR,s:12});if(o.water)h+=`<ellipse cx="${cx}" cy="${f1(yb-o.water)}" rx="${r}" ry="${f1(ry)}" fill="var(--brand)" fill-opacity=".12" stroke="var(--brand)" stroke-width="1.6"/>`;return wrap(h+extra(P,o))};
const CON=(r,hh,o={})=>{const cx=150,yb=205,ry=r*K3,P={O:[cx,yb],S:[cx,yb-hh],A:[cx+r,yb],B:[cx-r,yb],C:[cx+r*.5,yb+ry*.87],M:[cx,yb-hh*(o.m||0.5)]};
 return wrap(el(P.O,r,ry)+ln(P.S,P.A)+ln(P.S,P.B)+ln(P.S,P.O,{c:'var(--ink-soft)',w:1.4,d:1})+(o.sec?`<ellipse cx="${cx}" cy="${f1(P.M[1])}" rx="${f1(r*(o.m||.5))}" ry="${f1(r*(o.m||.5)*K3)}" fill="var(--brand)" fill-opacity=".18" stroke="var(--brand)" stroke-width="2"/>`:'')+extra(P,o))};
const FRU=(R,r,hh,o={})=>{const cx=150,yb=205,yt=yb-hh,P={O:[cx,yb],O1:[cx,yt],A:[cx+R,yb],B:[cx-R,yb],A1:[cx+r,yt],B1:[cx-r,yt],H:[cx+r,yb]};
 return wrap(`<ellipse cx="${cx}" cy="${yt}" rx="${r}" ry="${f1(r*K3)}" fill="var(--brand)" fill-opacity=".08" stroke="var(--ink)" stroke-width="2"/>`+el(P.O,R,R*K3)+ln(P.B,P.B1)+ln(P.A,P.A1)+ln(P.O,P.O1,{c:'var(--ink-soft)',w:1.4,d:1})+extra(P,o))};
const SPH=(o={})=>{const c=[150,125],R=95,d=(o.d||0)*R,rs=Math.sqrt(R*R-d*d),P={O:c,A:[c[0]+R,c[1]],B:[c[0]-R,c[1]],N:[c[0],c[1]-R],O1:[c[0],c[1]-d],M:[c[0]+rs,c[1]-d],Pt:[c[0]+R*1.45,c[1]-R*.15]};{const op=Math.hypot(R*1.45,R*.15),ta=Math.atan2(-.15,1.45)-Math.acos(R/op);P.T=[c[0]+R*Math.cos(ta),c[1]+R*Math.sin(ta)]}
 let h=`<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="var(--brand)" fill-opacity=".07" stroke="var(--ink)" stroke-width="2"/>`+el(c,R,R*K3,{w:1.4});
 if(o.d!=null)h+=`<ellipse cx="${c[0]}" cy="${f1(c[1]-d)}" rx="${f1(rs)}" ry="${f1(rs*K3)}" fill="var(--brand)" fill-opacity=".18" stroke="var(--brand)" stroke-width="2"/>`;
 if(o.d2!=null){const d2=o.d2*R,r2=Math.sqrt(R*R-d2*d2);P.O2=[c[0],c[1]-d2];P.M2=[c[0]+r2,c[1]-d2];h+=`<ellipse cx="${c[0]}" cy="${f1(c[1]-d2)}" rx="${f1(r2)}" ry="${f1(r2*K3)}" fill="var(--c-d,teal)" fill-opacity=".15" stroke="var(--brand)" stroke-width="2"/>`}
 return wrap(h+dt(c)+extra(P,o))};
/* осьтік қималар (жазық): үшбұрыш/тіктөртбұрыш + шеңбер */
const AX=(o)=>{let h='';const P=o.P;(o.poly||[]).forEach(q=>h+=`<polygon points="${q.map(k=>P[k].map(f1).join(',')).join(' ')}" fill="var(--brand)" fill-opacity=".07" stroke="var(--ink)" stroke-width="2"/>`);(o.circ||[]).forEach(([k,r,c])=>h+=`<circle cx="${f1(P[k][0])}" cy="${f1(P[k][1])}" r="${f1(r)}" fill="none" stroke="${c||BR}" stroke-width="2.2"/>`+dt(P[k],c||BR));return wrap(h+extra(P,o))};
const Q=(t,lv,o)=>T.push(Object.assign({t,lv,type:'num',fb:[]},o));

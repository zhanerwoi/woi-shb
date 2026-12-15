/* ---------- сызба көмекшілері ---------- */
const A0=[40,190],B0=[200,190],C0=[120,45],mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],
 poly=(a,b,c)=>`<polygon points="${a} ${b} ${c}" fill="var(--brand-soft)" fill-opacity=".5" stroke="var(--brand)" stroke-width="2.5"/>`,
 sg=(p,q,c)=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c||'var(--brand2)'}" stroke-width="2.5"/>`,
 lb=(p,t,dx,dy)=>svgLabel(p[0]+(dx||0),p[1]+(dy||0),t),
 foot=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],k=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return[a[0]+k*dx,a[1]+k*dy]},
 rsq=(c,u,v)=>{const s=12,a=[u[0]-c[0],u[1]-c[1]],b=[v[0]-c[0],v[1]-c[1]],la=Math.hypot(a[0],a[1]),l2=Math.hypot(b[0],b[1]),
  p=[c[0]+a[0]/la*s,c[1]+a[1]/la*s],q=[c[0]+b[0]/l2*s,c[1]+b[1]/l2*s],r=[p[0]+q[0]-c[0],p[1]+q[1]-c[1]];
  return `<polyline points="${p} ${r} ${q}" fill="none" stroke="var(--ink-soft)" stroke-width="1.6"/>`},
 gen=(...x)=>poly(A0,B0,C0)+lb(A0,'A',-14,4)+lb(B0,'B',6,4)+lb(C0,'C',-4,-8)+x.join(''),
 isoB=[120,45],isoA=[40,190],isoC=[200,190],isoD=[120,190],
 isoF=(...x)=>poly(isoA,isoB,isoC)+lb(isoA,'A',-14,4)+lb(isoB,'B',-4,-8)+lb(isoC,'C',6,4)+x.join(''),
 rtC=[50,190],rtA=[200,190],rtB=[50,50],
 rtF=(...x)=>poly(rtC,rtA,rtB)+rsq(rtC,rtA,rtB)+lb(rtC,'C',-14,14)+lb(rtA,'A',6,4)+lb(rtB,'B',-4,-8)+x.join('');

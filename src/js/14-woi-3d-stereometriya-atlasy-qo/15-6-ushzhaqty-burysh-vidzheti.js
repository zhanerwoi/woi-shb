/* ---------- 6. Үшжақты бұрыш виджеті ---------- */
const wTri={t:'Үшжақты бұрыш: жазық бұрыштар және екіжақты бұрыштар',def:'α, β, γ — үшжақты бұрыштың жазық бұрыштары (α = ∠BSC, β = ∠ASC, γ = ∠ASB). Жүгірткілерді жылжытып, қашан үшжақты бұрыш бар болатынын тексер: әр жазық бұрыш қалған екеуінің қосындысынан кіші және үшеуінің қосындысы 360°-тан кіші. Фигураны сүйреп айналдыр.',mount(box,live){
 const st=stage(box,{a:.1,b:.3,aria:'Үшжақты бұрыш'});const v={al:70,be:80,ga:60};
 const mkS=(k,lb)=>st.slider(lb,10,175,1,v[k],x=>{v[k]=x;st.draw()},x=>x+'°');
 mkS('al','α = ∠BSC');mkS('be','β = ∠ASC');mkS('ga','γ = ∠ASB');
 st.btn(0,[['cube','Куб төбесі (90°, 90°, 90°)'],['tet','Тетраэдр төбесі (60°, 60°, 60°)'],['bad','Жоқ бұрыш (30°, 40°, 80°)']],k=>{const m={cube:[90,90,90],tet:[60,60,60],bad:[30,40,80]}[k];[v.al,v.be,v.ga]=m;box.querySelectorAll('.s3sl input').forEach((r,i)=>{r.value=m[i];r.parentNode.lastChild.textContent=m[i]+'°'});st.draw()});
 const rd=x=>x*D2R,dg=x=>x/D2R;
 st.draw=()=>{const al=rd(v.al),be=rd(v.be),ga=rd(v.ga),L=3,S=[0,0,0];let A=[L,0,0],B=[L*Math.cos(ga),L*Math.sin(ga),0];
  const cx=Math.cos(be),cy=(Math.cos(al)-Math.cos(be)*Math.cos(ga))/Math.sin(ga),z2=1-cx*cx-cy*cy,ok=z2>1e-6;
  const cond=[[v.al<v.be+v.ga,`α &lt; β + γ: ${v.al}° &lt; ${v.be+v.ga}°`],[v.be<v.al+v.ga,`β &lt; α + γ: ${v.be}° &lt; ${v.al+v.ga}°`],[v.ga<v.al+v.be,`γ &lt; α + β: ${v.ga}° &lt; ${v.al+v.be}°`],[v.al+v.be+v.ga<360,`α + β + γ = ${v.al+v.be+v.ga}° &lt; 360°`]];
  let C=ok?[L*cx,L*cy,L*Math.sqrt(z2)]:null;
  {const m=nrm(ok?add(add(A,B),C):add(A,B)),up=[0,1,0],ax=cr(m,up),sn=len(ax),cs=dot(m,up);if(sn>1e-9){const u=mul(ax,1/sn),th=Math.atan2(sn,cs),f=q=>rodr(q,[0,0,0],u,th);A=f(A);B=f(B);if(C)C=f(C)}}
  const pts=ok?[S,A,B,C]:[S,A,B],ctr=mul(pts.reduce(add),1/pts.length),R0=Math.max(...pts.map(p=>len(sub(p,ctr))))*1.15,P=p=>st.pj(p,ctr,R0);
  const arc=(u,w,r,col,lab)=>{const e1=nrm(u),e2=nrm(w),th=Math.acos(Math.max(-1,Math.min(1,dot(e1,e2)))),q=[];for(let i=0;i<=20;i++){const t=i/20,d=mul(add(mul(e1,Math.sin((1-t)*th)),mul(e2,Math.sin(t*th))),1/Math.sin(th));q.push(P(mul(d,r)))}const m=P(mul(nrm(add(e1,e2)),r*1.45));
   return`<path d="M${polyStr(q).replace(/ /g,'L')}" fill="none" stroke="${col}" stroke-width="2.6"/><text class="s3t" x="${m[0].toFixed(1)}" y="${m[1].toFixed(1)}" text-anchor="middle" dy=".35em" fill="${col}">${lab}</text>`};
  let o='';const fcs=ok?[[S,A,B,'var(--c-r)'],[S,B,C,'var(--c-d)'],[S,A,C,'var(--c-ap)']]:[[S,A,B,'var(--c-r)']];
  fcs.map(f=>({q:f.slice(0,3).map(P),c:f[3]})).sort((x,y)=>(x.q[0][2]+x.q[1][2]+x.q[2][2])-(y.q[0][2]+y.q[1][2]+y.q[2][2])).forEach(f=>o+=`<polygon points="${polyStr(f.q)}" fill="${f.c}" fill-opacity=".22" stroke="none"/>`);
  const ray=(p,lb)=>{const a=P(S),b=P(p);o+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/><circle cx="${b[0].toFixed(1)}" cy="${b[1].toFixed(1)}" r="3" fill="var(--ink)"/><text class="s3t" x="${(b[0]+(b[0]-a[0])*.08).toFixed(1)}" y="${(b[1]+(b[1]-a[1])*.08).toFixed(1)}" text-anchor="middle" dy=".35em" fill="var(--ink)">${lb}</text>`};
  ray(A,'A');ray(B,'B');if(ok){ray(C,'C');o+=arc(B,C,1.45,'var(--c-d)','α')+arc(A,C,1.75,'var(--c-ap)','β')}o+=arc(A,B,1.15,'var(--c-r)','γ');
  const s0=P(S);o+=`<circle cx="${s0[0].toFixed(1)}" cy="${s0[1].toFixed(1)}" r="3.4" fill="var(--ink)"/><text class="s3t" x="${(s0[0]-12).toFixed(1)}" y="${(s0[1]+12).toFixed(1)}" text-anchor="middle" dy=".35em" fill="var(--ink)">S</text>`;
  st.svg.innerHTML=o;
  const ck=cond.map(c=>`<span style="color:var(${c[0]?'--good':'--bad'})">${c[0]?'✓':'✗'} ${c[1]}</span>`).join('<br>');
  if(!ok){live.innerHTML=`<b style="color:var(--bad)">Мұндай үшжақты бұрыш жоқ.</b> Үшінші SC сәулесін салу мүмкін емес — кем дегенде бір шарт бұзылды:<br>${ck}`;return}
  const dh=(x,y,z)=>dg(Math.acos(Math.max(-1,Math.min(1,(Math.cos(x)-Math.cos(y)*Math.cos(z))/(Math.sin(y)*Math.sin(z))))));
  const DA=dh(al,be,ga),DB=dh(be,al,ga),DC=dh(ga,al,be);
  live.innerHTML=`<b>Үшжақты бұрыш бар.</b> Шарттар:<br>${ck}<br>Екіжақты бұрыштар (косинустар теоремасы: cos α = cos β·cos γ + sin β·sin γ·cos A):<br>SA қырында A ≈ <b>${F(DA)}°</b>, SB қырында B ≈ <b>${F(DB)}°</b>, SC қырында C ≈ <b>${F(DC)}°</b>; қосындысы ≈ <b>${F(DA+DB+DC)}°</b> (ол әрқашан 180°-тан үлкен, 540°-тан кіші).`};
 st.draw()}};

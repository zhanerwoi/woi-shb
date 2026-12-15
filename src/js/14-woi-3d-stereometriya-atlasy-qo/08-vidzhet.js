/* ---------- виджет ---------- */
function mk(ids,t,def){return{t,def,mount(box,live){
 const card=box.closest('.tcard');if(card)card.style.gridColumn='1/-1';box.classList.add('s3d');
 const st={a:.45,b:.65,zoom:1,T:{trans:0,col:0},pr:{},id:ids[0],cat:null,cur:null,spin:0};
 box.innerHTML=`<div class="lv" data-sel>${ids.map(i=>`<button class="btn ghost" data-id="${i}">${CAT[i].s}</button>`).join('')}</div><svg class="s3v" viewBox="0 0 360 300" role="img" aria-label="3D стереометриялық сызба" style="touch-action:none"></svg><div class="lv" data-tg></div><div class="lv" data-vw><button class="btn ghost" data-v="front">Алдынан</button><button class="btn ghost" data-v="top">Үстінен</button><button class="btn ghost" data-v="side">Жанынан</button><button class="btn ghost" data-v="reset">Бастапқы көрініс</button><button class="btn ghost" data-v="spin">⟳ Айналдыру</button><button class="btn ghost" data-v="in">＋</button><button class="btn ghost" data-v="out">−</button></div><div data-sl></div><div class="s3lg" data-lg></div>`;
 st.svg=box.querySelector('svg');const sel=box.querySelector('[data-sel]'),tg=box.querySelector('[data-tg]'),sl=box.querySelector('[data-sl]'),lg=box.querySelector('[data-lg]'),vw=box.querySelector('[data-vw]');
 const rebuild=()=>{st.cur=prep(st.cat.build(st.pr));render(st);live.innerHTML=st.cur.info+(st.cur.kind==='poly'?`<br>Эйлер: Т − Қ + Ж = ${st.cur.names.length} − ${st.cur.E.length} + ${st.cur.F.length} = <b>${st.cur.names.length-st.cur.E.length+st.cur.F.length}</b>.`:'')};
 const tgl=()=>{const G=st.cat.G.split(' ').concat(['trans','col']);tg.innerHTML=G.map(g=>`<button class="btn ghost${st.T[g]?' on':''}" data-g="${g}">${(st.cat.gl&&st.cat.gl[g])||GL[g]}</button>`).join('')};
 const lgd=()=>{const G=st.cat.G.split(' ');lg.innerHTML=['h','d','ap','r','ang'].filter(g=>G.includes(g)||(g==='ang'&&G.includes('ang'))).map(g=>`<span><i style="border-color:${VAR[g]}"></i>${g==='ang'?'Бұрыш / тік бұрыш':(st.cat.gl&&st.cat.gl[g])||GL[g]}</span>`).join('')+`<span><i style="border-color:var(--ink)"></i>көрінетін қыр</span><span><i style="border-color:var(--ink-soft);border-top-style:dashed"></i>көрінбейтін / ішкі кесінді</span>`};
 const sld=()=>{sl.innerHTML='';st.cat.P.forEach(([k,lb,mn,mx,sp,df])=>{const w=document.createElement('label');w.className='s3sl';w.innerHTML=`<b>${lb}</b><input type="range" min="${mn}" max="${mx}" step="${sp}" value="${st.pr[k]}"><span>${F(st.pr[k])}</span>`;const r=w.querySelector('input');r.oninput=()=>{st.pr[k]=+r.value;w.lastChild.textContent=F(+r.value);rebuild()};sl.appendChild(w)})};
 const pick=id=>{st.id=id;st.cat=CAT[id];st.pr={};st.cat.P.forEach(p=>st.pr[p[0]]=p[5]);const on=st.cat.on.split(' ');st.cat.G.split(' ').forEach(g=>st.T[g]=on.includes(g));sel.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.id===id));tgl();lgd();sld();rebuild()};
 sel.onclick=e=>{const x=e.target.closest('button');if(x)pick(x.dataset.id)};
 tg.onclick=e=>{const x=e.target.closest('button');if(!x)return;const g=x.dataset.g;st.T[g]=!st.T[g];x.classList.toggle('on',!!st.T[g]);render(st)};
 let raf=0;const stop=()=>{if(raf){cancelAnimationFrame(raf);raf=0}const sb=vw.querySelector('[data-v="spin"]');sb&&sb.classList.remove('on')},clampZ=z=>Math.max(.5,Math.min(2.5,z));
 vw.onclick=e=>{const x=e.target.closest('button');if(!x)return;const v=x.dataset.v;
  if(v==='spin'){if(raf){stop();return}x.classList.add('on');const go=()=>{st.b+=.012;render(st);raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go);return}
  stop();if(v==='front'){st.a=0;st.b=0}else if(v==='top'){st.a=1.5;st.b=0}else if(v==='side'){st.a=0;st.b=Math.PI/2}else if(v==='reset'){st.a=.45;st.b=.65;st.zoom=1}else if(v==='in')st.zoom=clampZ(st.zoom*1.2);else if(v==='out')st.zoom=clampZ(st.zoom/1.2);render(st)};
 const ptr=new Map();let pd=0;
 st.svg.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);st.svg.setPointerCapture(e.pointerId);st.svg.style.cursor='grabbing';stop();if(ptr.size===2){const p=[...ptr.values()];pd=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])}});
 st.svg.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;const o=ptr.get(e.pointerId);
  if(ptr.size===1){st.b+=(e.clientX-o[0])*.012;st.a=Math.max(-1.5,Math.min(1.5,st.a+(e.clientY-o[1])*.012));ptr.set(e.pointerId,[e.clientX,e.clientY])}
  else{ptr.set(e.pointerId,[e.clientX,e.clientY]);const p=[...ptr.values()],d=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);if(pd>0)st.zoom=clampZ(st.zoom*d/pd);pd=d}render(st)});
 const up=e=>{ptr.delete(e.pointerId);pd=0;if(!ptr.size)st.svg.style.cursor='grab'};st.svg.addEventListener('pointerup',up);st.svg.addEventListener('pointercancel',up);
 st.svg.addEventListener('wheel',e=>{e.preventDefault();st.zoom=clampZ(st.zoom*(e.deltaY<0?1.1:.9));render(st)},{passive:false});
 pick(ids[0])}}}
const pre=(id,w)=>{const p=TOPIC_PAGES.find(x=>x.id===id);if(p)p.widgets=[w].concat(p.widgets||[])};
const HOW='Фигураны сүйреп айналдыр (екі саусақпен немесе дөңгелекпен масштабтауға болады). Батырмалармен биіктікті, диагональдарды, апофеманы, бұрыштарды көрсет/жасыр. Тұтас сызық — көрінетін, үзік сызық — көрінбейтін немесе дененің ішіндегі кесінді.';
pre(24,mk(['tpr','oqp','rpr','tpy','rpy','epy','tet','frs','cub','cbd'],'3D көпжақтар атласы: призмалар мен пирамидалар',HOW+' Түстер: қызыл — биіктік, жасыл-көк — диагональ, алтын — апофема/бүйір қыры, көк — радиус/проекция, күлгін — бұрыш.'));
pre(25,mk(['cyl','con','fco','sph'],'3D айналу денелері: ось, радиус, жасаушы, қима',HOW));
pre(23,mk(['cbd','cub','epy','rpy','oqp'],'3D бұрыштар мен қашықтықтар: диагональ, көлбеу, екіжақты бұрыш',HOW+' Көлбеу призмада биіктік пен проекцияны, пирамидада φ = ∠SMO бұрышын бақыла.'));
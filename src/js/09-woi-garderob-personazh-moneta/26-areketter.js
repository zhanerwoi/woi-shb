/* ---------- әрекеттер ---------- */
function exportPng(){try{const g=load();const svg=A.render(g,{view:'full'}).replace('<svg ','<svg width="480" height="800" ');const img=new Image(),u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
 img.onload=()=>{const c=document.createElement('canvas');c.width=480;c.height=800;c.getContext('2d').drawImage(img,0,0,480,800);c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='woi-personaj.png';document.body.appendChild(a);a.click();a.remove()});URL.revokeObjectURL(u)};img.src=u}catch(e){}}
function rnd(){const g=load(),ap=g.ap,pick=a=>a[Math.floor(Math.random()*a.length)];
 ap.skin=Math.floor(Math.random()*A.SKIN.length);ap.face=pick(Object.keys(A.FACE));ap.eyes=pick(Object.keys(A.EYES));ap.eyeC=Math.floor(Math.random()*A.EYEC.length);ap.brow=pick(Object.keys(A.BROWS));ap.nose=pick(Object.keys(A.NOSES));ap.mouth=pick(Object.keys(A.MOUTHS));ap.emo=pick(Object.keys(A.EMOS).filter(k=>k!=='cry'&&k!=='angry'));ap.lipC=Math.floor(Math.random()*A.LIPC.length);ap.blush=Math.random()<.5?1:0;ap.frk=Math.random()<.35?1:0;
 const hs=Object.keys(A.HAIR).filter(k=>owned(g,'hair',k)),cs=A.HAIRC.filter(c=>owned(g,'hairC',c.id));g.worn.hair=pick(hs);ap.hairC=pick(cs).id;save(g);PREV=null;renderStage()}
function onClick(e){const b=e.target.closest('[data-act]');if(!b)return;const act=b.dataset.act,g=load();
 if(act==='tab'){TAB=b.dataset.v;PREV=null;renderStage();return}
 if(act==='ap'){const k=b.dataset.k;let v=b.dataset.v;if(['skin','eyeC','lipC'].includes(k))v=+v;g.ap[k]=v;save(g);renderStage();return}
 if(act==='tg'){const k=b.dataset.k;g.ap[k]=g.ap[k]?0:1;save(g);renderStage();return}
 if(act==='col'){const id=b.dataset.id,v=b.dataset.v;if(v)g.col[id]=v;else delete g.col[id];save(g);renderStage();return}
 if(act==='nohat'){g.worn.hat='';save(g);PREV=null;renderStage();return}
 if(act==='item'){const cat=b.dataset.cat,id=b.dataset.id;
  if(owned(g,cat,id)){PREV=null;if(cat==='acc')SELACC=id;if((cat==='hat'||cat==='acc')&&worn(g,cat,id))unequip(g,cat,id);else equip(g,cat,id);save(g);try{FX.on&&FX.ok&&0}catch(x){}renderStage()}
  else{PREV={cat,id};renderStage()}return}
 if(act==='buy'&&PREV){const it=item(PREV.cat,PREV.id);if(!it||owned(g,PREV.cat,PREV.id))return;if(it.dm){if((g.dia||0)<it.dm)return;g.dia-=it.dm}else{if(g.coins<it.p)return;g.coins-=it.p}g.own[PREV.cat+':'+PREV.id]=1;equip(g,PREV.cat,PREV.id);if(PREV.cat==='acc')SELACC=PREV.id;save(g);PREV=null;try{FX.ok();FX.confetti()}catch(x){}renderStage();return}
 if(act==='cancel'){PREV=null;renderStage();return}
 if(act==='xchg'){const n=+b.dataset.n||1;if(g.coins<XRATE*n)return;g.coins-=XRATE*n;g.dia=(g.dia||0)+n;g.diaE=(g.diaE||0)+n;save(g);try{FX.ok()}catch(x){}renderStage();return}
 if(act==='go'){showSection('trainer');return}
 if(act==='rnd'){rnd();return}
 if(act==='png'){exportPng();return}
 if(act==='ci'){claimCi();return}
 if(act==='qclaim'){claimQ(b.dataset.id);return}
 if(act==='qall'){claimAll();return}
 if(act==='gob'){showSection('bank');return}
 if(act==='gor'){showSection('topics');return}
 if(act==='copy'){copyTxt(b.dataset.t,b);return}
 if(act==='share'){shareInv(b.dataset.m,b.dataset.u);return}
 if(act==='redeem'){redeem();return}}

/* ---------- СУРЕТ ЖИНАУ ---------- */
const VIEWS={full:`0 ${VB_TOP} 240 ${VB_H}`,head:'34 -2 172 172',hat:'30 -52 180 190',top:'44 150 152 160',bot:'48 222 144 112',shoes:'56 262 128 100',neck:'44 86 152 150',back:'6 26 228 308',eyes:'64 78 112 64',brow:'64 78 112 64',nose:'92 108 56 40',mouth:'88 126 64 40',face:'52 36 136 134',emo:'40 28 160 140'};
let UID=0;
function hairCol(id){return HAIRC.find(h=>h.id===id)||HAIRC[1]}
function render(G,o){o=o||{};const u='a'+(++UID),X={u},ap=G.ap,w=Object.assign({},G.worn,o.ovr||{}),wa=Object.assign({},G.worn.acc||{}),colOf=(id,def)=>(G.col&&G.col[id])||def;
 if(o.bare)for(const k in wa)delete wa[k];if(o.ovrAcc)wa[o.ovrAcc.slot]=o.ovrAcc.id;
 const apx=Object.assign({},ap,o.ovrAp||{});
 const g=apx.g,S=SKIN[apx.skin]||SKIN[2],Sd=sh(S,-.14),Ss=sh(S,-.28),hc=(HAIR[w.hair]&&HAIR[w.hair].fc)?{c:HAIR[w.hair].fc}:hairCol(apx.hairC),H={f:hc.rb?`url(#rb${u})`:hc.c,d:sh(hc.c,-.25),l:sh(hc.c,.35)},Gm=geo(g);
 X.S=S;const bareHat=o.bare&&!(o.ovr&&('hat' in o.ovr)),top=TOPS[w.top]||TOPS.tee,bot=BOTS[w.bot]||BOTS.shorts,shoe=SHOES[w.shoes]||SHOES.sneakers,hat=!bareHat&&w.hat&&HATS[w.hat],hair=HAIR[w.hair]||HAIR.short,face=FACE[apx.face]||FACE.round;
 const tc=colOf(w.top,top.c),bc=colOf(w.bot,bot.c),sc=colOf(w.shoes,shoe.c),hatc=hat?colOf(w.hat,hat.c):'';
 const accs=Object.keys(wa).filter(s=>wa[s]&&ACC[wa[s]]).map(s=>({id:wa[s],a:ACC[wa[s]],slot:s,c:colOf(wa[s],ACC[wa[s]].c)}));
 const accAt=(slot,part)=>accs.filter(x=>x.slot===slot&&x.a[part]).map(x=>x.a[part](x.c,g,X)).join('');
 const lc=LIPC[apx.lipC||0][0],eyeC=EYEC[apx.eyeC||0][0],brow=sh(hc.c,-.5),vb=VIEWS[o.view||'full'],emo=apx.emo||'neutral',FT=features(apx,emo,{S,C:eyeC,u,bcol:brow,lc});X.S=S;
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="${o.cls||''}" role="img" aria-label="${o.label||'Персонаж'}"><defs><linearGradient id="ir${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh(eyeC,-.5)}"/><stop offset=".55" stop-color="${eyeC}"/><stop offset="1" stop-color="${sh(eyeC,.45)}"/></linearGradient><linearGradient id="rb${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".25" stop-color="#ffd93d"/><stop offset=".5" stop-color="#6bff95"/><stop offset=".75" stop-color="#4aa8ff"/><stop offset="1" stop-color="#c06bff"/></linearGradient><filter id="gl${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>`;
 if(!o.nobg){const bg=BGS[w.bg]||BGS.room;s+=bg.draw(X)}
 else s+='';
 // артқы қабат
 s+=accAt('tail','back')+accAt('back','back');
 if(hair.back)s+=hair.back(H);
 if(top.under)s+=top.under(tc,g);
 // аяқ
 s+=Gm.L.map(l=>`<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="${S}" stroke-width="${Gm.lw}" stroke-linecap="round"/>`).join('');
 s+=shoe.draw(sc,g,X);
 const hideB=top.cov&&bot.cov0||top.cov&&w.bot==='shorts';
 if(!hideB)s+=bot.draw(bc,g,X);
 // дене
 s+=`<rect x="108" y="140" width="24" height="36" fill="${S}"/><path d="M108 150 Q120 164 132 150 L132 166 L108 166Z" fill="${Ss}" opacity=".5"/>`;
 s+=`<path d="${Gm.tp(246)}" fill="${S}"/>`;
 s+=Gm.A.map(a=>`<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="${S}" stroke-width="${Gm.aw}" stroke-linecap="round"/>`).join('');
 s+=top.main(tc,g,S,X);
 s+=Gm.A.map(a=>`<circle cx="${a[2]}" cy="${a[3]+7}" r="${Gm.aw/2+1.6}" fill="${S}"/><path d="M${a[2]-3} ${a[3]+10} q3 3 6 0" stroke="${Ss}" stroke-width="1.2" fill="none" opacity=".5"/>`).join('');
 s+=accAt('back','front')+accAt('neck','front')+accAt('hand','front');
 // бас
 s+=`<circle cx="${face.ex}" cy="112" r="9" fill="${S}"/><circle cx="${240-face.ex}" cy="112" r="9" fill="${S}"/><circle cx="${face.ex+1}" cy="113" r="4.4" fill="${Sd}"/><circle cx="${239-face.ex}" cy="113" r="4.4" fill="${Sd}"/>`;
 s+=`<path d="${face.d}" fill="${S}"/><path d="M82 62 Q120 48 158 62" stroke="#fff" stroke-width="10" fill="none" opacity=".1" stroke-linecap="round"/>`;
 const bl=FT.bl||(apx.blush?1:0);
 if(bl)s+=`<ellipse cx="87" cy="130" rx="${bl>1?12:10}" ry="${bl>1?7:6}" fill="#ff5f87" opacity="${bl>1?.5:.32}"/><ellipse cx="153" cy="130" rx="${bl>1?12:10}" ry="${bl>1?7:6}" fill="#ff5f87" opacity="${bl>1?.5:.32}"/>`+(bl>1?`<path d="M80 126 l5 8 M86 126 l5 8 M92 126 l5 8 M148 126 l5 8 M154 126 l5 8 M160 126 l5 8" stroke="#ff3d73" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`:'');
 if(apx.frk)s+=[[84,126],[91,130],[96,124],[144,124],[149,130],[156,126],[116,124],[124,124]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5" fill="${Ss}" opacity=".75"/>`).join('');
 s+=nose(apx.nose,S)+FT.face;
 if(hair.front)s+=hair.front(H);
 s+=accAt('ears','front');
 if(hat)s+=hat.draw(hatc,g,X);
 s+=accAt('face','front')+accAt('cheek','front')+accAt('ear2','front')+accAt('hairacc','front')+accAt('halo','front')+accAt('mark','front')+FT.fx;
 return s+'</svg>'}
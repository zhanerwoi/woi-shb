/* ---------- гардероб UI ---------- */
let TAB='daily',PREV=null,SELACC=null,FMSG='';
const TABS=[['daily','📅','Күндік'],['ninja','🥷','Ниндзя 💎'],['friends','🎁','Достар'],['look','👤','Келбет'],['emo','😊','Эмоция'],['hair','💇','Шаш'],['top','👕','Үсті'],['bot','👖','Асты'],['shoes','👟','Аяқ'],['hat','🎩','Бас киім'],['acc','✨','Аксессуар'],['bg','🖼️','Фон']];
const sw=(c,on,act,extra)=>`<button class="wrSw${on?' on':''}" ${act} style="--c:${c}" ${extra||''}></button>`;
function pvOpts(cat,id){if(!cat)return{};if(cat==='acc')return{ovrAcc:{slot:A.ACC[id].slot,id}};if(cat==='hairC')return{ovrAp:{hairC:id}};return{ovr:{[CATS[cat].slot]:id}}}
function thumb(g,cat,id){let o={bare:true},v='head';
 if(cat==='hair'){o.ovr={hair:id,hat:''};o.nobg=true}
 else if(cat==='top'){v='top';o.ovr={top:id,hair:'short'};o.nobg=true}
 else if(cat==='bot'){v='bot';o.ovr={bot:id,hair:'short',top:'tee'};o.nobg=true}
 else if(cat==='shoes'){v='shoes';o.ovr={shoes:id,hair:'short',top:'tee',bot:'shorts'};o.nobg=true}
 else if(cat==='hat'){v='hat';o.ovr={hat:id,hair:g.worn.hair};o.nobg=true}
 else if(cat==='acc'){const a=A.ACC[id];o.ovrAcc={slot:a.slot,id};o.nobg=true;v=a.slot==='neck'?'neck':(a.slot==='back'||a.slot==='tail')?'back':a.slot==='hand'?'top':a.slot==='halo'?'hat':'head';o.ovr={hat:''}}
 else if(cat==='bg'){v='full';o.ovr={bg:id}}
 o.view=v;return A.render(g,o)}
function stageHTML(g){const o=Object.assign({view:'full',cls:'wrSvg'},pvOpts(PREV&&PREV.cat,PREV&&PREV.id));return A.render(g,o)}
function buyHTML(g){if(!PREV)return'';const it=item(PREV.cat,PREV.id);if(!it)return'';const nm=it.n+(PREV.cat==='hairC'?' (шаш түсі)':'');
 if(owned(g,PREV.cat,PREV.id))return'';
 if(it.dm){const nd=it.dm-(g.dia||0);return nd<=0?`<div class="wrBuyT">Тек көріп тұрсың: <b>${E(nm)}</b></div><div class="wrBuyB"><button class="btn primary" data-act="buy">Сатып алу · ${it.dm} ${DIA}</button><button class="btn ghost" data-act="cancel">Болдырмау</button></div>`:`<div class="wrBuyT">Тек көріп тұрсың: <b>${E(nm)}</b> — ${it.dm} ${DIA}</div><div class="wrBuyN">Тағы <b>${nd} ${DIA}</b> керек. Алмазды «Ниндзя» бөлімінде қалай табуға болатынын қара.</div><div class="wrBuyB"><button class="btn primary" data-act="tab" data-v="ninja">💎 Алмаз табу</button><button class="btn ghost" data-act="cancel">Болдырмау</button></div>`}
 const need=it.p-g.coins;return need<=0
 ?`<div class="wrBuyT">Тек көріп тұрсың: <b>${E(nm)}</b></div><div class="wrBuyB"><button class="btn primary" data-act="buy">Сатып алу · ${it.p} ${COIN}</button><button class="btn ghost" data-act="cancel">Болдырмау</button></div>`
 :`<div class="wrBuyT">Тек көріп тұрсың: <b>${E(nm)}</b> — ${it.p} ${COIN}</div><div class="wrBuyN">Тағы <b>${need} ${COIN}</b> керек. Есеп шығарып тап!</div><div class="wrBuyB"><button class="btn primary" data-act="go">Жаттығуға өту</button><button class="btn ghost" data-act="cancel">Болдырмау</button></div>`}
function optBtn(g,k,v,label,view,extra){const on=g.ap[k]===v,o={view,bare:true,nobg:true,ovr:{hair:'buzz'},ovrAp:{[k]:v}};return`<button class="wrOpt${on?' on':''}" data-act="ap" data-k="${k}" data-v="${v}" title="${E(label)}"><span class="wrTh wrThS">${A.render(g,o)}</span><small>${E(label)}</small></button>`}
function lookHTML(g){const ap=g.ap,H=(t)=>`<h4 class="wrH">${t}</h4>`;
 const emoNote=ap.emo&&ap.emo!=='neutral'?`<div class="wrBuy on" style="margin:0 0 10px"><div class="wrBuyT">Қазір «${E(A.EMOS[ap.emo]||'')}» эмоциясы қосулы. Көз, қас және ауыз үлгілері «Қалыпты» эмоцияда көрінеді.</div><div class="wrBuyB"><button class="btn primary" data-act="ap" data-k="emo" data-v="neutral">«Қалыпты» қосу</button></div></div>`:'';
 return emoNote+H('Дене')+`<div class="wrRow"><button class="wrBig${ap.g==='g'?' on':''}" data-act="ap" data-k="g" data-v="g">♀ Қыз</button><button class="wrBig${ap.g==='b'?' on':''}" data-act="ap" data-k="g" data-v="b">♂ Ұл</button></div>`
 +H('Тері түсі')+`<div class="wrSws">${A.SKIN.map((c,i)=>sw(c,ap.skin===i,`data-act="ap" data-k="skin" data-v="${i}"`,`aria-label="Тері ${i+1}"`)).join('')}</div>`
 +H('Бет пішіні')+`<div class="wrOpts">${Object.keys(A.FACE).map(k=>optBtn(g,'face',k,A.FACE[k].n,'face')).join('')}</div>`
 +H('Көз')+`<div class="wrOpts">${Object.keys(A.EYES).map(k=>optBtn(g,'eyes',k,A.EYES[k],'eyes')).join('')}</div>`
 +`<div class="wrSub">Көз түсі</div><div class="wrSws">${A.EYEC.map((c,i)=>sw(c[0],ap.eyeC===i,`data-act="ap" data-k="eyeC" data-v="${i}"`,`title="${c[1]}" aria-label="${c[1]}"`)).join('')}</div>`
 +H('Қас')+`<div class="wrOpts">${Object.keys(A.BROWS).map(k=>optBtn(g,'brow',k,A.BROWS[k],'eyes')).join('')}</div>`
 +H('Мұрын')+`<div class="wrOpts">${Object.keys(A.NOSES).map(k=>optBtn(g,'nose',k,A.NOSES[k],'nose')).join('')}</div>`
 +H('Ерін / ауыз')+`<div class="wrOpts">${Object.keys(A.MOUTHS).map(k=>optBtn(g,'mouth',k,A.MOUTHS[k],'mouth')).join('')}</div>`
 +`<div class="wrSub">Ерін түсі</div><div class="wrSws">${A.LIPC.map((c,i)=>sw(c[0],ap.lipC===i,`data-act="ap" data-k="lipC" data-v="${i}"`,`title="${c[1]}" aria-label="${c[1]}"`)).join('')}</div>`
 +H('Бет безендіру')+`<div class="wrRow"><button class="wrBig${ap.blush?' on':''}" data-act="tg" data-k="blush">🌸 Қызару</button><button class="wrBig${ap.frk?' on':''}" data-act="tg" data-k="frk">✨ Секпіл</button></div>`
 +`<p class="wrNote">Келбет баптауы тегін. Шаш, киім және фон WOI-coin-ға сатылады.</p>`}
function cardHTML(g,cat,id){const it=item(cat,id),own=owned(g,cat,id),on=worn(g,cat,id),sel=PREV&&PREV.cat===cat&&PREV.id===id;
 const st=on?'<span class="wrSt on">✓ Киілген</span>':own?'<span class="wrSt">Бар</span>':it.dm?`<span class="wrSt p dm${(g.dia||0)>=it.dm?' ok':''}">${DIA} ${it.dm}</span>`:`<span class="wrSt p${g.coins>=it.p?' ok':''}">${COIN} ${it.p}</span>`;
 const extra=cat==='acc'?`<em>${SLOTN[it.slot]||''}</em>`:'';
 return`<button class="wrItem${on?' on':''}${sel?' sel':''}${own?'':' lock'}" data-act="item" data-cat="${cat}" data-id="${id}" aria-label="${E(it.n)}"><span class="wrTh">${thumb(g,cat,id)}</span><b>${E(it.n)}</b>${extra}${st}</button>`}
function colorHTML(g,cat,id){if(!id)return'';const it=item(cat,id);if(!it||!it.cl||!owned(g,cat,id)||!worn(g,cat,id))return'';const cur=g.col[id]||'';
 return`<h4 class="wrH">Түсі: ${E(it.n)}</h4><div class="wrSws">${sw(it.c,!cur,`data-act="col" data-id="${id}" data-v=""`,'title="Бастапқы" aria-label="Бастапқы түс"')}${A.CLOTHC.map(c=>sw(c,cur===c,`data-act="col" data-id="${id}" data-v="${c}"`,`aria-label="${c}"`)).join('')}</div>`}
function shopHTML(g,cat){let ids=ORDER(cat),h='';
 if(cat==='hat')h+=`<button class="wrItem${!g.worn.hat?' on':''}" data-act="nohat"><span class="wrTh wrNone">🚫</span><b>Жоқ</b><span class="wrSt${!g.worn.hat?' on':''}">${!g.worn.hat?'✓ Киілген':'Шешу'}</span></button>`;
 h+=ids.map(id=>cardHTML(g,cat,id)).join('');
 let focus=cat==='acc'?SELACC:g.worn[cat];let col=colorHTML(g,cat,focus);
 let extra='';
 if(cat==='hair'){const sel=PREV&&PREV.cat==='hairC'?PREV.id:null;
  extra=`<h4 class="wrH">Шаш түсі</h4><div class="wrSws">${A.HAIRC.map(c=>{const own=owned(g,'hairC',c.id),on=g.ap.hairC===c.id;return`<button class="wrSw${on?' on':''}${sel===c.id?' sel':''}${own?'':' lock'}" data-act="item" data-cat="hairC" data-id="${c.id}" title="${E(c.n)}${own?'':' · '+c.p+' '+CN}" aria-label="${E(c.n)}" style="--c:${c.rb?'conic-gradient(#ff6b6b,#ffd93d,#6bff95,#4aa8ff,#c06bff,#ff6b6b)':c.c}">${own?'':'<i>🔒</i>'}</button>`}).join('')}</div><div class="wrNote">🔒 түстер WOI-coin-ға сатылады: түсті басып, көріп алып, сатып ал.</div>`}
 return`<div class="wrItems">${h}</div>`+col+extra}
function emoHTML(g){const cur=g.ap.emo||'neutral';return`<h4 class="wrH">Эмоция таңда</h4><div class="wrOpts wrEmo">${Object.keys(A.EMOS).map(k=>`<button class="wrOpt${cur===k?' on':''}" data-act="ap" data-k="emo" data-v="${k}" title="${E(A.EMOS[k])}"><span class="wrTh wrThE">${A.render(g,{view:'emo',bare:true,nobg:true,ovr:{hair:'short',hat:''},ovrAp:{emo:k}})}</span><small>${E(A.EMOS[k])}</small></button>`).join('')}</div><p class="wrNote">«Қалыпты» таңдасаң, «Келбет» бетіндегі көз, қас және ауыз үлгілері қолданылады. Эмоцияларның бәрі тегін.</p>`}
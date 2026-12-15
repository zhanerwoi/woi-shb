/* ---------- каталог ---------- */
const CATS={
 hair:{ico:'💇',n:'Шаш',src:A.HAIR,slot:'hair'},
 top:{ico:'👕',n:'Үстіңгі киім',src:A.TOPS,slot:'top'},
 bot:{ico:'👖',n:'Төменгі киім',src:A.BOTS,slot:'bot'},
 shoes:{ico:'👟',n:'Аяқ киім',src:A.SHOES,slot:'shoes'},
 hat:{ico:'🎩',n:'Бас киім',src:A.HATS,slot:'hat'},
 acc:{ico:'✨',n:'Аксессуар',src:A.ACC,slot:'acc'},
 bg:{ico:'🖼️',n:'Фон',src:A.BGS,slot:'bg'}
};
const SLOTN={face:'Бет',cheek:'Бет (стикер)',mark:'Маңдай',neck:'Мойын',ears:'Құлақ',ear2:'Сырға',back:'Арқа',tail:'Құйрық',hand:'Қол',hairacc:'Шаш',halo:'Нимб'};
const ORDER=c=>{if(c==='bg')return A.BGORDER.slice();const ks=Object.keys(CATS[c].src);return ks.map((k,i)=>[k,i]).sort((a,b)=>{const pa=CATS[c].src[a[0]].p,pb=CATS[c].src[b[0]].p;if(c==='acc'){const sa=CATS.acc.src[a[0]].slot,sb=CATS.acc.src[b[0]].slot;if(sa!==sb)return Object.keys(SLOTN).indexOf(sa)-Object.keys(SLOTN).indexOf(sb)}return pa-pb||a[1]-b[1]}).map(x=>x[0])};
function item(cat,id){if(cat==='hairC'){const h=A.HAIRC.find(x=>x.id===id);return h?{n:h.n,p:h.p,c:h.c}:null}const s=CATS[cat]&&CATS[cat].src[id];return s||null}

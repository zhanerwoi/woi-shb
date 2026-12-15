
/* ===================== Теорияның орысша/ағылшынша аудармасы ===================== */
(()=>{try{
// Аударма сөздігі (3000+ үзінді, ~590 КБ) src/i18n/theory.json файлында. Сайтта ол тек РУС/ENG таңдалғанда
// assets/i18n/theory.json-нан жүктеледі; бір файлдық нұсқада (build.mjs --single) window.WOI_TH_DATA ішінде келеді.
let TH=window.WOI_TH_DATA||null,thP=null;
function loadTH(){if(TH)return Promise.resolve(true);return thP||(thP=fetch('assets/i18n/theory.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(d=>{TH=d;return true}).catch(e=>{thP=null;console.warn('woi-theory: аударма жүктелмеді',e);return false}))}
const KZ=/[А-Яа-яӘәҒғҚқҢңӨөҰұҮүҺһІі]/,BL=/^(DIV|P|LI|OL|UL|TABLE|TBODY|THEAD|TR|TD|TH|DETAILS|SUMMARY|H1|H2|H3|H4|H5|H6|SECTION|BR|FIGURE|FIGCAPTION|BLOCKQUOTE)$/;
const norm=s=>s.replace(/\s+/g,' ').trim(),esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const dp=new DOMParser(),cache={ru:new Map(),en:new Map()};
function runs(el,li){let ch=false,grp=[];const flush=()=>{if(!grp.length)return;let html='';grp.forEach(n=>html+=n.nodeType===1?n.outerHTML:n.nodeType===3?esc(n.nodeValue):'');const k=norm(html),t=TH&&TH[k];
  if(t&&KZ.test(k.replace(/<[^>]*>/g,''))){const tp=document.createElement('template');tp.innerHTML=(html.match(/^\s*/)[0])+t[li]+(html.match(/\s*$/)[0]);grp[0].parentNode.insertBefore(tp.content,grp[0]);grp.forEach(n=>n.remove());ch=true}grp=[]};
 Array.from(el.childNodes).forEach(n=>{if(n.nodeType===1&&BL.test(n.tagName)){flush();if(runs(n,li))ch=true}else if(n.nodeType===1){if([...n.querySelectorAll('*')].some(x=>BL.test(x.tagName))){flush();if(runs(n,li))ch=true}else grp.push(n)}else if(n.nodeType===3)grp.push(n)});flush();return ch}
function trS(s,L){if(typeof s!=='string'||!TH||!KZ.test(s))return s;const C=cache[L];if(C.has(s))return C.get(s);const li=L==='ru'?0:1,w=TH[norm(s)];let out=s;
 if(w)out=w[li];else{const b=dp.parseFromString('<body>'+s+'</body>','text/html').body;if(runs(b,li))out=b.innerHTML}C.set(s,out);return out}
const ORIG=new WeakMap(),SKIPK={id:1,topic:1};
function tx(o,L,seen){if(!o||typeof o!=='object'||seen.has(o)||o.nodeType)return;seen.add(o);let keep=ORIG.get(o);if(!keep){keep={};ORIG.set(o,keep)}
 for(const k of Object.keys(o)){if(SKIPK[k])continue;const v=o[k];if(typeof v==='string'||k in keep){if(!(k in keep))keep[k]=v;o[k]=L==='kk'?keep[k]:trS(keep[k],L)}else if(v&&typeof v==='object')tx(v,L,seen)}}
let applied='kk';
// аударма әлі жүктелмесе: алдымен жүктеп, содан кейін аударып, ашық тұрған тақырыпты қайта көрсетеміз
function rerender(){const v=document.getElementById('tpView');if(window.__curTP&&v&&v.style.display!=='none'&&document.getElementById('topics').classList.contains('active'))_tp.call(window,window.__curTP)}
function applyAll(L){if(applied===L)return;if(L!=='kk'&&!TH){loadTH().then(ok=>{if(ok&&lang()===L){applyAll(L);rerender()}});return}const seen=new Set();TOPIC_PAGES.forEach(T=>tx(T,L,seen));applied=L}
window.WOI_TH={trS,applyAll,load:loadTH,get size(){return TH?Object.keys(TH).length:0}};
const lang=()=>{try{return getLang()}catch(e){return'kk'}};
const _tp=window.tpOpen;window.tpOpen=function(id){applyAll(lang());window.__curTP=id;return _tp.apply(this,arguments)};
const _lab=window.labOpen;if(_lab)window.labOpen=function(){applyAll(lang());window.__curTP=null;return _lab.apply(this,arguments)};
const _th=window.tpHome;window.tpHome=function(){window.__curTP=null;return _th.apply(this,arguments)};
const _sl=window.setLang;window.setLang=function(l){const r=_sl.apply(this,arguments);try{applyAll(l);rerender()}catch(e){console.error(e)}return r};
if(lang()!=='kk')applyAll(lang());
}catch(e){console.error('woi-theory',e)}})();

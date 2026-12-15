/* ---------- 2. Қателерді жіктеу ---------- */
const EC={formula:['Формуланы білмейді','Жауап дұрыс шамадан еселік айырмашылықпен ерекшеленеді (½, 2, квадрат, π жоғалған). Формулаларды қайтала.'],
 theorem:['Теореманы дұрыс қолданбайды','Қолданатын теорема немесе қасиет дұрыс таңдалмаған. Тақырыптың теоремаларын қайтала.'],
 drawing:['Сызбаны дұрыс түсінбейді','Сызбадағы элементтерді тану қиын. «Сызбаны оқы» жаттығуы көмектеседі.'],
 calc:['Есептеу қатесі','Әдіс дұрыс, бірақ есептеуде қате кеткен (таңба, дөңгелектеу, арифметика). Есептеуді тексер.'],
 logic:['Дәлелдеу логикасында қате','Қадамдардың реті немесе негіздемесі бұзылған. Дәлелдеу зертханасында жаттық.']};
const ecGet=()=>LS.get('woi_errcat',{c:{},t:{},log:[]});
function ecAdd(cat,topic,q){const D=ecGet();D.c[cat]=(D.c[cat]||0)+1;const tt=D.t[topic]=D.t[topic]||{};tt[cat]=(tt[cat]||0)+1;D.log.push({ts:Date.now(),t:topic,c:cat,q:String(q||'').slice(0,120)});D.log=D.log.slice(-150);LS.set('woi_errcat',D)}
const near=(u,v,e)=>Math.abs(u-v)<=Math.max(e*Math.abs(v),1e-9);
function classify(p,u){if(!p)return'theorem';if(p.cat==='Сызбаны оқу')return'drawing';if(p.cat==='Теореманы таңдау')return'theorem';if(p.type==='tf'||p.type==='mc')return/Қате|қате/.test(p.cat||'')?'logic':'theorem';
 const a=p.answer;if(!Number.isFinite(u))return'calc';
 if(near(u,a,.06)||near(u,-a,.02)||Math.abs(u-a)<=1)return'calc';
 for(const k of [2,.5,3,1/3,4,.25,Math.PI,1/Math.PI])if(near(u,a*k,.02))return'formula';
 if(near(u,a*a,.02)||near(u*u,a,.02)||near(u,Math.sqrt(2)*a,.02)||near(u,a/Math.sqrt(2),.02)||near(u,Math.sqrt(3)*a,.02)||near(u,a/Math.sqrt(3),.02))return'formula';
 return'theorem'}
window.WOI_ERRCAT=EC;
/* clsLog арқылы (тренажер оны әр жауапта шақырады) жіктеп, мұғалімге де белгіні жібереміз */
const _cl=window.clsLog;
window.clsLog=function(e){try{if(e&&e.k==='t'&&!e.ok&&typeof currentProblem!=='undefined'){let u=NaN;const el=$('#numAns');if(el)u=parseFloat(String(el.value).replace(/\s/g,'').replace(',','.').replace(/[−–]/g,'-'));const c=classify(currentProblem,u);window.__lastEC=c;ecAdd(c,currentProblem.topic,currentProblem.q);e=Object.assign({},e,{q:'['+EC[c][0]+'] '+e.q})}else if(e&&e.k==='t')window.__lastEC=null}catch(x){}return _cl.call(this,e)};
/* тренажер: жауап өрісі мәтіндік, үтірлі сандар қабылданады; қате түрі көрсетіледі; сыйақылар */
const _lp=window.loadProblem;window.loadProblem=function(){const r=_lp.apply(this,arguments);try{const sw=$('#qSvgWrap');if(sw){const sv=sw.querySelector('svg');sw.style.display=sv&&sv.children.length?'':'none'}const el=$('#numAns');if(el){el.type='text';el.setAttribute('inputmode','decimal');el.setAttribute('autocomplete','off');el.onkeydown=ev=>{if(ev.key==='Enter')checkAnswer()}}}catch(e){}return r};
const _ca=window.checkAnswer;window.checkAnswer=function(){const prevFix=(()=>{try{return ErrQ.get().length}catch(e){return 0}})(),before=(typeof stats!=='undefined')?stats.correctTotal:0;window.__lastEC=undefined;
 const r=_ca.apply(this,arguments);
 try{const fb=$('#feedback');if(window.__lastEC&&fb){const c=EC[window.__lastEC];fb.insertAdjacentHTML('beforeend',`<div class="errCat"><span>Қате түрі:</span> <b>${c[0]}</b><div class="ecTip">${c[1]}</div></div>`)}
  if(stats.correctTotal>before){rewardCorrect(prevFix)}}catch(e){}
 try{renderHome()}catch(e){}return r};

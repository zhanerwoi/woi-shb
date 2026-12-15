/* ---------- сайтқа қосу ---------- */
const root=$('#wrRoot');if(root)root.addEventListener('click',onClick);
const _sec=window.showSection;
window.showSection=function(id){_sec.apply(this,arguments);wrOn=id==='wardrobe';if(wrOn){PREV=null;renderAll()}if(id==='progress')renderProgAv();refreshNav()};
const cp=$('#coinPill');if(cp)cp.onclick=()=>showSection('wardrobe');
/* тренажер: дұрыс жауап үшін монета */
const _ca=window.checkAnswer;
if(typeof _ca==='function')window.checkAnswer=function(){let before=0;try{before=stats.correctTotal}catch(e){}const r=_ca.apply(this,arguments);try{if(stats.correctTotal>before){const lv=typeof level==='number'?level:1;let n=lv>=3?2:0,why='Күрделі есеп';if(stats.streak>0&&stats.streak%10===0){n+=10;why='Қатарынан '+stats.streak+' дұрыс жауап!'}if(n)award(n,why,'daily');ev('ok');ev('strk',stats.streak);if(lv>=3)ev('hard')}}catch(e){}return r};
const _tp=window.tpOpen;
if(typeof _tp==='function')window.tpOpen=function(id){const r=_tp.apply(this,arguments);try{const g=load();dayRoll(g);if(g.daily.rd.indexOf(id)<0){g.daily.rd.push(id);save(g);ev('read')}}catch(e){}return r};
function bankSolved(lv,gn){award([0,10,20,35][lv]||10,'Есеп №'+gn,'daily');ev('bank');if(lv>=3)ev('hard')}
window.WOIGame={award,awardDia,load,refreshNav,bankSolved,coins:()=>load().coins};
refInit();
refreshNav();renderProgAv();
})();


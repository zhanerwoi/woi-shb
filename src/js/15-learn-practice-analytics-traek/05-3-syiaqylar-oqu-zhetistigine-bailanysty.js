/* ---------- 3. Сыйақылар: оқу жетістігіне байланысты ---------- */
const RW=()=>LS.get('woi_rw',{ok:0,mast:{},pf:{},fix:0});
function award(n,why){try{WOIGame.award(n,why,'daily')}catch(e){}}
function rewardCorrect(prevFix){const R=RW(),lv=typeof level==='number'?level:1;R.ok+=lv>=3?2:1;
 if(R.ok>=5){R.ok-=5;award(15,'5 есеп дұрыс шешілді')}
 try{if(ErrQ.get().length<prevFix){R.fix=(R.fix||0)+1;award(10,'Қате жіберген есепті дұрыс шештің!')}}catch(e){}
 const t=currentProblem&&currentProblem.topic,m=t&&stats.mast&&stats.mast[t];
 if(m&&m.t>=5&&m.c/m.t>=.8&&!R.mast[t]){R.mast[t]=Date.now();award(40,'Тақырып меңгерілді: '+(TOPIC_LABEL[t]||t));try{setTimeout(()=>WOIGame.awardDia(1,'Тақырып меңгерілді: алмаз'),1500)}catch(e){}try{FX.confetti(90)}catch(e){}}
 LS.set('woi_rw',R)}
window.WOI_RW={get:RW};

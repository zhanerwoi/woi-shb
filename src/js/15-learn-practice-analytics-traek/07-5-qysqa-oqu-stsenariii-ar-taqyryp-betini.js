/* ---------- 5. Тақырып беті: дәлелдемелерді күшейту (оқу сценарийі жолағы алынды) ---------- */
const _tp=window.tpOpen;window.tpOpen=function(id){const r=_tp.apply(this,arguments);try{
  const pane=$('#tpPane');if(pane){pfEnhance(pane);new MutationObserver(()=>pfEnhance(pane)).observe(pane,{childList:true})}}catch(e){}return r};
/* тақырыптар мәзіріне зертхана батырмасы */
const _th=window.tpHome;window.tpHome=function(){const r=_th.apply(this,arguments);try{const m=$('#tpMenu');if(m&&!m.querySelector('.labBtn')){const p=m.querySelector('p');p&&p.insertAdjacentHTML('afterend','<div class="lv labBtn" style="margin:0 0 10px"><button class="btn primary" onclick="labOpen()">Дәлелдеу зертханасы</button></div>')}}catch(e){}return r};

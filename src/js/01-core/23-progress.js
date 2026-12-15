/* ---------- PROGRESS ---------- */
function renderProgress(){
  stats=ensureTopics(loadStats());
  const MA=Object.values(stats.mast||{}),mt=MA.reduce((q,m)=>q+m.t,0),mc=MA.reduce((q,m)=>q+m.c,0),acc=mt>=10?Math.round(100*mc/mt)+'%':'—';
  document.getElementById('statGrid').innerHTML=`
    <div class="stat"><b>${acc}</b>орташа/қиын есептер бойынша дәлдік (10 есептен кейін)</div>
    <div class="stat"><b>${stats.total}</b>орындалған тапсырма</div>
    <div class="stat"><b>${stats.streak}</b>ағымдағы серия</div>
    <div class="stat"><b>${stats.points}</b>ұпай</div>`;
  const bars=document.getElementById('topicBars'); bars.innerHTML='';
  let worst=null, worstRate=-1;
  let enough=0,allGood=true;
  TOPICS.forEach(t=>{
    const m=(stats.mast||{})[t]||{c:0,t:0},ok5=m.t>=5,pct=ok5?Math.round(100*m.c/m.t):0;
    if(ok5){enough++;if(pct<80)allGood=false;const er=(m.t-m.c)/m.t;if(m.t>=5&&er>worstRate){worstRate=er;worst=t}}else allGood=false;
    const row=document.createElement('div'); row.className='topicRow';
    row.innerHTML=`<div class="topicName">${TOPIC_LABEL[t]}<br><small style="color:var(--ink-soft)">${ok5?MS(pct):'орташа/қиын есеп: '+m.t+' / 5'}</small></div><div class="barTrack"><div class="barFill" style="width:${pct}%"></div></div><div class="topicPct">${ok5?pct+'%':'—'}</div>`;
    bars.appendChild(row);
  });
  const rec=document.getElementById('recBox');
  rec.textContent = !enough ? 'Прогресс тек орташа және қиын есептер бойынша есептеледі. Әр тақырыпта кемінде 5 осындай есеп орындалғанда пайыз көрінеді.' : (worst && worstRate>0.3 ? 'Көбірек жаттығу қажет: '+TOPIC_LABEL[worst] : (allGood ? 'Барлық тақырыптар бойынша орташа және қиын есептердің нәтижесі 80%-дан жоғары.' : 'Кейбір тақырыптар бойынша деректер әлі аз: әр тақырыпта 5 орташа не қиын есеп орында.'));
  renderCharts();renderBadges();renderErr();
}
tpHome();profRender();cloudInit();authCheck();try{if(!PROFILE&&!(typeof TCH!=='undefined'&&TCH)&&!localStorage.getItem('woi_asked')){localStorage.setItem('woi_asked','1');setTimeout(profOpen,900)}}catch(e){}
renderProgress();
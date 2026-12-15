/* ---------- навигация: LEARN / PRACTICE / ANALYTICS ---------- */
const nb=s=>document.querySelector(`.navbtn[data-sec="${s}"]`);try{nb('topics').textContent='📘 Оқу';nb('bank').textContent='✏️ Жаттығу';nb('progress').textContent='📊 Аналитика'}catch(e){}
const _ss=window.showSection;window.showSection=function(id){const r=_ss.apply(this,arguments);try{if(id==='home')renderHome();if(id==='progress')renderAnalytics();['topics','bank','progress'].forEach(s=>{const b=nb(s);if(b&&id==='trainer'&&s==='bank')b.classList.add('active')})}catch(e){}return r};
renderHome();
}catch(e){console.error('woi-learn',e)}})();

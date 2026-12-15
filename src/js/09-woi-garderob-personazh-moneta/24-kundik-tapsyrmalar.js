/* ---------- күндік тапсырмалар ---------- */
const QP=[
 {id:'ok',ev:'ok',n:t=>`Тренажерде ${t} есепті дұрыс шеш`,T:[5,8,10],R:[15,22,28],go:'go'},
 {id:'bank',ev:'bank',n:t=>`Есептер қорынан ${t} жаңа есепті шеш`,T:[1,2,3],R:[15,28,40],go:'gob'},
 {id:'strk',ev:'strk',n:t=>`Тренажерде қатарынан ${t} дұрыс жауап бер`,T:[3,4,5],R:[15,20,25],go:'go'},
 {id:'read',ev:'read',n:t=>`Теориядан ${t} тақырыпты оқы`,T:[1,2,3],R:[8,15,22],go:'gor'},
 {id:'hard',ev:'hard',n:t=>`${t} қиын (3-деңгей) есепті дұрыс шеш`,T:[1,1,2],R:[25,25,45],go:'go'}
];
const CIR=[5,5,10,10,15,15,30],ALLB=20,REFN=25,REFF=15,REFMAX=5;
function seeded(str){let h=fnv(str)||1;return()=>{h|=0;h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function quests(){const r=seeded('woi-'+dstr()),pool=QP.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 return pool.slice(0,3).map(q=>{const v=Math.floor(r()*3);return{id:q.id,ev:q.ev,t:q.T[v],r:q.R[v],text:q.n(q.T[v]),go:q.go}})}
function dayRoll(g){if(g.daily.d!==dstr())g.daily={d:dstr(),p:{},c:{},rd:[]};return g}
function ciState(g){const t=dstr(),can=g.ci.last!==t;let shown=g.ci.n||0,next=shown;if(can){if(g.ci.last===ydstr()&&shown<7)next=shown+1;else{next=1;shown=0}}return{can,shown,next}}
function hasClaim(g){try{g=dayRoll(JSON.parse(JSON.stringify(g)));const qs=quests();if(ciState(g).can)return true;let all=true;for(const q of qs){const done=(g.daily.p[q.id]||0)>=q.t;if(done&&!g.daily.c[q.id])return true;if(!g.daily.c[q.id])all=false}return all&&!g.daily.c.all}catch(e){return false}}
function ev(type,n){n=n||1;const g=dayRoll(load());let fin=0;quests().forEach(q=>{if(q.ev!==type)return;const b=g.daily.p[q.id]||0;let v=type==='strk'?Math.max(b,n):b+n;v=Math.min(v,q.t);g.daily.p[q.id]=v;if(b<q.t&&v>=q.t)fin++});save(g);
 if(fin){toast(0,'Күндік тапсырма орындалды! Сыйлықты гардеробтан ал','daily')}refreshNav();if(wrOn&&TAB==='daily')renderStage()}
function claimQ(id){const g=dayRoll(load()),q=quests().find(x=>x.id===id);if(!q||g.daily.c[id]||(g.daily.p[id]||0)<q.t)return;g.daily.c[id]=1;save(g);try{FX.ok();FX.confetti()}catch(e){}award(q.r,'Күндік тапсырма: сыйлық','daily')}
function claimAll(){const g=dayRoll(load()),qs=quests();if(g.daily.c.all||!qs.every(q=>g.daily.c[q.id]))return;g.daily.c.all=1;save(g);try{FX.ok();FX.confetti()}catch(e){}award(ALLB,'Бүгінгі 3 тапсырманың бәрі орындалды!','daily')}
function claimCi(){const g=load(),c=ciState(g);if(!c.can)return;g.ci={last:dstr(),n:c.next};save(g);try{FX.ok();FX.confetti()}catch(e){}award(CIR[c.next-1],c.next+'-күн сыйлығы','daily');if(c.next===7)setTimeout(()=>awardDia(2,'7-күн сыйлығы: алмаз'),1200)}
function leftTxt(){const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);const mins=Math.max(1,Math.round((m-n)/60000));return Math.floor(mins/60)+' сағ '+mins%60+' мин'}
function dailyHTML(g){dayRoll(g);const qs=quests(),ci=ciState(g);
 const cells=CIR.map((r,i)=>{const d=i+1,done=d<=ci.shown,today=ci.can&&d===ci.next;return`<div class="wrDay${done?' done':''}${today?' today':''}${d===7?' big':''}"><small>${d}-күн</small><b>${COIN}${r}</b>${done?'<i>✓</i>':''}</div>`}).join('');
 const allDone=qs.every(q=>g.daily.c[q.id]);
 const rows=qs.map(q=>{const p=Math.min(q.t,g.daily.p[q.id]||0),done=p>=q.t,cl=!!g.daily.c[q.id];
  const act=cl?'<span class="wrSt on">✓ Алынды</span>':done?`<button class="btn primary" data-act="qclaim" data-id="${q.id}">Сыйлықты алу</button>`:`<button class="btn ghost" data-act="${q.go}">Орындауға өту</button>`;
  return`<div class="wrQ${done?' ok':''}"><div class="wrQt"><b>${E(q.text)}</b><span class="wrRw">+${q.r} ${COIN}</span></div><div class="wrBar"><i style="width:${Math.round(p/q.t*100)}%"></i></div><div class="wrQb"><small>${p} / ${q.t}</small>${act}</div></div>`}).join('');
 return`<h4 class="wrH">Күнделікті сыйлық</h4><div class="wrDays">${cells}</div><div class="wrRow" style="margin-top:10px;align-items:center"><button class="btn primary" data-act="ci"${ci.can?'':' disabled'}>${ci.can?`Бүгінгі сыйлықты алу · +${CIR[ci.next-1]} ${COIN}`:'Бүгін алынды ✓'}</button><small class="wrNote" style="margin:0">Күн сайын кірсең, сыйлық өседі. Бір күнді өткізсең, басынан басталады.</small></div>
 <h4 class="wrH">Бүгінгі тапсырмалар <span class="wrLeft2">жаңасына ${leftTxt()}</span></h4><div class="wrQs">${rows}</div>
 <div class="wrQ${allDone?' ok':''}"><div class="wrQt"><b>Бүгінгі 3 тапсырманың бәрін орында</b><span class="wrRw">+${ALLB} ${COIN} бонус</span></div><div class="wrQb">${g.daily.c.all?'<span class="wrSt on">✓ Алынды</span>':allDone?'<button class="btn primary" data-act="qall">Бонусты алу</button>':'<small>Алдымен үш тапсырманың сыйлығын ал</small>'}</div></div>
 <p class="wrNote">Тапсырмалар күн сайын жаңарады. Тренажерде, есептер қорында және теория бетінде орындалады.</p>`}

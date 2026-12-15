
(function(){
const EP=window.WOI_AI_ENDPOINT||'',MAX=25;let sample=null,hist=[],busy=false,n=0;
const $=id=>document.getElementById(id),btn=$('aiBtn'),box=$('aiBox'),msgs=$('aiMsgs'),inp=$('aiIn');
const add=(t,u)=>{const d=document.createElement('div');d.className='aiM'+(u?' aiU':'');d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d};
const show=()=>{btn.style.display='block';if(!msgs.children.length)add('Сәлем! Шеңбер геометриясы бойынша сұра: ашық есептің қай жерінде тұрып қалдың? Дайын жауапты емес, бағыт беремін.')};
if(EP)show();
try{if(window.claude&&claude.use)claude.use('sample').then(s=>{if(s){sample=s;show()}}).catch(()=>{})}catch(e){}
btn.onclick=()=>{const o=box.style.display==='flex';box.style.display=o?'none':'flex';btn.setAttribute('aria-expanded',String(!o));if(!o)inp.focus()};
$('aiX').onclick=()=>{box.style.display='none';btn.setAttribute('aria-expanded','false');btn.focus()};
function sys(){const c=window.WOI_AI_CTX&&WOI_AI_CTX();let s='Сен — WOI платформасының шеңбер геометриясы бойынша көмекші мұғалімісің. Тек қазақ тілінде, қысқа әрі түсінікті жауап бер. Тек шеңбер геометриясы туралы сөйле, басқа тақырыпқа сыпайы бас тарт. Дайын жауапты бірден айтпа: алдымен бағыттаушы сұрақ немесе келесі қадамды бер. Дайын жауапты оқушы нақты талап еткенде ғана, шешу жолымен бірге айт. Математикалық қате жібермеу үшін төмендегі тексерілген деректерге сүйен; оларға қайшы келме.';
if(c)s+='\n\nАшық есеп ('+c.code+'): '+c.q+'\nДұрыс жауап: '+c.answer+'\nТексерілген шешу жолы: '+c.steps.join(' ')+'\nОқушының соңғы жауабы: '+(c.last||'әлі жоқ');return s}
async function ask(){const S=sys();
if(sample){const t=hist.map(m=>(m.role==='user'?'Оқушы: ':'Көмекші: ')+m.content).join('\n');const r=await sample(S+'\n\nСұхбат:\n'+t+'\nКөмекші:',{cache:false});return r.text}
const r=await fetch(EP,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({system:S,messages:hist,session:(typeof AUTH!=='undefined'&&AUTH)?AUTH.session:undefined})});if(!r.ok){let d={};try{d=await r.json()}catch(e){}const er=new Error(d.error||r.status);er.http=r.status;er.detail=d.detail;throw er}return (await r.json()).text}
$('aiForm').onsubmit=async e=>{e.preventDefault();const t=inp.value.trim();if(!t||busy)return;
if(n>=MAX){add('Бұл сессияда сұрақ саны шектелген. Бетті жаңартып, жалғастыр.');return}
n++;busy=true;inp.value='';add(t,true);hist.push({role:'user',content:t});if(hist.length>12)hist=hist.slice(-12);
const w=add('Ойланып жатырмын...');
try{const a=(await ask())||'';w.textContent=a||'Жауап келмеді, қайталап көр.';hist.push({role:'assistant',content:a})}
catch(err){w.textContent=(err&&err.code==='not_granted')?'AI көмекшіге рұқсат берілмеген.':(err&&err.code==='rate_limited')?'Сұрау тым жиі. Біраз күтіп, қайталап көр.':(err&&err.http===429)?'Бүгінгі сұрақ шегі бітті. Ертең қайталап көр.':'Қазір жауап бере алмадым. Кейінірек қайталап көр.'+(err&&err.http?' (код: '+err.message+(err.detail?' — '+String(err.detail).slice(0,100):'')+')':'')}
busy=false;inp.focus()};
})();

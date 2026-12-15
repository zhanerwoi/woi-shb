/* ---------- LESSON MODE ---------- */
let tl=300,tm=null,mi=2;const MINS=[1,3,5,10],score={a:0,b:0};
const fmt=()=>{tmr.textContent=String(Math.floor(tl/60)).padStart(2,'0')+':'+String(tl%60).padStart(2,'0')};
function tmrToggle(){if(tm){clearInterval(tm);tm=null;tmrBtn.textContent='▶';return}tmrBtn.textContent='⏸';tm=setInterval(()=>{tl--;fmt();if(tl<=0){clearInterval(tm);tm=null;tmrBtn.textContent='▶';tmr.style.color='var(--bad)'}},1000)}
function tmrSet(){mi=(mi+1)%4;tl=MINS[mi]*60;tmr.style.color='';fmt()}
function sc(k,d){score[k]=Math.max(0,score[k]+d);document.getElementById('s'+k).textContent=score[k]}
lessonBtn.onclick=()=>{document.body.classList.toggle('lesson');if(document.body.classList.contains('lesson')){if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{})}else if(document.fullscreenElement)document.exitFullscreen()};
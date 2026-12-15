/* ---------- NAV ---------- */
function showSection(id){
  document.querySelectorAll('section').forEach(s=>s.classList.toggle('active',s.id===id));
  document.querySelectorAll('.navbtn').forEach(b=>b.classList.toggle('active',b.dataset.sec===(id==='trainer'?'bank':id)));
  document.querySelectorAll('[data-pt]').forEach(b=>b.classList.toggle('on',b.dataset.pt===id));
  window.scrollTo({top:0,behavior:'instant'});
  if(id==='trainer'){
    document.getElementById('trainerSession').style.display='none';
    document.getElementById('trainerHome').style.display='block';
    currentProblem=null;
    if(typeof renderTopicPicker==='function') renderTopicPicker();
  }
  if(id==='progress') renderProgress();
  if(id==='topics') tpHome();
}
document.querySelectorAll('.navbtn').forEach(b=>b.onclick=()=>showSection(b.dataset.sec));

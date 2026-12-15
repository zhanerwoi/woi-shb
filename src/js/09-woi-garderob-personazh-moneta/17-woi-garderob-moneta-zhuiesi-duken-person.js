/* ===== WOI Гардероб: монета жүйесі, дүкен, персонаж редакторы ===== */
(function(){
const A=window.WAV;if(!A)return;
const $=s=>document.querySelector(s),KEYN='woi_game';
const ekey=()=>{try{return K(KEYN)}catch(e){return KEYN+'_guest'}};
const E=t=>{try{return esc(t)}catch(e){return String(t).replace(/[&<>"']/g,'')}};
try{if(Array.isArray(WOI_KEYS)&&WOI_KEYS.indexOf(KEYN)<0)WOI_KEYS.push(KEYN)}catch(e){}

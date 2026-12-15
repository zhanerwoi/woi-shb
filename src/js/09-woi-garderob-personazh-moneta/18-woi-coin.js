/* ---------- WOI-coin ---------- */
const COIN='<svg class="woic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#ffc531" stroke="#b9801a" stroke-width="1.5"/><circle cx="12" cy="12" r="7.8" fill="none" stroke="#e39b1f" stroke-width="1"/><path d="M7.6 8.6 L9.6 15.4 L12 10.8 L14.4 15.4 L16.4 8.6" fill="none" stroke="#8a5a00" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 9 A7.4 7.4 0 0 1 10 5.2" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".7"/></svg>';
const CN='WOI-coin';
const DIA='<svg class="woic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4 H18 L22 9 L12 21 L2 9Z" fill="#5fd3ff" stroke="#1f8fc4" stroke-width="1.3" stroke-linejoin="round"/><path d="M2 9 H22 M8 4 L6 9 L12 21 L18 9 L16 4 M6 9 L12 4 L18 9" fill="none" stroke="#1f8fc4" stroke-width=".9" stroke-linejoin="round"/><path d="M8 6 L10 6" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>';
const XRATE=200;
/* бағалар қымбаттады: монетамен сатылатын заттар ×3 */
(function(){const up=o=>{for(const k in o){const it=o[k];if(it&&!it.dm&&it.p>0&&!it.__x){it.p=Math.round(it.p*3/5)*5;it.__x=1}}};[A.HAIR,A.TOPS,A.BOTS,A.SHOES,A.HATS,A.ACC,A.BGS].forEach(up);A.HAIRC.forEach(h=>{if(h.p>0&&!h.__x){h.p=Math.round(h.p*3/5)*5;h.__x=1}})})();

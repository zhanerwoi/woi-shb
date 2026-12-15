/* ===================== LEARN · PRACTICE · ANALYTICS: траектория, қателер аналитикасы, дәлелдеу зертханасы ===================== */
(()=>{try{
const $=s=>document.querySelector(s),E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(K(k))||'null');return v==null?d:v}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(K(k),JSON.stringify(v))}catch(e){}try{cloudPush()}catch(e){}}};
const css=`.ljHead{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}
.ljGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin:12px 0}
.ljSk{border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--panel)}
.ljSk h4{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;gap:8px}.ljSk small{color:var(--ink-soft)}
.ljBar{height:9px;border-radius:9px;background:var(--line);overflow:hidden;margin:6px 0}.ljBar i{display:block;height:100%;border-radius:9px;background:var(--brand)}
.ljSk.ok .ljBar i{background:#2e9e5b}.ljSk.mid .ljBar i{background:#e0a23b}.ljSk.low .ljBar i{background:#d64545}
.ljNext{border:1px solid var(--brand);border-radius:16px;padding:14px 16px;background:var(--panel);margin:12px 0}
.ljNext b.t{display:block;font-size:17px;margin-bottom:4px}
.ljPill{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:14px 0}
.ljPill button{all:unset;cursor:pointer;border:1px solid var(--line);border-radius:16px;padding:16px;background:var(--panel);display:block}
.ljPill button:hover{border-color:var(--brand)}.ljPill b{display:block;font-size:12px;letter-spacing:.12em;color:var(--brand)}.ljPill span{display:block;font-size:18px;font-weight:800;margin:4px 0}.ljPill small{color:var(--ink-soft);font-size:13px}
.ecRow{display:grid;grid-template-columns:minmax(150px,1.2fr) 2fr auto;gap:10px;align-items:center;margin:8px 0}
.ecRow .ljBar{margin:0}.ecTip{font-size:13px;color:var(--ink-soft)}
.errCat{margin-top:8px;padding:8px 10px;border-radius:10px;border:1px dashed var(--line);font-size:14px}
.pfGame .pstep{padding:8px 10px;border-radius:10px;border:1px solid var(--line);margin:6px 0}
.pfGame .choiceBtn{display:block;width:100%;text-align:left;margin:6px 0}
.pfLabList details{margin-bottom:10px}
@media(max-width:560px){.ecRow{grid-template-columns:1fr;gap:4px}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

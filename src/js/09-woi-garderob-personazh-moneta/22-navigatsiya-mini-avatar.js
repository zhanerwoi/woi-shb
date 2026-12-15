/* ---------- навигация: мини-аватар ---------- */
function refreshNav(){const g=load(),cp=$('#cpAv'),cn=$('#cpN'),pill=$('#coinPill');if(pill)pill.classList.toggle('has',hasClaim(g));if(cn)cn.textContent=g.coins;{const pill=$('#coinPill');if(pill){let d=pill.querySelector('.dpN');if(!d){d=document.createElement('span');d.className='dpN';pill.appendChild(d)}d.innerHTML=' '+(g.dia||0)+' '+DIA}}if(cp)cp.innerHTML=A.render(g,{view:'head',nobg:true,cls:'cpSvg'})}
function titleOf(e){return e<50?'Жаңа келген':e<200?'Есепші':e<500?'Геометр':e<1000?'Шебер':'Геометрия данышпаны'}

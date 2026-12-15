/* ===================== 10-СЫНЫП: тақырып беттері (1) ===================== */
const oW20=wOf(20,/Түзулердің өзара/),oW22=wOf(22,/./),oW23=wOf(23,/бұрыштар мен қашықтықтар/),oW72=wOf(72,/./);
try{TOPIC_LABEL.st1='Аксиомалар, түзулердің орналасуы';TOPIC_LABEL.st2='Кеңістіктегі параллельдік';TOPIC_LABEL.st3='Кеңістіктегі перпендикулярлық';TOPIC_LABEL.st4='Бұрыштар мен қашықтықтар';TOPIC_LABEL.st10='Векторлар және координаталар'}catch(e){}
const ext10=(pts,k)=>{const c=mul(pts.reduce(add),1/pts.length);return pts.map(p=>add(c,mul(sub(p,c),k)))};

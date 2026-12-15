/* ===== 7-сынып: үшбұрыштар бойынша толықтыру (жаңа тақырыптар мен есептер) ===== */
(()=>{
const NUM=(t,q,a,u,h,f)=>({topic:t,sub:'x',type:'numeric',q,answer:a,unit:u,svgf:f||(()=>''),hints:h}),
TF=(t,q,a,w,f)=>({topic:t,sub:'tf',type:'tf',q:'Шын ба? '+q,answer:a,svgf:f||(()=>''),hints:[w]}),
MC=(t,q,o,w,f)=>{const L=shuf(o.map((x,i)=>[x,i]));return{topic:t,sub:'mc',type:'mc',q,opts:L.map(x=>x[0]),answer:L.findIndex(x=>x[1]===0),svgf:f||(()=>''),hints:[w]}};

/* ---------- 3. Дұрыс көпжақтардың 3D модельдері (октаэдр, додекаэдр, икосаэдр) ---------- */
const hullF=P=>{const n=P.length,c=mul(P.reduce(add),1/n),out=[],seen=new Set();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let nr=cr(sub(P[j],P[i]),sub(P[k],P[i]));if(len(nr)<1e-9)continue;nr=nrm(nr);let d=dot(nr,P[i]);if(dot(nr,c)>d){nr=mul(nr,-1);d=-d}
  if(!P.every(p=>dot(nr,p)<=d+1e-7))continue;const on=P.map((p,m)=>Math.abs(dot(nr,p)-d)<1e-7?m:-1).filter(m=>m>=0),key=on.join(',');if(seen.has(key))continue;seen.add(key);
  const fc=mul(on.map(m=>P[m]).reduce(add),1/on.length),u=nrm(sub(P[on[0]],fc)),w=cr(nr,u),an=m=>Math.atan2(dot(sub(P[m],fc),w),dot(sub(P[m],fc),u));on.sort((x,y)=>an(x)-an(y));out.push(on)}
 return out};
const PHI=(1+Math.sqrt(5))/2,SG=[-1,1],LET20='ABCDEFGHIJKLMNOPQRST';
const regBuild=(pts,extraX,info)=>{const V={O:[0,0,0]},nm=pts.map((_,i)=>LET20[i]);pts.forEach((p,i)=>V[nm[i]]=p);const F=hullF(pts).map(f=>f.map(i=>nm[i]));
 const top=nm.reduce((m,x)=>V[x][1]>V[m][1]?x:m,nm[0]);
 return{kind:'poly',V,F,aux:{O:['r','d']},X:[{t:'s',g:'r',a:'O',b:top,l:'R'}].concat(extraX||[]),info}};
Object.assign(CAT,{
 oct:{s:'Октаэдр',P:[['a','Қыры a',1,6,.5,3]],on:'hid r d',G:'hid r d lab',gl:{r:'Сырттай шар радиусы R',d:'Диагональ (қарама-қарсы төбелер)'},build:p=>{const a=p.a,s=a/Math.SQRT2,pts=[[s,0,0],[-s,0,0],[0,0,s],[0,0,-s],[0,s,0],[0,-s,0]];
  return regBuild(pts,[{t:'s',g:'d',a:'A',b:'B',l:'d'}],`<b>Дұрыс октаэдр</b>: 8 жағы — тең қабырғалы үшбұрыш, әр төбесінде 4 қыр түйіседі. Т = 6, Қ = 12, Ж = 8. Оны табандары ортақ екі дұрыс төртбұрышты пирамида деп қарауға болады.<br>Қыры a = <b>${F(a)}</b>; қарама-қарсы төбелерді қосатын диагональ d = a√2 = <b>${F(a*Math.SQRT2)}</b>; R = a√2/2 = <b>${F(a/Math.SQRT2)}</b>; іштей шар радиусы r = a√6/6 = <b>${F(a*Math.sqrt(6)/6)}</b>.<br>S = 2√3·a² = <b>${F(2*Math.sqrt(3)*a*a)}</b>; V = √2·a³/3 = <b>${F(Math.SQRT2*a**3/3)}</b>.`)}},
 dod:{s:'Додекаэдр',P:[['a','Қыры a',1,4,.5,2]],on:'hid',G:'hid r lab',gl:{r:'Сырттай шар радиусы R'},build:p=>{const a=p.a,k=a*PHI/2,pts=[];for(const x of SG)for(const y of SG)for(const z of SG)pts.push([x*k,y*k,z*k]);for(const u of SG)for(const v of SG)pts.push([0,u*PHI*k,v/PHI*k],[u/PHI*k,0,v*PHI*k],[u*PHI*k,v/PHI*k,0]);
  return regBuild(pts,[],`<b>Дұрыс додекаэдр</b>: 12 жағы — дұрыс бесбұрыш, әр төбесінде 3 қыр түйіседі. Т = 20, Қ = 30, Ж = 12.<br>Бір төбедегі жазық бұрыштар қосындысы 3·108° = 324° &lt; 360°.<br>Қыры a = <b>${F(a)}</b>; R = a√3(1 + √5)/4 ≈ <b>${F(a*Math.sqrt(3)*(1+Math.sqrt(5))/4)}</b>; S = 3√(25 + 10√5)·a² ≈ <b>${F(3*Math.sqrt(25+10*Math.sqrt(5))*a*a)}</b>; V = (15 + 7√5)a³/4 ≈ <b>${F((15+7*Math.sqrt(5))*a**3/4)}</b>.`)}},
 ico:{s:'Икосаэдр',P:[['a','Қыры a',1,5,.5,2.5]],on:'hid',G:'hid r lab',gl:{r:'Сырттай шар радиусы R'},build:p=>{const a=p.a,k=a/2,pts=[];for(const u of SG)for(const v of SG)pts.push([0,u*k,v*PHI*k],[u*k,v*PHI*k,0],[v*PHI*k,0,u*k]);
  return regBuild(pts,[],`<b>Дұрыс икосаэдр</b>: 20 жағы — тең қабырғалы үшбұрыш, әр төбесінде 5 қыр түйіседі. Т = 12, Қ = 30, Ж = 20.<br>Бір төбедегі жазық бұрыштар қосындысы 5·60° = 300° &lt; 360°.<br>Қыры a = <b>${F(a)}</b>; R = a√(10 + 2√5)/4 ≈ <b>${F(a*Math.sqrt(10+2*Math.sqrt(5))/4)}</b>; S = 5√3·a² ≈ <b>${F(5*Math.sqrt(3)*a*a)}</b>; V = 5(3 + √5)a³/12 ≈ <b>${F(5*(3+Math.sqrt(5))*a**3/12)}</b>.`)}}
});

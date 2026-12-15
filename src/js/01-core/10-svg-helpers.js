/* ---------- SVG HELPERS ---------- */
function pt(cx,cy,r,deg){const a=deg*Math.PI/180;return [cx+r*Math.cos(a), cy-r*Math.sin(a)];}
function svgLine(x1,y1,x2,y2,cls){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls||''}" stroke="var(--ink-soft)" stroke-width="2"/>`;}
function svgDot(x,y,c){return `<circle cx="${x}" cy="${y}" r="4" fill="${c||'var(--brand)'}"/>`;}
function svgLabel(x,y,t,c){return `<text x="${x}" y="${y}" font-size="13" fill="${c||'var(--ink)'}" font-family="Manrope,sans-serif">${t}</text>`;}
function svgCircle(cx,cy,r){return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--brand)" stroke-width="2.5"/>`;}

/* Hero interactive circle: drag point around, show r/d/chord readout */
const cx=120, cy=120, R=80;
let heroAngle=40;
function renderHero(){
  const [ax,ay]=pt(cx,cy,R,heroAngle);
  const [bx,by]=pt(cx,cy,R,heroAngle+180);
  document.getElementById('heroSvg').innerHTML = `
    ${svgCircle(cx,cy,R)}
    ${svgLine(cx,cy,ax,ay)}
    ${svgLine(ax,ay,bx,by,'dash')}
    ${svgDot(cx,cy)}
    <circle cx="${ax}" cy="${ay}" r="8" fill="var(--brand2)" stroke="#fff" stroke-width="2" style="cursor:grab" data-h="0"/>
    ${svgLabel(cx+6,cy-6,'O')}
    ${svgLabel(ax+8,ay,'r='+R/10+' см')}
    ${svgLabel((ax+bx)/2+8,(ay+by)/2,'d='+(R/10*2)+' см','var(--brand2)')}
  `;
}
const heroSvg=document.getElementById('heroSvg');makeDraggable(heroSvg,(h,px,py)=>{heroAngle=Math.atan2(cy-py,px-cx)*180/Math.PI;renderHero();});
renderHero();

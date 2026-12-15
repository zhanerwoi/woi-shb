/* ---------- БЕТ: аниме / Дисней стилі ---------- */
const FACE={
round:{n:'Дөңгелек',d:'M67 106 C64 70 90 49 120 49 C150 49 176 70 173 106 C171 136 148 153 120 153 C92 153 69 136 67 106Z',ex:67},
oval:{n:'Сопақ',d:'M73 100 C71 66 94 45 120 45 C146 45 169 66 167 100 C166 132 146 158 120 158 C94 158 74 132 73 100Z',ex:73},
square:{n:'Жұмсақ',d:'M68 94 C68 62 92 49 120 49 C148 49 172 62 172 94 L172 112 C172 140 150 153 120 153 C90 153 68 140 68 112Z',ex:68},
heart:{n:'Жүрек (аниме)',d:'M68 96 C66 64 90 49 120 49 C150 49 174 64 172 96 C170 124 146 150 120 160 C94 150 70 124 68 96Z',ex:68}
};
const DK='#1a1220',LW='#fff';
const st4=(x,y,r)=>`<path d="M${x} ${y-r} Q${x} ${y} ${x+r} ${y} Q${x} ${y} ${x} ${y+r} Q${x} ${y} ${x-r} ${y} Q${x} ${y} ${x} ${y-r}Z"/>`;
const star5=(x,y,R,r,f)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;p+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return`<path d="${p}Z" fill="${f}"/>`};
const heart=(x,y,s,f)=>`<path d="M${x} ${y+8*s} C${x-14*s} ${y-2*s} ${x-7*s} ${y-12*s} ${x} ${y-4*s} C${x+7*s} ${y-12*s} ${x+14*s} ${y-2*s} ${x} ${y+8*s}Z" fill="${f}"/>`;
const LID=(x,y,d,w)=>`<path d="M${x-11.6} ${y-1} Q${x} ${y-26} ${x+11.6} ${y-1}" fill="none" stroke="${DK}" stroke-width="${w||3.6}" stroke-linecap="round"/><path d="M${x+d*11} ${y-3} l${d*4.8} -4.2" fill="none" stroke="${DK}" stroke-width="2.6" stroke-linecap="round"/>`;
const AN=(x,y,d,k)=>{const ox=k.ox||0,oy=k.oy||0;return`<ellipse cx="${x}" cy="${y}" rx="10.6" ry="12.4" fill="${LW}"/><ellipse cx="${x+ox}" cy="${y+.6+oy}" rx="8.8" ry="11.2" fill="url(#ir${k.u})"/><ellipse cx="${x+ox}" cy="${y+1.4+oy}" rx="4.5" ry="6.4" fill="${DK}"/><ellipse cx="${x+ox-3.4}" cy="${y-4.2+oy}" rx="3.4" ry="3.9" fill="${LW}"/><circle cx="${x+ox+3.8}" cy="${y+5.6+oy}" r="1.8" fill="${LW}" opacity=".95"/><ellipse cx="${x+ox}" cy="${y+8+oy}" rx="5.6" ry="2.2" fill="${sh(k.C,.55)}" opacity=".45"/>`};
const E={
anime:(x,y,d,k)=>AN(x,y,d,k)+LID(x,y,d),
disney:(x,y,d,k)=>{const ox=k.ox||0,oy=k.oy||0;return`<ellipse cx="${x}" cy="${y}" rx="11.4" ry="11.8" fill="${LW}"/><circle cx="${x+ox}" cy="${y+1+oy}" r="8.8" fill="url(#ir${k.u})"/><circle cx="${x+ox}" cy="${y+1.4+oy}" r="4.4" fill="${DK}"/><ellipse cx="${x+ox-3}" cy="${y-3+oy}" rx="3.6" ry="4" fill="${LW}"/><circle cx="${x+ox+3.4}" cy="${y+4.8+oy}" r="1.7" fill="${LW}"/><path d="M${x-12.6} ${y-6} Q${x} ${y-26} ${x+12.6} ${y-6}" fill="none" stroke="${sh(k.S,-.3)}" stroke-width="1.6" opacity=".7"/>`+LID(x,y,d,4)+[0,1,2].map(j=>`<path d="M${x+d*11} ${y-3+j*3.2} l${d*(6-j*.8)} ${-5.6+j*2}" fill="none" stroke="${DK}" stroke-width="2.3" stroke-linecap="round"/>`).join('')},
sparkle:(x,y,d,k)=>E.anime(x,y,d,k)+`<g fill="${LW}">${st4(x+(k.ox||0)+3.2,y+(k.oy||0)+1,4.6)}${st4(x+(k.ox||0)-4.4,y+(k.oy||0)+6.4,2.6)}</g><circle cx="${x+(k.ox||0)+.2}" cy="${y+(k.oy||0)+1.6}" r="6.2" fill="none" stroke="${sh(k.C,.5)}" stroke-width="1" opacity=".6"/>`,
glossy:(x,y,d,k)=>{const ox=k.ox||0,oy=k.oy||0;return`<ellipse cx="${x}" cy="${y}" rx="10" ry="12.4" fill="${DK}"/><ellipse cx="${x+ox}" cy="${y+5.4+oy}" rx="6.8" ry="5.4" fill="url(#ir${k.u})" opacity=".92"/><ellipse cx="${x+ox-3.4}" cy="${y-4.6+oy}" rx="3.9" ry="4.5" fill="${LW}"/><circle cx="${x+ox+3.8}" cy="${y+3+oy}" r="2" fill="${LW}"/><circle cx="${x+ox+1}" cy="${y+8.6+oy}" r="1" fill="${LW}" opacity=".8"/><path d="M${x+d*9} ${y-6} l${d*5} -4" fill="none" stroke="${DK}" stroke-width="2.6" stroke-linecap="round"/>`},
cat:(x,y,d,k)=>{const ox=k.ox||0,oy=k.oy||0;return`<ellipse cx="${x}" cy="${y}" rx="10.6" ry="12" fill="${LW}"/><ellipse cx="${x+ox}" cy="${y+.6+oy}" rx="8.4" ry="11" fill="url(#ir${k.u})"/><ellipse cx="${x+ox}" cy="${y+.8+oy}" rx="2.4" ry="8.4" fill="${DK}"/><ellipse cx="${x+ox-3.2}" cy="${y-4.2+oy}" rx="3" ry="3.5" fill="${LW}"/><circle cx="${x+ox+3.6}" cy="${y+5.4+oy}" r="1.6" fill="${LW}"/>`+LID(x,y,d,3.6).replace(/l(-?[\d.]+) -4\.2/,'l$1 -7')},
sleepy:(x,y,d,k)=>{const h=k.half==null?-2:k.half;return E.anime(x,y,d,k)+`<path d="M${x-13} ${y-16} H${x+13} V${y+h} Q${x} ${y+h+6} ${x-13} ${y+h}Z" fill="${k.S}"/><path d="M${x-11.6} ${y+h} Q${x} ${y+h+6} ${x+11.6} ${y+h}" fill="none" stroke="${DK}" stroke-width="3.4" stroke-linecap="round"/><path d="M${x+d*11} ${y+h-1} l${d*4.6} -3" fill="none" stroke="${DK}" stroke-width="2.4" stroke-linecap="round"/>`},
dot:(x,y,d,k)=>`<ellipse cx="${x}" cy="${y}" rx="4.9" ry="6.6" fill="${DK}"/><circle cx="${x-1.5}" cy="${y-2.4}" r="1.9" fill="${LW}"/>`,
arc:(x,y,d,k)=>`<path d="M${x-9.4} ${y+3.4} Q${x} ${y-10} ${x+9.4} ${y+3.4}" fill="none" stroke="${DK}" stroke-width="3.8" stroke-linecap="round"/>`,
wink:(x,y,d,k)=>`<path d="M${x-9.4} ${y-1} Q${x} ${y+8.4} ${x+9.4} ${y-1}" fill="none" stroke="${DK}" stroke-width="3.8" stroke-linecap="round"/><path d="M${x+d*9} ${y-1} l${d*4.4} -3.2" fill="none" stroke="${DK}" stroke-width="2.6" stroke-linecap="round"/>`,
heart:(x,y,d,k)=>`<path d="M${x} ${y+11} C${x-18} ${y-2} ${x-9} ${y-16} ${x} ${y-6} C${x+9} ${y-16} ${x+18} ${y-2} ${x} ${y+11}Z" fill="#ff4f7b" stroke="#c9224f" stroke-width="1.4" stroke-linejoin="round"/><ellipse cx="${x-4.6}" cy="${y-5.4}" rx="2.8" ry="1.8" fill="${LW}" opacity=".9" transform="rotate(-32 ${x-4.6} ${y-5.4})"/>`,
starE:(x,y,d,k)=>`<ellipse cx="${x}" cy="${y}" rx="10.8" ry="12.4" fill="${LW}"/><ellipse cx="${x}" cy="${y+.6}" rx="9" ry="11.2" fill="url(#ir${k.u})"/>${star5(x,y+.6,8.6,3.6,'#ffd23f')}${star5(x-1.4,y-1.2,3.4,1.5,'#fff')}`+LID(x,y,d),
wide:(x,y,d,k)=>{const ox=(k.ox||0)*.5,oy=(k.oy||0)*.5;return`<circle cx="${x}" cy="${y}" r="11.8" fill="${LW}" stroke="${DK}" stroke-width="2"/><circle cx="${x+ox}" cy="${y+oy}" r="7.4" fill="url(#ir${k.u})"/><circle cx="${x+ox}" cy="${y+oy}" r="3.3" fill="${DK}"/><circle cx="${x+ox-2.4}" cy="${y+oy-3}" r="2.4" fill="${LW}"/>`},
sad:(x,y,d,k)=>E.anime(x,y,d,k)+`<path d="M${x-9} ${y+9.4} Q${x} ${y+14.6} ${x+9} ${y+9.4}" fill="none" stroke="#bfe6ff" stroke-width="2.2" opacity=".85" stroke-linecap="round"/>`,
angry:(x,y,d,k)=>{const xo=x+d*13,xi=x-d*13;return AN(x,y,d,k)+`<path d="M${xo} ${y-17} L${xi} ${y-17} L${xi} ${y-1}Z" fill="${k.S}"/><path d="M${x+d*12} ${y-10} L${x-d*12} ${y-1}" fill="none" stroke="${DK}" stroke-width="3.6" stroke-linecap="round"/>`}
};
const EYES={anime:'Аниме',disney:'Дисней',sparkle:'Жарқыл',glossy:'Мөлдір',cat:'Мысық',sleepy:'Ұйқышыл',dot:'Нүкте',happy:'Күлген'};
E.happy=E.arc;
const BROWST={soft:{o:2,i:1,c:-5},straight:{o:0,i:0,c:0},thick:{o:2,i:1,c:-5,w:5.8},arch:{o:3,i:1,c:-8}};
const BROWS={soft:'Жұмсақ',straight:'Түзу',thick:'Қалың',arch:'Иілген'};
const brw=(x,i,col,o)=>{o=o||{};const y=92,xo=x-i*11.5,xi=x+i*11.5,yo=y+(o.o==null?2:o.o),yi=y+(o.i==null?1:o.i),cy=y+(o.c==null?-5:o.c),cp=2*cy-(yo+yi)/2;return`<path d="M${xo} ${yo} Q${x} ${cp} ${xi} ${yi}" fill="none" stroke="${col}" stroke-width="${o.w||3.4}" stroke-linecap="round"/>`};
const NOSES={dot:'Түйме',line:'Сызық',none:'Жоқ'};
const nose=(st,S)=>{const d=sh(S,-.3);return st==='none'?'':st==='line'?`<path d="M118.4 125 Q120 128.6 122.4 126" fill="none" stroke="${d}" stroke-width="2.2" stroke-linecap="round"/>`:`<ellipse cx="120" cy="126.4" rx="2.6" ry="1.9" fill="${d}" opacity=".75"/>`};
const MOUTHS={smile:'Күлімсіреу',cat:'Мысық :3',open:'Ашық күлкі',pout:'Дөңгелек',tiny:'Кішкентай',smirk:'Қылмиыс',full:'Толық ерін'};
const mouth=(k,lc)=>{const dk='#7a1f2e',tg='#ff8a9a';switch(k){
 case'open':return`<path d="M108 135 Q120 139 132 135 Q131 152 120 152 Q109 152 108 135Z" fill="${dk}"/><ellipse cx="120" cy="147.4" rx="5.4" ry="3.2" fill="${tg}"/><path d="M108 135 Q120 139 132 135" fill="none" stroke="${lc}" stroke-width="2.6" stroke-linecap="round"/>`;
 case'laugh':return`<path d="M103 133 Q120 141 137 133 Q135 158 120 158 Q105 158 103 133Z" fill="${dk}"/><path d="M107 136 H133 Q132 142 120 142 Q108 142 107 136Z" fill="#fff"/><ellipse cx="120" cy="152" rx="6.6" ry="3.8" fill="${tg}"/><path d="M103 133 Q120 141 137 133" fill="none" stroke="${lc}" stroke-width="2.6" stroke-linecap="round"/>`;
 case'pout':return`<ellipse cx="120" cy="140" rx="5.4" ry="4.6" fill="${lc}"/><ellipse cx="119" cy="138.4" rx="2" ry="1.2" fill="#fff" opacity=".55"/>`;
 case'tiny':return`<path d="M114.4 138 Q120 142.6 125.6 138" fill="none" stroke="${lc}" stroke-width="3" stroke-linecap="round"/>`;
 case'cat':return`<path d="M109 136 Q114.6 144 120 137.4 Q125.4 144 131 136" fill="none" stroke="${lc}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
 case'full':return`<path d="M107 138 Q113.6 131.6 120 135 Q126.4 131.6 133 138 Q126.4 148 120 148 Q113.6 148 107 138Z" fill="${lc}"/><path d="M107 138 Q120 142 133 138" fill="none" stroke="${sh(lc,-.35)}" stroke-width="1.6"/><ellipse cx="120" cy="144" rx="5" ry="1.6" fill="#fff" opacity=".35"/>`;
 case'smirk':return`<path d="M110 139 Q122 144 133 134" fill="none" stroke="${lc}" stroke-width="3.4" stroke-linecap="round"/>`;
 case'sad':return`<path d="M110.6 145 Q120 136.6 129.4 145" fill="none" stroke="${lc}" stroke-width="3.4" stroke-linecap="round"/>`;
 case'wobble':return`<path d="M107 146 Q111.6 139 116 146 Q120 152 124 146 Q128.4 139 133 146" fill="none" stroke="${lc}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
 case'wow':return`<ellipse cx="120" cy="142" rx="5.8" ry="7.4" fill="${dk}"/><ellipse cx="120" cy="147" rx="3.4" ry="2.4" fill="${tg}"/><ellipse cx="120" cy="142" rx="5.8" ry="7.4" fill="none" stroke="${lc}" stroke-width="2.2"/>`;
 case'grit':return`<path d="M107 146 Q120 134 133 146 L129 150 Q120 143 111 150Z" fill="${dk}"/><path d="M110 145 L113 148 M116 142.4 L118 146 M124 142.4 L122 146 M130 145 L127 148" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M107 146 Q120 134 133 146" fill="none" stroke="${lc}" stroke-width="2.4" stroke-linecap="round"/>`;
 case'tongue':return`<path d="M107 135 Q120 141 133 135 Q131 150 120 150 Q109 150 107 135Z" fill="${dk}"/><path d="M113 144 Q120 162 127 144Z" fill="${tg}" stroke="#d45d70" stroke-width="1.2"/><path d="M120 146 V154" stroke="#d45d70" stroke-width="1.2"/><path d="M107 135 Q120 141 133 135" fill="none" stroke="${lc}" stroke-width="2.6" stroke-linecap="round"/>`;
 case'kiss':return`<ellipse cx="120" cy="141" rx="4.4" ry="3.8" fill="${lc}"/><path d="M115.6 141 Q120 143.4 124.4 141" fill="none" stroke="${sh(lc,-.4)}" stroke-width="1.2"/>`;
 case'flat':return`<path d="M112 142 L127 140" fill="none" stroke="${lc}" stroke-width="3.2" stroke-linecap="round"/>`;
 default:return`<path d="M109.6 136 Q120 146 130.4 136" fill="none" stroke="${lc}" stroke-width="3.6" stroke-linecap="round"/>`}};
const EMOS={neutral:'Қалыпты',joy:'Қуаныш',laugh:'Қарқылдау',wink:'Көз қысу',love:'Ғашық',wow:'Таңқалу',angry:'Ашу',sad:'Мұң',cry:'Жылау',sleepy:'Ұйқышыл',shy:'Ұялу',think:'Ойлану',excited:'Қуаныштан',silly:'Тіл шығару',kiss:'Сүйіс',cool:'Сенімді'};
const drop=(x,y,s)=>`<path d="M${x} ${y-7*s} Q${x+5*s} ${y+1*s} ${x} ${y+5*s} Q${x-5*s} ${y+1*s} ${x} ${y-7*s}Z" fill="#8fd3ff" stroke="#4aa8ff" stroke-width="1"/>`;
const spark=(x,y,r,f)=>`<g fill="${f||'#ffd23f'}">${st4(x,y,r)}</g>`;
function features(a,emo,ctx){const L=100,R=140,Y=112,S=ctx.S,bc=ctx.bcol,lc=ctx.lc,base=E[a.eyes]||E.anime,bs=BROWST[a.brow]||BROWST.soft;
 const ee=(fL,fR,o)=>fL(L,Y,-1,Object.assign({},ctx,o))+(fR||fL)(R,Y,1,Object.assign({},ctx,o));
 const B=(o1,o2)=>brw(L,1,bc,o1)+brw(R,-1,bc,o2||o1);
 let eyes,brows,mo,fx='',under='',bl=0;
 switch(emo){
 case'joy':eyes=ee(E.arc);brows=B({o:-1,i:-3,c:-8});mo=mouth('open',lc);bl=1;fx=spark(170,72,5)+spark(66,84,3.4,'#ff9fc8');break;
 case'laugh':eyes=ee(E.arc);brows=B({o:-1,i:-3,c:-8});mo=mouth('laugh',lc);bl=1;under=[L,R].map((x,j)=>{const d=j?1:-1;return drop(x+d*13,Y+8,.9)}).join('');break;
 case'wink':eyes=base(L,Y,-1,Object.assign({},ctx))+E.wink(R,Y,1,ctx);brows=brw(L,1,bc,{o:-1,i:-3,c:-8})+brw(R,-1,bc,{o:3,i:2,c:-3});mo=mouth('cat',lc);bl=1;fx=spark(172,86,4.4,'#ff9fc8')+spark(160,70,3);break;
 case'love':eyes=ee(E.heart);brows=B({o:0,i:-2,c:-7});mo=mouth('open',lc);bl=1;fx=heart(168,70,1,'#ff6f9c')+heart(182,92,.7,'#ff9fc8')+heart(60,76,.7,'#ff9fc8');break;
 case'wow':eyes=ee(E.wide);brows=B({o:-6,i:-7,c:-13});mo=mouth('wow',lc);fx=`<text x="170" y="76" font-size="26" font-weight="900" fill="#ffd23f" font-family="Arial Black,sans-serif" stroke="#c98f1c" stroke-width="1">!</text>`+drop(66,98,.8);break;
 case'angry':eyes=ee(E.angry);brows=B({o:-4,i:5,c:.5});mo=mouth('grit',lc);fx=`<g stroke="#e8303a" stroke-width="2.8" fill="none" stroke-linecap="round"><path d="M156 58 q5 1 4 7 M168 58 q-5 1 -4 7 M156 74 q5 -1 4 -7 M168 74 q-5 -1 -4 -7"/></g>`;break;
 case'sad':eyes=ee(E.sad);brows=B({o:3,i:-4,c:-.5});mo=mouth('sad',lc);under=`<path d="M${L-8} ${Y+14} Q${L-9} ${Y+22} ${L-8} ${Y+26} Q${L-3} ${Y+22} ${L-8} ${Y+14}Z" fill="#8fd3ff" stroke="#4aa8ff" stroke-width="1"/>`;break;
 case'cry':eyes=ee(E.wink);brows=B({o:3,i:-4,c:-.5});mo=mouth('wobble',lc);under=[L,R].map((x,j)=>{const d=j?1:-1;return`<path d="M${x+d*3} ${Y+4} Q${x+d*10} ${Y+20} ${x+d*5} ${Y+36} Q${x-d*1} ${Y+22} ${x-d*2} ${Y+8}Z" fill="#8fd3ff" stroke="#4aa8ff" stroke-width="1.2" opacity=".9"/><circle cx="${x+d*6}" cy="${Y+30}" r="2" fill="#fff" opacity=".7"/>`}).join('');bl=1;break;
 case'sleepy':eyes=ee(E.sleepy);brows=B({o:2,i:1,c:-3});mo=mouth('pout',lc).replace(/rx="5.4" ry="4.6"/,'rx="3.8" ry="3.4"');fx=`<g font-family="Arial Black,sans-serif" font-weight="900" fill="#6aa7ff"><text x="158" y="68" font-size="20">Z</text><text x="174" y="50" font-size="15">z</text><text x="186" y="36" font-size="11">z</text></g>`;break;
 case'shy':eyes=ee(base,null,{ox:-4,oy:3});brows=B({o:2,i:-2,c:-4});mo=mouth('tiny',lc);bl=2;fx=drop(168,86,1);break;
 case'think':eyes=ee(base,null,{ox:4,oy:-4});brows=brw(L,1,bc,{o:2,i:1,c:-4})+brw(R,-1,bc,{o:-5,i:-6,c:-10});mo=mouth('flat',lc);fx=`<text x="166" y="76" font-size="28" font-weight="900" fill="#ffd23f" font-family="Arial Black,sans-serif" stroke="#c98f1c" stroke-width="1">?</text>`;break;
 case'excited':eyes=ee(E.starE);brows=B({o:-2,i:-4,c:-9});mo=mouth('open',lc);bl=1;fx=spark(60,76,5)+spark(178,70,6)+spark(172,150,4,'#ff9fc8')+spark(66,148,3);break;
 case'silly':eyes=base(L,Y,-1,ctx)+E.arc(R,Y,1,ctx);brows=brw(L,1,bc,{o:-1,i:-3,c:-8})+brw(R,-1,bc,{o:1,i:-1,c:-5});mo=mouth('tongue',lc);bl=1;break;
 case'kiss':eyes=base(L,Y,-1,ctx)+E.wink(R,Y,1,ctx);brows=B({o:0,i:-2,c:-7});mo=mouth('kiss',lc);bl=1;fx=heart(160,128,1,'#ff6f9c')+heart(174,112,.6,'#ff9fc8');break;
 case'cool':eyes=ee(E.sleepy,null,{half:-5});brows=brw(L,1,bc,{o:2,i:1,c:-4})+brw(R,-1,bc,{o:-3,i:-5,c:-9});mo=mouth('smirk',lc);fx=spark(170,76,5,'#fff')+spark(64,92,3,'#9fd1ff');break;
 default:eyes=ee(base);brows=B(bs);mo=mouth(a.mouth,lc)}
 return{face:under+eyes+brows+mo,fx,bl}}

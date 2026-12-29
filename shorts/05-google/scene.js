// The stack of bills is to scale with the plane: $20B in $100 bills is about 71,700 feet, planes cruise near 36,000.
const AX=800,H=7000,TOP=GY-344,DX=[262,540,818],DN=['Google','Bing','DuckDuckGo'];
const sky=()=>M('sky',()=>{S(1);const w=(y,c,a,k,to,st)=>{let p=[[-3400,to]];for(let x=-3400;x<=4500;x+=st)p.push([x,y+Math.sin(x/(st*2.1)+k)*a+jt(a*.1+3)]);p.push([4500,to]);return poly(p,c)};let b=cr(-3400,-9000,7900,7600,C.pl,9,'')+w(-4700,C.p2,130,1,700,300)+w(-3000,'#a63f64',130,2,700,300)+w(-1500,C.b3,110,0,700,300)+w(-350,C.bg,90,3,1300,300);
 for(let i=0;i<46;i++)b+=G(blob(0,0,16+rnd(i)*20,C.wh,''),-3000+rnd(i+20)*7000,-8300+rnd(i+70)*3100);return b+w(620,C.b2,60,0,1300,90)});
const land=()=>M('land',()=>{S(2);const w=(y,c,a,k)=>{let p=[[-3400,9000]];for(let x=-3400;x<=4500;x+=90)p.push([x,y+Math.sin(x/190+k)*a+jt(6)]);p.push([4500,9000]);return poly(p,c)};return w(GY,C.b3,3,2)+w(1690,'#c24f72',26,1)+w(2130,'#a63f64',26,3)});
const lens=()=>`<circle r="13" fill="none" stroke="${C.pl}" stroke-width="7"/><path d="M10 10L22 22" stroke="${C.pl}" stroke-width="8" stroke-linecap="round"/>`;
const sbox=(x='')=>M('sbox'+x,()=>{S(20);return cr(-125,-33,250,66,C.wh,3,'s2')+G(lens(),-94,-4,.9)+(x?T(22,12,38,x,C.pl):'')});
const phone=()=>M('phone',()=>{S(21);return cr(-150,-312,300,624,C.pl,5)+cr(-134,-294,268,588,C.b2,4,'')+cr(-42,-284,84,20,C.pl,4,'')});
const shoe=c=>M('shoe'+c,()=>{S(22);return poly([[-52,-40],[-20,-44],[-4,-20],[42,-6],[56,18],[-54,18]],c,'')+cr(-56,16,114,12,C.pl,2,'')+cr(-16,-28,18,6,C.wh,1,'')+cr(-6,-16,18,6,C.wh,1,'')});
const ad=(c,i,on=1)=>M('ad'+i+on,()=>{S(30+i);return cr(-122,-58,244,116,C.wh,4,'s2')+(on?G(shoe(c),-38,6,1)+cr(48,-46,62,40,C.gd,2,'')+T(79,-16,31,'ad',C.pl)+cr(44,12,64,10,C.b2,1,'')+cr(44,30,44,10,C.b2,1,''):cr(-96,-30,190,14,C.b2,1,'')+cr(-96,0,150,14,C.b2,1,'')+cr(-96,28,170,14,C.b2,1,''))});
const pick=l=>M('pk'+l,()=>G(phone()+T(0,-196,l.length>7?40:62,l,C.wh)+G(sbox(),0,-130)+cr(-110,-70,220,90,C.wh,4,'s2')+cr(-110,40,220,90,C.wh,4,'s2')+cr(-110,150,220,90,C.wh,4,'s2'),0,-312));
const door=(i,open=1)=>M('door'+i+open,()=>{S(110+i);return cr(-118,-430,236,436,[C.tm,C.mt,C.gd][i],5,'s2')+cr(-86,-320,172,326,C.pl,4,'')+cr(-108,-416,216,76,C.wh,4,'s2')+T(0,-364,[50,56,33][i],DN[i],C.pl)});
const plank=i=>M('plank'+i,()=>{S(125+i);return cr(-128,-26,256,52,'#c98d5e',4,'s2')+blob(-104,0,7,C.pl,'')+blob(104,0,7,C.pl,'')});
const web=()=>M('web',()=>{let b='';const o=[125,0],R=[-250,-205,-158,-112,-62,-14].map((d,i)=>[-250+i*50,[8,70,134,190,226,236][i]]);R.forEach(p=>b+=`<path d="M${o[0]} ${o[1]}L${p[0]+125} ${p[1]}"/>`);[.25,.45,.65,.85].forEach(k=>{b+=`<path d="M${R.map(p=>`${lp(o[0],p[0]+125,k)} ${lp(o[1],p[1],k)}`).join('L')}"/>`});return`<g stroke="${C.p2}" stroke-width="3" fill="none" stroke-linecap="round">${b}</g>`});
const spider=()=>M('spider',()=>{S(97);let b='';for(const d of[-1,1])for(let i=0;i<4;i++)b+=`<path d="M0 0L${d*22} ${-16+i*8}L${d*32} ${-4+i*11}" stroke="${C.pl}" stroke-width="4" fill="none"/>`;return b+blob(0,0,17,C.pl,'')+'<circle cx="-6" cy="3" r="4" fill="#fff"/><circle cx="6" cy="3" r="4" fill="#fff"/>'});
const bills=()=>M('bills',()=>{let b='';for(let i=0;i<58;i++){S(500+i);const y=TOP-(i+1)*(H-344)/58;b+=cr(AX-92+jt(6),y,184,(H-344)/58+3,i%2?C.mt:'#7cc7b1',5,i%4?'':'s2')+cr(AX-20+jt(5),y+5,40,(H-344)/58-8,i%2?C.gd:C.wh,3,'')}return b});
const plane=()=>M('plane',()=>{S(80);let b=poly([[-520,-250],[-400,-250],[-270,-50],[-460,-40]],C.tm)+poly([[-500,-60],[380,-70],[500,-30],[540,20],[480,60],[-380,70],[-520,0]],C.wh)+poly([[-40,20],[110,20],[-130,250],[-220,250]],C.tm);for(let i=0;i<8;i++)b+=cr(-260+i*76,-36,36,40,C.pl,3,'');return b+cr(400,-36,64,40,C.pl,4,'')});
const cloud=k=>M('cloud'+k,()=>{S(85+k);return blob(-220,30,150,C.wh,'')+blob(0,-40,220,C.wh)+blob(230,30,170,C.wh,'')});
const front=d=>{S(40);let b=poly(flat(d,zig()),C.mt);S(41);for(let r=0;r<3;r++)for(let c=0;c<2;c++){const x=(d<0?100:610)+c*180,y=520+r*170;b+=cr(x,y,150,120,C.wh,4,'s2')+cr(x+12,y+12,126,96,(r+c)%2?C.pl:C.p2,3,'')+((r*2+c+(d<0?0:1))%3==0?G(sbox(),x+75,y+60,.4):'')}
 return b+(d<0?cr(392,1020,142,240,C.pl,4,'s2')+cr(500,1120,14,60,C.gd,2,''):cr(547,1020,142,240,C.pl,4,'s2')+cr(566,1120,14,60,C.gd,2,''))};
const GO=(k=1)=>G(office('Google',C.tm,300,300),285,GY,k),AP=(k=1)=>G(office('Apple',C.p2,300,300),AX,GY,k);
const card=(w,h)=>M('cd'+w+h,()=>{S(70);return cr(-w/2,-h/2,w,h,C.pl,7)});
const F1=s('wants')-.35,F2=s('picks')-.35,F3=s('pays')-.4,F4=s('cut36')-.3,F5=s('twenty')-.35,A0=W('twenty',.42),A1=e('twenty')+.05,HB=e('twenty')+.75,F6=s('whymuch')-.02,F7=s('judge')-.4,F8=s('out')+.5,F9=s('so')-.35,F10=s('better')-.25;
function search(t){// the results are ads, and companies pay for them
 const f=s('firms'),ty=['','sh','shoes'][Math.min(2,Math.floor(Math.max(0,t-s('ads')-.1)/.2))];
 let q=phone()+T(0,-206,62,'Google',C.wh)+G(sbox(ty),0,-140,1.02);
 for(let i=0;i<3;i++){const a=back(P(t,s('ads')+.65+i*.08,.3)),u=W('ads',.8)+i*.16,x=flip(t,u);if(a>0)q+=G(ad([C.tm,C.mt,C.gd][i],i,t>u+.18?1:0),0,-32+i*128,a*x,0,a)}
 let b=G(q,540,GY-398,1.26);
 const k=on(t,f-.15);b+=G(office('shoe store',C.mt,196,250),222,GY,k)+G(office('Google',C.tm,196,250),858,GY,back(P(t,f+.1,.35)));
 return b+fly(t,f+.3,7,.17,.6,[222,1000],[480,900],150)+fly(t,f+.85,7,.17,.6,[600,900],[858,1000],150)}
function crowdIn(t){let b=G(door(0),540,GY,1.5,Math.sin(t*3)*.6);const a=F1+.35;const ps=[];
 for(let i=0;i<20;i++){const d=i%2?1:-1,q=P(t,a+Math.floor(i/2)*.23+rnd(i)*.1,1.5);if(q<=0||q>=1)continue;ps.push([i%3,G(person(CC[i%5],i)+cr(24,-86,26,44,C.pl,2,'')+cr(27,-81,20,32,C.gd,1,''),540+d*(1-q)*640,GY-2+(i%3)*26*(1-q)-Math.abs(Math.sin(t*15+i))*18,1.55*Math.min(1,(1-q)*8),Math.sin(t*15+i)*7)])}
 return b+ps.sort((x,y)=>x[0]-y[0]).map(p=>p[1]).join('')}
function setting(t){// Apple picks one. Nobody touches it, so a spider moves in
 const rows=[[s('picks')+.2,2],[W('picks',.32),1],[W('picks',.6),0]],r=at3(t,[[0,2],...rows]),pr=rows.reduce((y,[a,v],i)=>i?lp(y,v,io(P(t,a-.05,.3))):y,2),set0=t>W('picks',.6)+.35,wb=out(P(t,s('never')+.1,.7)),sp=out(P(t,s('never')+.4,.7));
 let q=phone()+T(0,-206,set0?62:50,set0?'Google':'Search',C.wh)+G(sbox(),0,-140,1.02)+M('list',()=>{S(90);let b=cr(-125,-96,250,250,C.wh,4,'s2');for(let i=1;i<3;i++)b+=cr(-108,-94+i*80,216,3,C.b2,1,'');return b});
 DN.forEach((l,i)=>{const y=-54+i*80;q+=G(`<circle r="13" fill="${C.b2}"/>`+(r[1]==i?`<circle r="15" fill="${C.tm}"/><path d="M-7 0l5 6l9 -12" stroke="${C.wh}" stroke-width="4" fill="none"/>`:''),-94,y)+T(-66,y+11,31,l,C.pl,'start')});
 if(wb>0)q+=`<clipPath id="wb"><circle cx="125" cy="0" r="${360*wb}"/></clipPath>`+G(`<g clip-path="url(#wb)">${web()}</g>`,0,-96)+`<path d="M66 -96V${lp(-96,72,sp)}" stroke="${C.p2}" stroke-width="3"/>`+(sp>0?G(spider(),66,lp(-96,72,sp)+(sp>=1?Math.sin(t*3)*4:0),1.2,Math.sin(t*5)*6):'');
 const k=on(t,s('picks')+.05,s('never')-.1);
 return G(q,590,GY-398,1.26)+(k>0?G(M('point',()=>{S(120);return poly([[120,-30],[176,0],[120,32]],C.pl)+cr(-125,-62,255,124,C.pl,5,'s2')+T(0,-6,50,'Apple',C.gd)+T(0,42,42,'picks',C.wh)}),258+Math.sin(t*6)*6,GY-398+(-54+pr*80)*1.26,k):'')}
function deal(t){const p=s('pays'),q=s('part'),k=on(t,W('pays',.62)),a=on(t,q-.15);
 let b=GO()+AP()+(k>0?G(pick('Google'),AX,GY-350,k*.56,Math.sin(t*2)*1.5):'')+[0,1].map(i=>G(ad([C.tm,C.mt][i],i),285,590+i*135,a)).join('');
 return b+fly(t,p+.1,9,.17,.7,[300,960],[AX-20,1000],170)+fly(t,q+.1,8,.16,.5,[285,690],[285,940],0)+fly(t,q+.6,5,.26,.75,[310,960],[AX-20,1000],170)}
// 100 coins become 64 (8 by 8) and 36 (6 by 6). g: how far the split has got. fall: when Google's coins start to drop
const split=(t,a,g,o={})=>pile(t,a,100,10,46,21,(i,c,w)=>{const x0=540+(c-4.5)*46,y0=770+(w-4.5)*46,m=i<64,j=m?i:i-64,n=m?8:6,x1=(m?372:AX)+(j%n-(n-1)/2)*46,y1=(m?770:816)+(Math.floor(j/n)-(n-1)/2)*46,q=io(cl(g*1.35-rnd(i)*.35));let x=lp(x0,x1,q),y=lp(y0,y1,q)-Math.sin(q*Math.PI)*60*rnd(i+4),k=1;
 if(o.fall&&t>o.fall&&m&&i%8!=3||0){const u=t-o.fall-rnd(i+2)*1.1;if(u>0){x+=(rnd(i+7)-.5)*500*u;y+=-260*u+1500*u*u;if(y>GY-10)k=0}}if(!m&&o.gone)k=0;return[x-(c-4.5)*46,y-(w-4.5)*46,k]});
function share(t){const m=W('cut36',.62),g=P(t,m,.6);return G(card(480,480),lp(540,372,io(g)),770,1,-1)+G(card(330,330),AX,816,io(P(t,m,.4)),1)+split(t,F4+.25,g)+tag('$100',540,1090,on(t,F4+.5,m-.1),240,90,C.wh,C.tm)+tag('Google',372,1078,on(t,m+.45),300,72,C.tm,C.wh)+tag('Apple $36',790,1078,on(t,m+.6),300,62,C.p2,C.gd)}
function keep(t){const f=W('lose',.45),fl=W('lose',.2);return G(card(480,480),372,770,1,-1)+split(t,F6+.1,1,{gone:1,fall:f})+tag('$64',372,1086,on(t,W('keeps',.6),f+.2)*(1+.08*Math.sin(P(t,e('keeps')-.2,.4)*Math.PI)),240,100,C.wh,C.tm)+G(pick(t>fl+.18?'Bing':'Google'),AX,GY,1.02*flip(t,fl),0,1.02)}
function court(t){const h=W('judge',.7);return gavel(t,W('judge',.35),h,540,GY,1.3)+G(guy(C.pl,2,t>h?'o':'flat'),240,GY,1.15)+stamp('AGAINST THE LAW',on(t,h,1e9,.25),540,620,-4,720,76)+tag('Google',240,775,on(t,s('judge')+.3),240,62,C.tm,C.wh)}
function doors(t){const bk=s('free')+.55,ps=[];let b=DX.map((x,i)=>G(door(i),x,GY,1.06)).join('');
 [1,2].forEach(i=>[0,1,2].forEach(j=>{const a=W('out',.5)+i*.18+j*.13,q=P(t,a,.18),f=t-bk-(i-1)*.3-j*.12;if(q<=0)return;const y=[990,1085,1180][j];b+=G(plank(j),DX[i]+(f>0?(j-1)*220*f:0),y-(1-q)*400+(f>0?-200*f+1700*f*f:0),f>.75?0:lp(1.6,1,q),[-13,9,-7][j]+(f>0?f*190*(j-1||1):0))}));
 b+=G(M('aptag',()=>{S(130);return cr(-170,-62,340,124,C.p2,6)+T(0,28,84,'Apple',C.wh)}),540,610,on(t,s('still')-.15))+fly(t,s('still')+.15,8,.15,.6,[262,880],[500,620],110);
 b+=['','',''].map((_,i)=>i&&t>bk+.9?tag('open',DX[i],1000,on(t,bk+.9+i*.12),170,62,C.wh,C.tm):'').join('');
 for(let i=0;i<9;i++){const home=[190,240,300,350,410,215,270,330,385][i],m=P(t,bk+.7+(i%3)*.2,.9),go=i>5?DX[i%2+1]+(i-7)*26:home,x=lp(home,go,io(m)),mv=m>0&&m<1&&i>5;ps.push(G(person(CC[i%5],i),x,GY+6+(i%2)*40-(mv?Math.abs(Math.sin(t*15))*20:0),1.2*on(t,F8+.3+i*.05,F9-.05)))}
 return[b,ps.join('')]}
function both(t){return G(card(400,440),320,800,1,-1.5)+G(card(400,440),770,800,1,1.5)+pile(t,F10+.35,64,8,46,21,()=>[320,800,1]).replace(/^/,'')+tag('keep $64',330,1086,on(t,W('better',.2)),320,82,C.mt,C.pl)+tag('lose $100',765,1086,on(t,W('better',.62)),340,82,C.tm,C.wh)
 +pile(t,F10+.35,100,10,36,16,(i)=>{const u=t-W('better',.62)-rnd(i)*.7;let y=800,x=770,k=1;if(u>0){x+=(rnd(i+5)-.5)*420*u;y+=-240*u+1500*u*u;if(y+(Math.floor(i/10)-4.5)*36>GY-10)k=0}return[x,y,k]})+tag('pays Apple',320,545,on(t,W('better',.08)),340,62,C.wh,C.pl)+tag('doesn’t pay',770,545,on(t,W('better',.5)),340,62,C.wh,C.pl)}
const near=(t,a,b)=>t>a-.05&&t<b+.1,grow=t=>(H-344)*io(P(t,A0,A1-A0))*(1-io(P(t,HB,.5)));
film({sign:'SEARCH',signW:560,front,sky,ground:land,room:()=>roomBox(C.p2,C.tm),hookY:850,hook:()=>G(phone()+G(sbox('$?'),0,-60,1.02)+[C.tm,C.mt].map((c,i)=>G(ad(c,i),0,70+i*130,1)).join(''),0,0,1.42,-3),
 cam:[[0,540,GY,1],[A0,540,GY,1],[A1,540,1318,.158],[HB,540,1318,.158],[HB+.8,540,GY,1],[99,540,GY,1]],
 body:t=>{const x=(a,b,f)=>near(t,a,b)?set(t,a,b-.25,f):'';let b='';
  if(t>A0&&t<HB+.9)b+='';
  return b+x(s('ads')-1,F1,()=>search(t))+x(F1,F2,()=>crowdIn(t))+x(F2,F3,()=>setting(t))+x(F3,F4,()=>deal(t))+x(F4,F5,()=>share(t))+x(F5,F6+.15,()=>GO()+AP()+(t<A0+.3?fly(t,F5+.4,9,.12,.6,[300,960],[AX-20,1000],190):''))+x(F6,F7,()=>keep(t))+x(F7,F8,()=>court(t))+x(F8,F9,()=>doors(t)[0])+x(F9,F10,()=>GO()+AP()+fly(t,s('so')+.05,10,.13,.65,[300,960],[AX-20,1000],190))+x(F10,1e4,()=>both(t))},
 over:t=>{let b='';if(t>F8&&t<F9+.2)b+=doors(t)[1];if(t>A0-.05&&t<HB+.9){[[-1700,-900,1.3,0],[2300,-1700,1.5,1],[-1300,-2300,1,2]].forEach(([x,y,k,i])=>b+=G(cloud(i),x+(t-A0)*70,y,k*P(t,A0+.2,.3)*(1-P(t,HB+.1,.3))));b+=G(plane(),lp(-2300,2700,P(t,W('twenty',.55),HB+.4-W('twenty',.55))),GY-H*.5+Math.sin(t*4)*30,1.35,-2);const h=grow(t);if(h>1)b+=`<clipPath id="gw"><rect x="${AX-140}" y="${TOP-h}" width="280" height="${h}"/></clipPath><g clip-path="url(#gw)">${G(bills(),0,h<H-345?H-344-h:0)}</g>`}return b},
 ui:t=>{const far=1-P(t,HB-.05,.2);return tag('$20 billion',300,250,back(P(t,W('twenty',.7),.35))*far,430,84,C.wh,C.tm)+tag('planes',890,765,back(P(t,e('twenty')+.05,.3))*far,220,58,C.wh,C.pl)},
 ink:t=>t>A0+.4&&t<HB+.4?C.wh:C.pl,
 foot:[[0],[s('cut36')-.2,'For searches in Safari, the iPhone’s browser. This is ad money,','before Google’s own costs.'],[s('twenty')-.2,'2022, from US court documents. Stack of $100 bills, to scale','with how high planes fly. Building not to scale.'],[F6,'Ad money from Safari searches, before Google’s own costs.'],[s('lose')-.1,'Google’s own 2020 estimate: without this spot, it would lose','60 to 80% of its searches on Apple devices.'],[s('judge')-.1,'US v. Google, August 2024. Google has appealed.'],[s('still')-.1,'September 2025 court order. Both sides have appealed.'],[F10,'Ad money from Safari searches, before Google’s own costs.']]});

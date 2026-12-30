// Plum is ink. Tomato is the $90 printer and its cartridge, mint is the $260 printer and its bottle.
// Page stacks are to scale: one slab is 120 pages, so the bottle's stack is 50 slabs.
const drop=(r=20,c=C.pl)=>M('drop'+r+c,()=>{S(20);return poly([[0,-1.6],[.5,-.6],[.95,.15],[.75,.85],[0,1.1],[-.75,.85],[-.95,.15],[-.5,-.6]].map(p=>[p[0]*r,p[1]*r]),c,'s2')});
const chipBit=()=>M('chipBit',()=>{S(24);let b=cr(-20,-30,40,60,C.mt,2,'s2');for(let i=0;i<6;i++)b+=cr(-13+(i%2)*15,-23+Math.floor(i/2)*17,11,11,C.pl,1,'');return b});
const cartBody=()=>M('cartBody',()=>{S(21);return poly([[-98,-214],[62,-220],[99,-184],[98,-58],[42,-50],[40,0],[-62,2],[-62,-50],[-98,-56]],C.pl)+cr(-60,-14,98,14,C.b2,2,'')+[0,1,2,3,4].map(i=>`<circle cx="${-46+i*18}" cy="-7" r="3.5" fill="${C.pl}"/>`).join('')});
const cartLabel=()=>M('cartLabel',()=>{S(22);return cr(-84,-198,122,122,C.tm,3,'s2')+T(-23,-116,76,'HP',C.wh)});
const cart=()=>M('cart',()=>cartBody()+cartLabel()+G(chipBit(),68,-128));
const otherCart=()=>M('ocart',()=>{S(23);return poly([[-98,-214],[62,-220],[99,-184],[98,-58],[42,-50],[40,0],[-62,2],[-62,-50],[-98,-56]],C.b3)+cr(-60,-14,98,14,C.pl,2,'')+cr(-84,-198,122,122,C.wh,3,'s2')+T(-23,-139,46,'other',C.pl)+T(-23,-94,46,'ink',C.pl)+`<rect x="50" y="-156" width="36" height="56" fill="none" stroke="${C.wh}" stroke-width="5" stroke-dasharray="9 8"/>`});
const bot=()=>M('bot',()=>{S(25);return poly([[-15,-212],[-8,-256],[9,-256],[16,-212]],C.p2,'s2')+cr(-30,-218,60,40,C.mt,3,'s2')+poly([[-64,0],[-66,-146],[-32,-186],[33,-186],[66,-146],[64,2]],C.pl)+cr(-51,-134,102,98,C.mt,3,'s2')+T(0,-61,66,'HP',C.pl)});
// printers, 340 and 400 wide. mid goes behind the body, so a cartridge can drop in. scr: '' ok no
const lines=(w,n,y0,g)=>[...Array(n)].map((_,i)=>`<rect x="${-w/2}" y="${y0+i*g}" width="${w*[1,.8,.92,.6][i%4]}" height="9" fill="${C.p2}"/>`).join('');
const mark=(o)=>o=='ok'?`<path d="M-15 0l10 11l20 -22" stroke="${C.pl}" stroke-width="8" fill="none"/>`:o=='no'?`<path d="M-12 -12l24 24m0 -24l-24 24" stroke="${C.wh}" stroke-width="8"/>`:'';
const prS=(mid='',scr='')=>M('prSb',()=>{S(30);return poly([[-120,-120],[-134,-236],[128,-240],[120,-120]],C.td)+poly([[-88,-120],[-94,-262],[90,-266],[88,-120]],'#ffd9e2','s2')})+mid+M('prS'+scr,()=>{S(31);return cr(-150,-24,300,24,C.pl,3,'')+cr(-170,-150,340,134,C.tm,5)+cr(-178,-166,356,32,C.td,4,'s2')+cr(-118,-88,190,24,C.pl,3,'')+cr(92,-116,62,54,scr=='no'?C.pl:C.mt,3,'')+G(mark(scr),123,-89)+T(-118,-36,34,'HP',C.wh,'start')});
const prB=(ink=1,mid='')=>M('prBb',()=>{S(32);return poly([[-128,-200],[-142,-306],[98,-310],[90,-200]],C.p2)+poly([[-98,-200],[-104,-330],[60,-334],[58,-200]],'#ffd9e2','s2')})+mid+M('prB',()=>{S(33);return cr(-180,-26,360,26,C.pl,3,'')+cr(-200,-206,400,190,C.mt,5)+cr(-208,-226,416,36,'#7cc7b1',4,'s2')+cr(-164,-116,190,28,C.pl,3,'')+T(-160,-44,42,'HP',C.pl,'start')+cr(62,-180,118,142,C.wh,3,'s2')})+`<rect x="74" y="${(-48-120*ink).toFixed(1)}" width="94" height="${(120*ink).toFixed(1)}" fill="${C.pl}"/>`;
const out1=(h,w=150)=>h<=0?'':`<clipPath id="pg${w}"><rect x="-200" y="0" width="400" height="400"/></clipPath><g clip-path="url(#pg${w})">${G(M('outp'+w,()=>{S(35);return cr(-w/2,-200,w,200,C.wh,2,'s2')+lines(w*.72,7,-176,24)}),0,h)}</g>`; // a printed page sliding out
const slab=(i,h,w=210)=>M('slab'+i%7+h+w,()=>{S(180+i%7);return cr(-w/2+jt(7),-h,w,h,i%2?C.wh:'#ffd9e2',Math.min(3,h/7),'s2')+(h>20?[.33,.67].map(q=>cr(-w/2+5,-h*q-1.5,w-10,3,C.p2,.6,'')).join(''):'')});
const stack=(n,h,w)=>{let b='';for(let i=0;i<Math.ceil(n-.01);i++)b+=G(slab(i,h,w),0,-h*i,1,0,Math.min(1,n-i));return b};
const bench=(y,x0=128,x1=952)=>M('bench'+y+x0,()=>{S(37);const n=Math.round((x1-x0)/275),g=(x1-x0)/n;let b=cr(x0,y+14,x1-x0,GY-y,C.p2,5);for(let i=0;i<n;i++)b+=cr(x0+i*g+16,y+52,g-32,GY-y-66,C.pl,4,'');return b+cr(x0-12,y,x1-x0+24,34,C.pl,4,'s2')});
const you=(m,x,k=1.1,a=0)=>G(guy(C.b2,0,m),x,GY,k,a)+tag('you',x,GY-438*k,1,110,58,C.wh,C.pl);
const line=(x0,y0,x1,y1,k)=>k<=0?'':`<path d="M${x0} ${y0}L${lp(x0,x1,k)} ${lp(y0,y1,k)}" stroke="${C.tm}" stroke-width="8" stroke-linecap="round"/><circle cx="${x0}" cy="${y0}" r="13" fill="${C.tm}"/>`;
// HP's money: seven places for coins. full(i) is the size of coin i, 0 leaves a hole
const TY=640,TX=i=>540+(i-3)*92,tray=(full,k=1,dx=0,miss=0)=>k<=0?'':G(M('tray',()=>{S(38);return cr(-352,-66,704,132,C.pl,6)})+[...Array(7)].map((_,i)=>`<circle cx="${(i-3)*92}" cy="0" r="35" fill="${miss?C.tm:C.p2}" ${miss?'':`stroke="${C.b3}" stroke-width="4" stroke-dasharray="9 9"`}/>`+G(coin(i,36),(i-3)*92,0,full(i))).join('')+tag('HP’s money',0,-88,1,300,56,C.tm,C.wh),540+dx,TY,k);
const front=d=>{S(40);let b=poly(flat(d,zig()),C.mt);S(41);
 b+=d<0?cr(100,520,240,300,C.wh,5)+cr(120,540,200,260,C.p2,4,''):cr(740,520,240,300,C.wh,5)+cr(760,540,200,260,C.p2,4,'');
 b+=d<0?G(prS(),220,770,.5):G(M('pgw',()=>{S(42);return cr(-55,-150,110,150,C.wh,3,'s2')+lines(78,5,-126,24)}),860,752,1.15,5);
 b+=d<0?G(drop(30,C.tm),160,900,1)+G(drop(30,C.wh),270,900,1):G(drop(30,C.wh),810,900,1)+G(drop(30,C.tm),920,900,1);
 return b+(d<0?cr(392,960,142,300,C.pl,4,'s2')+cr(500,1090,14,66,C.gd,2,''):cr(547,960,142,300,C.pl,4,'s2')+cr(566,1090,14,66,C.gd,2,''))};
const near=(t,a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.25,f):'';
const F1=s('two')-.3,F2=s('part')-.25,F3=s('boss')-.2,F4=s('rest')-.2,F5=s('why')-.3,F6=s('store')-.25,F7=s('pages')-.15,F8=s('other')-.35,F9=s('chip')-.15,F10=s('says')-.2,F11=s('end')-.45;
// 1. $24 of ink against $24 of ink
const SH=32,XL=290,XR=790,M0=s('bottle')-.15,UP0=W('bottle',.55),UP1=W('bottle',.9),HB=e('bottle')+.2;
const falling=(t,a,n,gap,x,y0,y1)=>{let b='';for(let i=0;i<n;i++){const q=P(t,a+i*gap,.42);if(q>0&&q<1)b+=G(M('pgf',()=>{S(43);return cr(-60,-40,120,80,C.wh,2,'s2')+lines(84,3,-24,20)}),x+Math.sin(q*6+i)*26,lp(y0,y1,q*q),Math.min(1,q*6),Math.sin(q*7+i*2)*16)}return b};
function small(t){const m=io(P(t,M0,.55)),a=s('cut')+1.05,pr=W('small',.62),n=P(t,pr+.35,1.1),x=lp(540-140*io(P(t,W('small',.38),.5)),XL,m),y=lp(985,GY-SH,m),k=lp(1.95,1.05,m)*back(P(t,a,.4));
 return G(stack(Math.max(n,.01),SH),x,GY,n>0?1:0)+falling(t,pr,11,.12,x-10,1000,GY-30)+G(cart(),x,y+(t>pr&&t<pr+1.5?Math.sin(t*30)*4:0),k)
 +tag('$24',lp(768,XL,m),lp(945,GY-SH-285,m),on(t,W('small',.47)),180,lp(130,84,m))+tag('120 pages',lp(715,535,m),lp(1210,1216,m),on(t,W('small',.8)),240,lp(76,58,m),C.p2,C.wh)}
function tower(t){const a=M0+.25,n=50*io(P(t,UP0,UP1-UP0)),dn=1-io(P(t,HB+.05,.45)),top=GY-SH*n*dn,q=P(t,a,.3);if(q<=0||dn<=0)return'';const hop=(1-q*q)*-900;
 return G(stack(n,SH),XR,GY,1,0,dn)+G(bot(),XR,top+hop,1.15*Math.min(1,dn*4),t>UP0&&t<UP1?Math.sin(t*13)*2.5:0)+tag('$24',XR,top-345,on(t,W('bottle',.42),HB),180,84)+tag('6,000 pages',370,GY-SH*50+170,on(t,W('bottle',.78),HB),560,140,C.p2,C.wh)}
// 2. each goes in its own printer
function two(t){const y=985,ci=W('two',.2),bi=W('two',.62),cy=lp(700,1010,P(t,ci,.35)**2),k1=on(t,F1+.3),lv=io(P(t,bi+.15,.9)),bt=io(P(t,bi-.15,.35))*(1-io(P(t,bi+1.1,.3)));
 let b=bench(y);
 b+=G(prS(P(t,ci,.35)<1?G(cart(),0,(cy-y)/1.12,k1*.95):''),322,y+(t>ci+.33&&t<ci+.5?5:0),1.12);
 b+=G(prB(.08+.85*lv),738,y,1.02*on(t,W('two',.4)));
 const kb=on(t,W('two',.47),bi+1.35);b+=G(G(bot(),0,125),738+36*bt,lp(570,606,bt),kb*.9,bt*142);
 if(bt>.9)for(let i=0;i<5;i++){const q=(t*2.6+i/5)%1;b+=G(drop(13),846,lp(705,775,q),1)}
 return b+tag('$90',322,1110,on(t,W('two',.28)),230,110,C.tm,C.wh)+tag('$260',738,1110,on(t,W('two',.76)),260,110,C.mt,C.pl)}
// 3. a cartridge is more than ink
function part(t){const g=io(P(t,W('part',.175),.5)),z=io(P(t,W('part',.74),.5)),ch=W('part',.37),sp=W('part',.56),bk=on(t,W('part',.76));let b='';
 const cx=lp(lp(290,400,g),300,z),cy=lp(lp(GY-8,1130,g),1170,z),ck=lp(lp(.95,2.55,g),1.55,z),u=(x,y)=>[cx+x*ck,cy+y*ck];
 if(g<1)b+=G(stack(1,8),290,GY,1-g)+G(G(stack(50,8),0,0)+G(bot(),0,-400,.95),770,GY,1,0,1-g)+tag('120 pages',290,960,on(t,F2+.35,W('part',.165)),230,54,C.p2,C.wh)+tag('6,000 pages',770,1050,on(t,F2+.45,W('part',.165)),250,54,C.p2,C.wh)+G(T(0,70,240,'?',C.tm),530,860,on(t,s('part')+.1,W('part',.165)),Math.sin(t*6)*5);
 if(t>sp){for(let i=0;i<14;i++){const q=(t*1.7+i/14)%1;const[x,y]=u(-46+(i%5)*18,4);b+=G(drop(9),x+(i%5-2)*18*q,y+q*lp(100,70,z),Math.min(1,q*5))}}
 b+=G(M('mat',()=>{S(44);return cr(-200,-16,400,18,C.b2,3,'s2')}),cx-12*ck,GY,on(t,sp-.1)*lp(1,.72,z));
 b+=G(cart(),cx,cy,ck);const c1=on(t,ch),c2=on(t,sp),[x1,y1]=u(68,-128),[x2,y2]=u(20,-10);
 b+=line(x1,y1,lp(800,415,z),lp(640,690,z),c1)+line(x2,y2,lp(790,440,z),lp(1010,1085,z),c2)+(c1>0?G(chipBit(),x1,y1,ck*(1+.3*Math.sin(Math.PI*P(t,ch,.5)))):'');
 b+=tag('chip',lp(800,415,z),lp(640,690,z),c1,190,lp(92,68,z),C.tm,C.wh)+tag('sprays ink',lp(785,430,z),lp(1010,1085,z),c2,300,lp(62,46,z),C.tm,C.wh);
 const lv=io(P(t,W('part',.84),1.1));if(bk>0){b+=G(M('tank',()=>{S(45);return cr(-130,-300,260,300,C.mt,5)+cr(-106,-318,212,292,C.wh,4,'')})+`<rect x="-94" y="${-38-lv*200}" width="188" height="${lv*200+6}" fill="${C.pl}"/>`,745,GY,bk);
  if(t>W('part',.82))for(let i=0;i<6;i++){const q=(t*2.2+i/6)%1;b+=G(drop(15),745,lp(850,1200-lv*190,q),1)}
  b+=G(G(bot(),0,128),745,690,bk*1.35,lp(0,180,io(P(t,W('part',.78),.35))))+tag('just ink',745,1110,on(t,W('part',.84)),260,72,C.mt,C.pl)}
 return b}
// 4. money leaves HP with each printer, and comes in with the ink
function boss(t){const d=W('boss',.33),lo=W('boss',.52),mk=W('boss',.74);let b=G(office('HP',C.p2,360,470),540,GY,on(t,F3+.05));
 if(t<d)b+=[0,1,2,3,4].map(i=>G(coin(i,44),540+(i-2)*105,585-Math.abs(Math.sin(t*3.4+i*.7))*34,on(t,s('boss')+.25+i*.12,d-.2))).join('');
 const m=t>mk?'happy':t>lo+.3?'sad':t>d+.3?'o':'flat';
 b+=G(guy(C.wh,2,m),540,GY+6,on(t,d-.05)*.92,Math.sin(t*4)*1.2)+tag('HP’s boss',540,GY-72,on(t,d+.2),240,52,C.pl,C.gd)+tag('2024',540,556,on(t,W('boss',.36)),210,82,C.wh,C.tm);
 b+=G(prS(),246,GY,on(t,lo)*.76)+G(cart(),838,GY,on(t,mk-.1)*.72)+G(bot(),908,GY+4,on(t,mk+.2)*.6);
 b+=fly(t,lo+.45,13,.11,.8,[420,930],[246,1110],170,30)+fly(t,mk+.4,18,.12,.8,[838,1090],[640,900],190,30);
 return b+tag('loses money',264,665,on(t,W('boss',.56)),280,50,C.tm,C.wh)+tag('makes money',806,665,on(t,W('boss',.75)),280,46,C.mt,C.pl)}
// 5. the cheap printer leaves holes in HP's money, and ink fills them
const LEFT=2; // coins still there after a cheap printer. Not a measured number
function rest(t){const g=s('rest')+.1,r=W('rest',.5),st=(e('rest')-r)/5.2;
 let b=tray(i=>i<LEFT?1:t<g+(6-i)*.09?1:back(P(t,r+(i-LEFT)*st+.55,.2)));
 b+=you(t>r-.3?'happy':'flat',222)+G(prS(),540,GY,1.02*on(t,F4+.15))+tag('$90',588,GY-50,on(t,W('rest',.3)),190,78,C.wh,C.tm);
 for(let i=6;i>=LEFT;i--)b+=fly(t,g+(6-i)*.09,1,1,.6,[TX(i),TY],[540,1080],60,36);
 for(let i=0;i<5;i++)b+=G(cart(),[782,896,782,896,840][i],GY-Math.floor(i/2)*132,on(t,r+i*st)*.55)+fly(t,r+i*st+.02,1,1,.56,[330,1060],[TX(i+LEFT),TY],70,36);
 return b}
// 6. a dearer printer brings most of it up front
function why(t){const q=W('why',.12),d=W('why',.3),u=W('why',.56),l=W('why',.82),big=t>d+.18,fl=flip(t,d);
 let b=tray(i=>i<LEFT?1:i<6?back(P(t,u+(i-LEFT)*.16+.6,.2)):back(P(t,l+.95,.2)));
 b+=you(t>u-.1?'happy':t<d?'o':'flat',222)+G(big?prB(lp(.12,.95,io(P(t,l+.3,.6)))):prS(),570,GY,fl*(big?.98:1.1),0,big?.98:1.1);
 const pl=big?'$260':t>q+.18?'$?':'$90';b+=G(tag(pl,0,0,1,big?210:170,big?88:92,C.wh,big?C.pl:C.tm),big?505:620,GY-(big?62:54),(big?back(P(t,W('why',.4),.3)):1)*flip(t,q));
 if(t<d)b+=G(M('arr',()=>{S(46);return poly([[0,-90],[62,-14],[26,-16],[24,60],[-24,60],[-26,-16],[-62,-12]],C.tm)}),838,1090-Math.abs(Math.sin(t*5))*36,on(t,q,d-.3)*1.5);
 for(let i=0;i<4;i++)b+=fly(t,u+i*.16,1,1,.62,[330,1060],[TX(i+LEFT),TY],70,36);
 return b+G(bot(),872,GY,on(t,l-.1)*1.05)+fly(t,l+.35,1,1,.62,[872,960],[TX(6),TY],90,36)}
// 7. the price tag shows the printer, not the ink behind the doors. 9 cartridges or 1 bottle print about 1,000 pages
function store(t){const o=io(P(t,W('store',.63),.45)),lk=W('store',.24),y=880,hop=Math.sin(Math.PI*P(t,lk,.4))*46;
 let b=M('shop',()=>{S(50);return cr(318,y+14,642,GY-y,C.p2,5)+cr(340,985,286,262,C.wh,3,'')+cr(652,985,286,262,C.wh,3,'')});
 for(let i=0;i<9;i++)b+=G(cart(),410+(i%3)*85,1072+Math.floor(i/3)*84,.35);b+=G(bot(),795,1240,.88);
 const dr=(x,w,c)=>G(M('dr'+x,()=>{S(51+x);return cr(0,0,290,266,c,4,'s2')+T(145,120,72,'ink',C.wh)+T(145,205,84,'$?',C.gd)}),x,983,lp(1,.1,o),0,1);
 b+=dr(338,286,C.pl)+dr(650,286,C.pl)+M('shtop',()=>{S(52);return cr(306,y,666,36,C.pl,4,'s2')});
 b+=G(prS(),482,y-hop,.86)+G(prB(.9),796,y,.72);
 return b+tag('$90',482,936,(1+.35*Math.sin(Math.PI*P(t,lk,.5)))*on(t,F6+.4),170,78,C.tm,C.wh)+tag('$260',796,936,on(t,F6+.5),180,70,C.mt,C.pl)+you(t>lk-.1?'happy':'flat',212,1.08)+tag('cheaper!',482,585,on(t,W('store',.33)),260,68,C.wh,C.tm)}
// 8. $10 is one slab. The regular price plus the ink, page by page
const D10=11.5,money$=n=>{let b='';for(let i=0;i<n;i++)b+=G(M('g$'+i%6,()=>{S(190+i%6);return cr(-100+jt(6),-D10,200,D10+1,i%2?C.gd:C.g2,1.5,'')}),0,-D10*i);return b};
const inkS=h=>{let b='';for(let i=0;i*D10<h;i++)b+=G(M('i$'+i%6,()=>{S(200+i%6);return cr(-100+jt(6),-D10,200,D10+1,i%2?C.pl:C.p2,1.5,'')}),0,-D10*i,1,0,Math.min(1,(h-i*D10)/D10));return b};
function pages(t){const n=1000*P(t,W('pages',.14),W('pages',.5)-W('pages',.14))+1000*io(P(t,W('pages',.64),W('pages',.88)-W('pages',.64))),cL=.174*n/10*D10,cR=.004*n/10*D10,gL=9*D10,gR=26*D10,yL=GY-gL-cL,yR=GY-gR-cR,sw=W('pages',.58);
 const r=Math.round(n/50)*50,txt=r>=1000?Math.floor(r/1000)+','+String(r%1000).padStart(3,'0'):''+r;
 let b=G(money$(9),270,GY)+G(inkS(cL),270,GY-gL)+G(money$(26),800,GY)+G(inkS(cR),800,GY-gR)+G(prS(),270,yL,.72)+G(prB(.9),800,yR,.68);
 b+=G(M('cnt',()=>{S(53);return cr(-122,-300,244,300,C.wh,5)+lines(170,2,-272,24)+lines(170,2,-54,24)+cr(-122,-216,244,148,C.b2,3,'')})+T(0,-138,78,txt,C.pl)+T(0,-88,50,'pages',C.pl),535,GY,on(t,F7+.25));
 b+=tag('$90',270,GY-gL/2,1,150,64,C.wh,C.tm)+tag('$260',800,GY-gR/2,1,170,70,C.wh,C.pl)+tag('+ ink',270,yL+cL/2,on(t,W('pages',.3)),130,56,C.pl,C.gd);
 return b+tag('cheaper',288,yL-245,on(t,W('pages',.05),sw-.1),240,66,C.mt,C.pl)+tag('costs less',785,yR-280,on(t,W('pages',.78)),290,60,C.mt,C.pl)}
// 9. another company's ink: the coins go past HP
function other(t){const b0=W('other',.2),pay=W('other',.24),no=W('other',.66),miss=t>no&&(t>no+.9||Math.floor((t-no)*5)%2==0);
 let b=tray(i=>i<LEFT?1:0,1,t>no&&t<no+.7?Math.sin(t*40)*9:0,miss);const ci=W('other',.56),q=P(t,ci,.32),jx=io(P(t,ci-.35,.35));
 b+=you('happy',206)+G(office('other ink',C.b3,230,300),822,GY,on(t,F8+.35));
 b+=G(prS(q<1&&t>b0?G(otherCart(),lp(312,0,jx),lp(lp(-338,-230,jx),30,q*q),on(t,b0)*.92):''),500,GY,1);
 b+=tag('$90',546,GY-50,1,180,76,C.wh,C.tm);
 return b+fly(t,pay,7,.14,.8,[320,1060],[800,1130],170,34)}
// 10. the printer looks for the chip
function chips(t){const y=GY-6,k=1.72,a=s('chip')+.1,lens=W('chip',.3),i1=W('chip',.46),i2=W('chip',.66),rj=W('chip',.8);
 const q1=P(t,i1,.3),q2=P(t,i2,.3),ju=P(t,rj,.7);let mid='';
 if(t<i1+.3)mid=G(cart(),0,lp(-225,20,q1*q1),on(t,a-.2)*1.02);
 else if(t>i2-.45&&ju<=0)mid=G(otherCart(),0,lp(-225,-60,q2*q2),on(t,i2-.45)*1.02);
 const sc=t>rj-.12?'no':t>i1+.35&&t<i2-.35?'ok':'';
 let b=G(prS(mid,sc),540+(t>rj-.1&&t<rj+.4?Math.sin(t*42)*8:0),y,k);
 const pg=out(P(t,i1+.4,.6))*(1-io(P(t,i2-.5,.25)));b+=G(out1(pg*140,150),540-23*k,y-78*k,k*.98);
 if(ju>0&&ju<1)b+=G(otherCart(),540+215*ju,y+k*-60-620*ju+1050*ju*ju,k*1.02*Math.min(1,(1-ju)*5),ju*150);
 const lk=on(t,lens,i1-.05);b+=G(`<circle r="86" fill="${C.wh}"/>`+G(chipBit(),0,0,2)+`<circle r="86" fill="none" stroke="${C.tm}" stroke-width="20" filter="url(#s2)"/>`+poly([[56,72],[74,56],[150,140],[128,160]],C.tm,'s2'),540+70*k,y-352*k,lk*1.05);
 return b+tag('HP chip',842,532,on(t,W('chip',.34),i2-.5),210,52,C.mt,C.pl)+tag('no chip',842,585,on(t,i2-.2),210,56,C.tm,C.wh)+tag('won’t print',305,585,on(t,rj+.1),300,55,C.pl,C.gd)}
// 11. what HP says it protects
const shield=()=>M('shield',()=>{S(55);return poly([[-170,-190],[0,-232],[170,-190],[160,30],[92,148],[0,206],[-92,148],[-160,30]],C.p2)+poly([[-142,-166],[0,-200],[142,-166],[134,22],[76,126],[0,172],[-76,126],[-134,22]],C.mt,'s2')});
function says(t){const a=W('says',.36),b1=W('says',.72);let b=G(office('HP says',C.p2,300,205),540,GY,1);
 const bulb=M('bulb',()=>{S(56);return blob(0,-40,78,C.wh)+cr(-34,30,68,24,C.pl,3,'')+cr(-28,58,56,18,C.pl,3,'')+`<path d="M-26 -34l14 24l12 -26l12 26l14 -24M-12 -10V28M12 -10V28" stroke="${C.tm}" stroke-width="8" fill="none"/>`});
 const pic=M('pic',()=>{S(58);return cr(-80,-116,160,206,C.wh,3,'s2')+cr(-64,-100,128,104,C.b2,2,'')+poly([[-64,4],[-64,-30],[-24,-66],[10,-26],[34,-46],[64,-16],[64,4]],C.p2,'')+blob(34,-74,14,C.tm,'')+lines(120,3,22,20)});
 return b+G(shield()+bulb,312,705,on(t,a)*.96,-3)+tag('inventions',312,945,on(t,a+.15),290,62,C.tm,C.wh)+G(shield()+G(pic,0,0),768,705,on(t,b1)*.96,3)+tag('print quality',768,945,on(t,b1+.1),330,58,C.tm,C.wh)}
// 12. cut the cartridge open: there is a printer inside
function inside(t){const o=io(P(t,W('end',.4),.45)),p=W('end',.72),k=2.5,x=630,y=GY-4;
 let b=G(cartBody()+M('win',()=>{S(22);return cr(-84,-198,122,122,C.wh,3,'')})+G(chipBit(),70,-128)+G(drop(30),-23,-134,1.1*(1-io(P(t,p-.1,.3))))+G(prS(),-22,-86,.315*on(t,p))+G(G(cartLabel(),84,0),-84,0,lp(1,.07,o),0,1),x,y,k*(1+.03*Math.sin(Math.PI*P(t,p,.4))));
 b+=you(t>p?'o':t>W('end',.4)?'flat':'happy',214,1.08)+tag('$24',815,600,on(t,F11+.45),220,100);
 return b+tag('ink',x-50,y-240,on(t,W('end',.52),p-.15),130,62,C.wh,C.pl)+fly(t,W('end',.66),16,.13,.75,[320,1060],[580,930],110,32)}
film({sign:'INK',signW:400,cut:[C.wh,C.tm,C.pl],front,room:()=>roomBox(C.pl,C.mt),hookY:1245,
 hook:t=>G(cart(),0,0,3.05)+[0,1,2].map(i=>{const q=(t*1.2+i/3)%1;return G(drop(22),-110+i*70,lp(10,95,q*q),Math.min(1,q*6))}).join('')+tag('$24',245,-650,1,300,150,C.gd,C.pl),
 cam:[[0,540,GY,1],[UP0,540,GY,1],[UP1,540,GY,.47],[HB,540,GY,.47],[HB+.55,540,GY,1],[99,540,GY,1]],
 body:t=>near(t,s('cut')+1,F1,()=>small(t))+near(t,F1,F2,()=>two(t))+near(t,F2,F3,()=>part(t))+near(t,F3,F4,()=>boss(t))+near(t,F4,F5,()=>rest(t))+near(t,F5,F6,()=>why(t))+near(t,F6,F7,()=>store(t))+near(t,F7,F8,()=>pages(t))+near(t,F8,F9,()=>other(t))+near(t,F9,F10,()=>chips(t))+near(t,F10,F11,()=>says(t))+near(t,F11,1e4,()=>inside(t)),
 over:t=>t>M0&&t<HB+.6?tower(t):'',
 foot:[[0],[s('small')-.1,'HP 67 black at Staples, December 2026. Page count is an estimate.','The XL size prints about 240 pages for about $38.'],[s('bottle')-.1,'HP 32XL black at Staples, December 2026.','Page count is an estimate.'],[s('two')-.1,'HP DeskJet 2855e and HP Smart Tank 5101, regular prices.','Both are often on sale for less.'],[s('part')-.1,'HP says this about many cartridges. It doesn’t say which ones.'],[s('boss')-.1,'Enrique Lores, HP’s CEO at the time. Supplies include toner too.','“Bigger reason” is our reading. HP hasn’t said how much it loses.'],[s('rest')-.1],[s('why')-.1,'HP’s finance chief, March 2026: more profit up front on tank printers.','That HP needs less from the ink is our reading.'],[s('store')-.1],[s('pages')-.1,'Our math: black pages, regular prices. About 870 pages with','standard cartridges, about 1,100 with XL ones.'],[s('other')-.1],[s('chip')-.1,'Refilled cartridges that keep an HP chip can still work.','HP’s updates can block cartridges that worked before.'],[s('says')-.1]]});

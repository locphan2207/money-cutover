// Sizes that are data: fees = one coin is $100 million (59 and 58). three, quit and so = one coin is $1 (75 and 130), one small person is one membership
const x=(t,a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.25,f):'';
const BUN='#d98a4a',PALE='#f9c4d0',COL=[C.tm,C.p2,C.mt,C.pl,C.b3];
// a shape with round ends
const cap=(x0,y,w,h,r,c,f='sh')=>{const p=[];[[x0+w-r,y+r,-90],[x0+w-r,y+h-r,0],[x0+r,y+h-r,90],[x0+r,y+r,180]].forEach(([a,b,d])=>{for(let i=0;i<=4;i++){const q=(d+i*22.5)/57.3;p.push([a+Math.cos(q)*r+jt(4),b+Math.sin(q)*r+jt(4)])}});return poly(p,c,f)};
// the hot dog, 800 x 300
const dog=()=>M('dog',()=>{S(31);let b=cap(-330,-292,660,200,90,'#ffd98a')+cap(-400,-250,800,150,75,C.td);const z=[];for(let i=0;i<=14;i++)z.push(`${-330+i*47} ${i%2?-232:-186}`);
 return b+`<path d="M${z.join('L')}" stroke="${C.gd}" stroke-width="24" fill="none" stroke-linejoin="round" stroke-linecap="round" filter="url(#s2)"/>`+cap(-355,-168,710,168,78,BUN)});
const drink=()=>M('drink',()=>{S(32);return poly([[14,-370],[34,-372],[64,-520],[118,-534],[114,-554],[48,-540]],C.tm,'s2')+poly([[-112,-352],[112,-352],[82,0],[-82,0]],C.mt)+poly([[-104,-250],[104,-250],[95,-140],[-95,-140]],C.wh,'')+blob(0,-195,38,C.tm,'')+cap(-126,-392,252,52,20,C.pl)});
const price=(p,up=p!='$1.50')=>M('price'+p,()=>{S(33);return cr(-172,-78,344,156,up?C.tm:C.pl,6)+T(0,42,118,p,up?C.wh:C.gd)});
const combo=()=>G(drink(),205,-120,1.42,5)+G(dog(),0,0,1.06,-7)+G(price('$1.50'),-10,-96,1.32,-7);
const pdog=(p,w=1,k=1)=>dog()+G(price(p),0,-88,1.05*k,-2,1.05)
const suit=(c,tie,i,m)=>guy(c,i,m)+M('tie'+tie,()=>{S(34);return poly([[-26,-262],[0,-238],[26,-262]],C.wh,'')+poly([[-9,-240],[9,-240],[15,-160],[0,-140],[-15,-160]],tie,'s2')});
const you=(m)=>guy(C.mt,0,m,C.tm);
const say=(lines,c,ink,w,z,tail)=>M('say'+lines+c,()=>{S(35+lines.join('').length);const h=lines.length*z*1.12+z*.7;return poly([[tail-24,h/2-14],[tail+34,h/2-14],[tail-(tail>0?-52:52),h/2+62]],c,'s2')+cr(-w/2,-h/2,w,h,c,7)+lines.map((l,i)=>T(0,-h/2+z*1.18+i*z*1.12,z,l,ink)).join('')});
// the membership card, 340 x 210
const card=(p,sub='a year')=>M('card'+p+sub,()=>{S(36);return cr(-170,-105,340,210,C.mt,5)+cr(-170,-105,340,46,C.pl,4,'')+T(-150,-71,32,'MEMBER',C.wh,'start')+T(0,p.length>5?24:34,p.length>5?62:106,p,C.pl)+T(0,82,42,sub,C.pl)});
const mini=()=>M('mini',()=>{S(37);return cr(-24,-16,48,32,C.mt,2,'s2')+`<rect x="-23" y="-15" width="46" height="10" fill="${C.pl}"/>`});
const counter=(c=C.tm,d=C.td,y=1080)=>M('ct'+c+y,()=>{S(38);let b=cr(56,y+20,968,184,c,8);for(let i=0;i<8;i++)b+=cr(88+i*114,y+66,84,106,d,4,'s2');return b+cr(34,y-4,1012,48,d,6)});
const decade=y=>M('dec'+y,()=>{S(39);return cr(-190,-190,380,380,C.wh,5)+cr(-190,-190,380,110,C.mt,4,'s2')+[-95,95].map(a=>cr(a-10,-214,20,60,C.pl,2,'s2')).join('')+T(0,92,112,y,C.pl)});
// things on the shelves
const tv=()=>M('tv',()=>{S(41);return cr(-50,-22,100,22,C.pl,3,'s2')+cr(-104,-150,208,132,C.pl,4,'s2')+cr(-90,-138,180,106,C.mt,3,'')+poly([[-90,-32],[-30,-92],[20,-50],[50,-76],[90,-34]],C.p2,'')});
const jar=()=>M('jar',()=>{S(42);let b=cap(-62,-140,124,140,26,C.mt,'s2')+cr(-54,-168,108,36,C.tm,3,'s2');for(let i=0;i<9;i++)b+=blob(-34+(i%3)*34,-28-Math.floor(i/3)*34,17,i%2?BUN:'#8a5a3c','');return b});
const cereal=()=>M('cereal',()=>{S(43);return cr(-66,-176,132,176,C.b3,4,'s2')+cr(-50,-158,100,52,C.wh,3,'')+T(0,-119,42,'XL',C.b3)+blob(0,-52,38,C.wh,'')+blob(0,-52,22,C.p2,'')});
const ITEM=[tv,jar,cereal],plank=()=>M('plank',()=>{S(44);return cr(-405,0,810,32,C.pl,5)+cr(-405,30,24,110,C.p2,3,'s2')+cr(381,30,24,110,C.p2,3,'s2')});
const low=(m)=>M('low'+m,()=>{S(45);return m?cr(-68,-48,136,96,C.tm,4,'s2')+T(0,31,88,'?',C.wh):cr(-104,-40,208,80,C.mt,4,'s2')+T(-24,18,50,'low',C.pl)+`<path d="M44 0l14 16l28 -38" stroke="${C.tm}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`});
// three products on a shelf. lk(i): size of the "low" tag, q(i): when it turns into a question mark
const rack=(y,k,lk,q)=>G(plank()+ITEM.map((f,i)=>G(f(),-260+i*260,2,1.12)+(lk(i)>0?G(G(low(q&&q(i)>.5?1:0),0,0,q?Math.max(.06,Math.abs(Math.cos(q(i)*Math.PI))):1,0,1),-260+i*260,70,lk(i),[-3,2,-2][i]):'')).join(''),540,y,k);
const pig=()=>M('pig',()=>{S(46);return cr(-86,-44,36,44,C.p2,4,'s2')+cr(46,-44,36,44,C.p2,4,'s2')+cap(-130,-172,250,142,66,C.b2)+poly([[52,-150],[70,-206],[104,-156]],C.b3,'s2')+cap(100,-126,54,58,16,C.b3,'s2')+`<circle cx="72" cy="-118" r="8" fill="${C.pl}"/>`+cr(-50,-178,84,14,C.pl,2,'')});
const plant=()=>M('plant',()=>{S(47);let b=cr(-150,-560,62,240,C.pl,4)+cr(-160,-576,82,26,C.tm,3,'s2')+poly([[-210,0],[-210,-330],[-210,-400],[-90,-330],[-90,-400],[40,-330],[40,-400],[190,-330],[190,0]],C.p2);for(let i=0;i<3;i++)b+=cr(-176+i*122,-190,86,66,i%2?C.mt:C.gd,3,'');
 return b+cr(96,-126,100,96,C.pl,4,'')+cr(-206,-300,392,84,C.wh,4,'s2')+T(-10,-240,52,'made by Costco',C.p2).replace('font-size="52"','font-size="50"')});
const crate=()=>M('crate',()=>{S(48);return cr(-110,-150,220,150,'#8a5a3c',4)+cr(-118,-150,236,34,BUN,4,'s2')+cr(-118,-92,236,34,BUN,4,'s2')+cr(-118,-36,236,34,BUN,4,'s2')});
// a full shopping cart, 420 wide
const cart=()=>M('cart',()=>{S(49);let b=G(cereal(),-70,-190,.95,-8)+G(tv(),50,-180,1,6)+G(jar(),-150,-170,.72,-12)+G(dog(),30,-160,.26,-4);b+=poly([[-190,-216],[180,-216],[140,-84],[-150,-84]],C.pl);for(let i=0;i<5;i++)b+=poly([[-160+i*68,-200],[-112+i*68,-200],[-110+i*58,-102],[-144+i*58,-102]],C.p2,'');
 return b+`<path d="M180 -214L236 -262M-140 -84L-120 -44H150" stroke="${C.pl}" stroke-width="15" fill="none" stroke-linecap="round"/>`+blob(-100,-22,24,C.tm)+blob(122,-22,24,C.tm)});
const quarter=()=>M('qr',()=>{S(50);return cap(-150,-150,300,300,150,C.g2)+cap(-122,-122,244,244,122,C.gd,'')+T(0,42,124,'25¢',C.pl)});
const front=d=>{S(40);let b=poly(flat(d,zig()),C.p2);S(51);const px=540+d*285;
 b+=cr(px-140,540,280,250,C.wh,6)+cr(px-118,562,236,206,C.mt,5,'s2')+(d<0?G(dog(),px,722,.27,-6):G(cart(),px,760,.46));
 for(let i=0;i<4;i++)b+=cr(d<0?170:548,940+i*82,362,70,i%2?C.b3:C.b2,3,'s2');return b+cr(d<0?478:562,1120,40,18,C.pl,2,'')};

// times
const B1=s('boss')-.12,L1=s('less')-.1,S1=s('still')-.12,M1=s('mind')-.13,C1=s('card')-.12,F1=s('fees')-.1,T1=s('trust')-.13,A1=s('asked')-.1,A2=W('asked',.24),K1=s('know')-.12,H1=s('three')-.13,H2=W('three',.625),R1=s('stayed')-.12,Q1=s('quit')-.13,Z1=s('so')-.15;
const UP=W('still',.6),PT=W('asked',.53),LW=W('asked',.82);
// 1. the years go back to the 1980s and the price never moves
function same(t){let i=0;const D=['2020s','2010s','2000s','1990s','1980s'],a=j=>W('same',.42+j*.095);for(let j=1;j<5;j++)if(t>a(j)+.09)i=j;let f=1;for(let j=1;j<5;j++){const q=P(t,a(j),.18);if(q>0&&q<1)f=Math.max(.08,Math.abs(Math.cos(q*Math.PI)))}
 const pk=1+.09*Math.max(0,Math.sin(P(t,W('same',.2),.4)*Math.PI))+.09*Math.max(0,Math.sin(P(t,W('same',.84),.4)*Math.PI));
 return G(price('$1.50'),335,630,1.12*pk,-2)+G(G(decade(D[i]),0,0,1,0,f),770,658,.82,2)+G(guy(C.mt,1,'happy',C.tm,1),560,GY-60,1.02,Math.sin(t*3)*1.3)+G(dog(),288,1082,.5)+G(drink(),800,1082,.5*back(P(t,W('same',.45),.35)),Math.sin(P(t,W('same',.45)+.3,.5)*9)*3)+counter()}
// 2. the boss wants a higher price, the co-founder says no
const table=()=>M('table',()=>{S(52);return cr(-170,0,340,34,C.pl,5)+cr(-140,30,28,240,C.p2,3,'s2')+cr(112,30,28,240,C.p2,3,'s2')});
const court=()=>M('court',()=>{S(59);let b=cr(-250,-60,500,120,C.p2,5)+T(0,28,76,'food court',C.wh);for(let i=0;i<8;i++)b+=poly([[-256+i*64,60],[-192+i*64,60],[-192+i*64,104],[-224+i*64,124],[-256+i*64,104]],i%2?C.wh:C.tm,'s2');return b});
function boss(t){const LM=W('boss',.42),AS=W('boss',.68),NO=W('no',.54),FG=W('no',.73),n=s('no');const m=t>NO?'o':t>LM?'sad':'flat';let b='';
 b+=G(suit(C.pl,C.tm,1,m),255,GY,1.1,Math.sin(t*3)*1.3)+tag('boss',255,1128,on(t,s('boss')+.2),120,46,C.wh,C.pl);
 b+=G(court(),540,610,on(t,B1+.1,AS-.25),-1)+G(table(),540,990,1.08);
 for(let i=0;i<34;i++){const u=t-LM-i*.14;if(u>0&&u<.8&&t<FG+.6)b+=G(coin(i,24),540+(rnd(i)-.5)*(170+u*160),1015+320*u*u-40*u,Math.min(1,u*8,(.8-u)*7),u*260)}
 const lift=Math.sin(P(t,AS+.15,.5)*Math.PI/2)*(1-P(t,NO,.16)**2)*1;
 b+=G(dog(),540,994,.47,0)+G(price('$1.50'),540,lp(942,800,lift),.72*on(t,B1+.2),Math.sin(t*16)*(lift>.1?4:0));
 if(lift>.05)b+=G(M('arrw',()=>{S(53);return poly([[-24,0],[-20,-76],[-58,-74],[0,-142],[58,-76],[20,-76],[24,2]],C.tm)}),540,745+Math.sin(t*9)*8,lift*1.05);
 b+=tag('loses money',540,814,on(t,LM,AS),340,62,C.tm,C.wh);
 b+=G(say(['raise','it?'],C.b2,C.pl,240,82,-30),265,662,on(t,AS,NO-.05),-3);
 const w=out(P(t,n-.1,.55));if(w>0)b+=G(suit(C.p2,C.mt,2,t>NO&&t<FG?'o':t>FG?'happy':'flat'),lp(1250,825,w),GY-(w<1?Math.abs(Math.sin(t*13))*16:0),1.1,Math.sin(t*3+1)*1.3)+tag('co-founder',822,1128,on(t,n+.35),246,44,C.wh,C.pl);
 b+=G(say(['no.'],C.tm,C.wh,260,140,30),790,665,on(t,NO,FG-.1),4)+G(say(['figure','it out'],C.mt,C.pl,310,84,30),770,662,on(t,FG),3);return b}
// 3. its own factory. The money it saves goes in the pig
function own(t){const g=back(P(t,L1+.05,.45)),go=W('less',.36),sv=W('less',.62);let b='';
 const cg=t>go?(t*70)%46:0;b+=M('belt',()=>{S(54);return cr(470,1080,330,34,C.pl,4)+[510,630,750].map(a=>cr(a-10,1110,20,148,C.p2,3,'s2')).join('')});for(let i=0;i<7;i++){const X=480+i*46+cg;if(X<790)b+=cr(X,1090,16,12,C.p2,0,'')}
 for(let i=0;i<9;i++){const u=t-go-i*.34;if(u<=0)continue;const X=480+u*230,o=X>800?P(X,800,110):0;if(o<1)b+=G(dog(),X,1084+o*o*130-Math.sin(o*Math.PI)*40,.24*Math.min(1,u*5),o*30)}
 for(let i=0;i<4;i++){const u=(t*.55+i/4)%1;b+=g>.9?G(M('pf'+i,()=>{S(150+i);return blob(0,0,40,C.b2,'')}),218+u*60,655-u*130,.4+u*.8*(1-u*.4)):''}
 b+=G(plant(),338,GY,1.08,0,1.08*g)+tag('costs less',722,700,on(t,sv+.02),380,84,C.mt,C.pl)+G(crate(),872,GY,1);return b}
const piggy=t=>{const sv=W('less',.6);return t>sv-.2&&t<S1?G(pig(),640,1352,1.15*on(t,sv-.1,S1-.25),Math.sin(P(t,sv+.4,1.4)*18)*2)+fly(t,sv+.02,9,.1,.55,[330,980],[628,1160],190,34):''};
// 4. the price goes up a quarter and the line keeps moving
function stall(t){const w=s('why'),p=t>UP+.18?'$1.75':'$1.50';let b=G(G(price(p),0,0,1,0,flip(t,UP)),620,625,1.5,-2+Math.sin(t*2)*.8);
 b+=G(suit(C.pl,C.tm,1,t>w?'o':'happy'),245,GY-60,1.08,Math.sin(t*3)*1.3)+tag('boss',245,768,on(t,S1+.35),130,48,C.wh,C.pl);
 
 b+=G(quarter(),lp(1300,660,out(P(t,w+.1,.8))),900+Math.sin(t*6)*5,on(t,w,1e9,.2)*1.02,lp(400,0,out(P(t,w+.1,.8))));
 return b+counter()}
function queue(t){if(t<S1||t>M1+.1)return'';let b='';const ot=P(t,M1-.4,.35);for(let i=0;i<18;i++){const X=-420+(t-S1)*215+i*150-950,k=2;if(X<-120||X>1200)continue;const has=P(X,420,60);b+=G(G(person([C.mt,C.wh,C.p2,C.b2,C.pl][i%5],i),0,0,k)+G(dog(),0,-256,.165*back(has),Math.sin(t*9+i)*5),X+ot*ot*1300,1352-Math.abs(Math.sin(t*8+i))*16,1,Math.sin(t*8+i)*4)}return b}
// 5. what you think of
function mind(t){const f=W('mind',.52),q=t>f+.18;const cl0=M('cloud',()=>{S(55);return`<g filter="url(#sh)">${[[-150,20,130],[-40,-70,150],[110,-50,150],[170,50,120],[30,80,150],[-90,80,120]].map(([a,b,r])=>blob(a,b,r,C.mt,'')).join('')}</g>`});
 const k=on(t,W('mind',.14));let b=G(you(q?'happy':'flat'),245,GY,1.2,Math.sin(t*3)*1.5)+G(cart(),700,GY,.95*back(P(t,M1+.15,.4)))+tag('you',245,1115,on(t,s('mind')),120,48,C.wh,C.pl);
 [[322,812,17],[362,757,26]].forEach(([a,c,r],i)=>b+=G(M('td'+i,()=>{S(56+i);return blob(0,0,r,C.mt)}),a,c,on(t,W('mind',.1)+i*.08)));
 return b+G(cl0,672,690,1.02*k,Math.sin(t*1.8)*1)+G(q?pdog('$1.50'):office('Costco',C.p2,300,250),q?668:672,q?752:798,Math.min(1,k)*(q?.6+.03*Math.sin(t*7):.85)*flip(t,f),q?-3:0,Math.min(1,k)*(q?.6+.03*Math.sin(t*7):.85))}
// 6. no card, no shopping
function gate(t){const c=W('card',.2),pay=W('card',.36),op=io(P(t,W('card',.44),.35)),wk=io(P(t,W('card',.5),.7)),big=W('card',.66),u=io(P(t,big-.1,.4));let b='';
 b+=G(cart(),775,GY,.98*back(P(t,C1+.15,.4)));
 b+=G(M('arm',()=>{S(58);let b=cr(-8,-15,250,30,C.wh,3,'s2');for(let i=0;i<4;i++)b+=cr(14+i*60,-14,28,28,C.tm,2,'');return b}),392,1090,1,-op*80)+G(M('gpost',()=>{S(57);return cr(-30,-210,60,210,C.pl,4)+cr(-20,-196,40,30,C.gd,2,'')}),380,GY);
 b+=G(you(op>0?'happy':'flat'),lp(235,505,wk),GY-(wk>0&&wk<1?Math.abs(Math.sin(t*13))*16:0),1.08,Math.sin(t*3)*1.5);
 b+=fly(t,pay,5,.09,.45,[250,1010],[380,1060],110,28);
 const q=t>big+.1;const kk=back(P(t,c,.35));b+=G(G(card(q?'$65':'yearly fee',q?'a year':'to shop here'),0,0,flip(t,big-.08),0,1),540,658,kk*lp(1.32,1.5,u),-2+Math.sin(t*2)*1.2);return b}
// 7. bills paid, then two nearly equal piles: 59 and 58 coins of $100 million
const pbill=(l)=>M('bl'+l,()=>{S(80+l.length);return cr(-120,-150,240,300,C.wh,5)+cr(-120,-150,240,84,C.p2,4,'')+T(0,-90,54,l,C.wh)+[0,1,2,3].map(i=>`<rect x="-88" y="${-34+i*42}" width="${[176,130,160,96][i]}" height="15" fill="${C.b2}"/>`).join('')});
const paid=()=>M('paid',()=>{S(81);return cr(-92,-46,184,92,C.mt,4,'s2')+T(0,25,70,'paid',C.pl)});
function fees(t){const d=W('fees',.265),f=W('fees',.30),g=W('fees',.64);let b='';
 ['goods','workers','stores'].forEach((l,i)=>{const k=on(t,F1+.12+i*.09,d+i*.03);b+=G(pbill(l)+G(paid(),0,60,back(P(t,W('fees',.1)+i*.13,.22)),-9),275+i*265,870,k*1.1,[-3,2,-2][i])});
 const side=(X,a,n,l,am)=>{const k=on(t,a);if(k<=0)return'';return G(M('bdf',()=>{S(82);return cr(-196,-172,392,344,C.pl,7)}),X,966,k)+(k>.6?G(pile(t,a+.22,n,8,42,19),X,968):'')+tag(l,X,738,k,300,l.length>12?42:56,C.wh,C.pl)+tag(am,X,1198,on(t,a+.95),300,60,C.mt,C.pl)};
 b+=side(328,f,59,'yearly fees','$5.9 billion')+side(752,g,58,'everything it sells','$5.8 billion');
 b+=G(card('$65'),328,596,.86*on(t,f),-3+Math.sin(t*2))+G(cart(),752,704,.59*on(t,g),Math.sin(t*2)*1);return b}
// 8. low prices keep members, and members keep paying
function trust(t){const kp=W('trust',.73);let b=rack(740,1,i=>back(P(t,W('trust',.4)+i*.11,.3)));
 [0,1,2].forEach(i=>{const X=275+i*265,y=1+(t>kp+.1?1:0)+(t>kp+.45?1:0),fl=flip(t,kp-.08)*flip(t,kp+.27);b+=G(guy([C.p2,C.mt,C.tm][i],i,t>W('trust',.42)?'happy':'flat'),X,GY,1.02,Math.sin(t*3+i)*1.6)+G(G(card('year '+y,'paid'),0,0,fl,0,1),X,1130,.62,[-3,2,-2][i])});
 for(let i=0;i<3;i++)b+=fly(t,kp+i*.06,5,.13,.6,[275+i*265+95,1080],[275+i*265+(i>1?112:132),440],0,28);return b}
// 9. the fee goes up, someone asks, and the finance chief points at the hot dog
function raise(t){const f=W('asked',.13),q=t>f+.18;return G(M('y24',()=>{S(83);return cr(-190,-70,380,140,C.p2,6)+T(0,46,130,'2024',C.wh)}),540,590,on(t,A1+.1),-2)+G(G(card(q?'$65':'$60'),0,0,flip(t,f),0,1),540,900,2.05*on(t,A1+.05)*(1+.06*Math.sin(P(t,f+.15,.35)*Math.PI)),-3+Math.sin(t*2)*1.2)+(q?G(M('arrw',()=>{S(53);return poly([[-24,0],[-20,-76],[-58,-74],[0,-142],[58,-76],[20,-76],[24,2]],C.tm)}),840,1000+Math.sin(t*9)*8,on(t,f+.2)*1.05):'')}
function ask(t){const k0=W('asked',.27),fc=W('asked',.42),bd=on(t,PT-.05);let b='';const out1=PT-.25;
 b+=G(suit(C.tm,C.wh,2,'flat'),240,GY,1.05*on(t,A2-.35,LW-.4),Math.sin(t*3)*1.3)+G(say(['will','members','quit?'],C.b2,C.pl,408,84,-110),358,655,on(t,k0,out1),-2);
 const X=835;b+=G(suit(C.p2,C.mt,0,t>PT?'happy':'flat'),X,GY,1.08*on(t,A2-.35),Math.sin(t*3+2)*1.3)+tag('finance chief',X-20,1128,on(t,fc),290,44,C.wh,C.pl);
 if(bd>0){b+=G(M('brd',()=>{S(84);return cr(-300,-165,600,330,C.mt,7)+cr(-272,-138,544,276,C.b2,5,'')}),470,665,bd,-1)+G(pdog('$1.50'),470,772,.6*on(t,PT+.1)*(1+.04*Math.sin(t*6)*(t<LW?1:0)),-2);
  b+=`<path d="M${X-58} 1040L${lp(X-70,700,io(P(t,PT,.4)))} ${lp(1010,805,io(P(t,PT,.4)))}" stroke="${C.pl}" stroke-width="13" stroke-linecap="round"/>`+G(M('hnd',()=>{S(85);return blob(0,0,21,SK[0])}),X-58,1040)}
 b+=rack(1080,.6*on(t,LW-.15),i=>1.08*back(P(t,LW+.12+i*.13,.3))).replace('translate(540.0','translate(400.0');return b}
// 10. one price goes up, so what else did?
function wonder(t){const u=W('know',.33),p=t>u+.18?'$1.75':'$1.50',q=i=>P(t,W('know',.58)+i*.17,.36);let b=rack(740,1,()=>1,q);
 b+=G(you(t>u+.18?t>W('know',.55)?'o':'flat':'happy'),290,GY,.98,Math.sin(t*3)*1.5);
 b+=G(M('stand',()=>{S(86);return cr(-210,-90,420,90,C.p2,5)+cr(-228,-112,456,36,C.pl,4,'s2')}),715,GY)+G(dog(),715,GY-108,.56)+G(G(price(p),0,0,flip(t,u),0,1),715,GY-158,.78*(1+.25*Math.sin(P(t,u+.15,.4)*Math.PI)),-2);return b}
// 11. three hot dogs a year, a quarter more on each, then 100 members and 75 coins of $1
const GXY=i=>[164+(i%10)*41,664+Math.floor(i/10)*56];
const grid=(t,a,hide=()=>0)=>{let b='';for(let i=0;i<100;i++){const[X,Y]=GXY(i),k=back(P(t,a+(i%10+Math.floor(i/10))*.02,.25));if(k>0)b+=hide(i)?G(M('gh',()=>{S(87);return cr(-29,-76,58,76,PALE,4,'')+blob(0,-94,23,PALE,'')}),X,Y,.42):G(person(COL[(i*3+(i>>3))%5],i),X,Y,.42*k,Math.sin(t*3+i)*2)}return b};
const BRD=(h)=>M('bd1'+h,()=>{S(88);return cr(-190,-22,380,h,C.pl,6)});
function three(t){const DG=W('three',.17),QT=W('three',.5);let b='';
 if(t<H2+.3){const go=1-io(P(t,H2-.2,.3));b+=G(card('1 year','1 membership'),540,668,1.5*on(t,H1+.1)*go,-2+Math.sin(t*2)*1.2);
  for(let i=0;i<3;i++){const X=272+i*268,k=on(t,DG+i*.17)*go;b+=G(dog(),X,1035,.33*k,[-4,2,-3][i]);const q=P(t,QT+i*.24,.3);if(q>0)b+=G(quarter(),X,lp(480,1150,q*q),.56*go,(1-q)*90)}}
 if(t>H2){b+=grid(t,H2+.02)+tag('100 members',348,556,on(t,H2+.12),380,58*(1),C.wh,C.pl);
  b+=G(BRD(322),757,664,back(P(t,H2+.1,.35)))+G(pile(t,H2+.45,75,10,34,15),757,803)+tag('+ $75',757,1070,on(t,W('three',.72)),330,108,C.mt,C.pl)+tag('a year',757,1172,on(t,W('three',.72)+.15),200,50,C.wh,C.pl)}
 return b}
// 12. 92 of 100 still renewed
const NO8=i=>i>1&&i<10,HXY=i=>[166+(i%10)*78+Math.floor(i/10)%2*34,736+Math.floor(i/10)*56];
function stayed(t){const p2=W('stayed',.33),rn=W('stayed',.42),aw=W('stayed',.64);let b='';
 b+=G(dog(),470,612,.34*on(t,R1+.05,p2-.1),-3)+tag('+25¢',705,566,on(t,R1+.2,p2-.1),190,68,C.tm,C.wh);
 const f=W('stayed',.72);b+=tag('92 of 100 renewed',lp(540,352,io(P(t,f-.4,.35))),570,on(t,p2+.1),380,lp(66,46,io(P(t,f-.4,.35))),C.mt,C.pl);
 b+=G(G(card(t>f+.38?'$65':'$60'),0,0,flip(t,f+.2),0,1),768,575,.78*on(t,f-.05),3);
 for(let i=0;i<100;i++){const[X,Y]=HXY(i),k=back(P(t,R1+.1+(i%10+Math.floor(i/10))*.018,.25)),n=NO8(i),q=n?P(t,aw+(i-2)*.03,.4):0;if(k<=0)continue;
  b+=G(q>.4?M('gh2',()=>{S(87);return cr(-29,-76,58,76,PALE,4,'')+blob(0,-94,23,PALE,'')}):person(COL[(i*3+(i>>3))%5],i),X,Y,.54*k,Math.sin(t*3+i)*2*(1-q));
  if(!n)b+=G(mini(),X+22,Y-22,.8*back(P(t,rn+rnd(i)*.75,.22)))}
 return b}
// 13. two leave, and 130 coins of $1 go with them
const TWO=[92,97];
function quit(t){const st=W('quit',.14),ls=W('quit',.46);let b=grid(t,Q1+.05,i=>TWO.includes(i)&&t>st)+tag('100 members',348,556,on(t,Q1+.1),380,58,C.wh,C.pl);
 b+=G(BRD(488),757,582,back(P(t,Q1+.1,.35)));for(let i=0;i<130;i++){const c=i%10,r=Math.floor(i/10),X=757+(c-4.5)*34,Y=600+r*34,k=back(P(t,Q1+.25+(c+r)*.02,.25)),a=ls+.1+(12-r)*.05+rnd(i)*.2,u=t-a;if(k<=0)continue;
  b+=u>0?G(M('hl',()=>{S(89);return blob(0,0,13,C.p2,'')}),X,Y):G(coin(i,15),X,Y,k)}
 return b+tag('− $130',757,1138,on(t,W('quit',.62)),350,96,C.tm,C.wh)}
function leave(t){if(t<Q1||t>Z1+.1)return'';const st=W('quit',.14),wk=W('quit',.4),ls=W('quit',.46);let b='';const f=1-P(t,Z1-.35,.3);
 for(let i=0;i<130;i++){const c=i%10,r=Math.floor(i/10),X=757+(c-4.5)*34,Y=600+r*34,a=ls+.1+(12-r)*.05+rnd(i)*.2,u=P(t,a,.85);if(u>0&&u<1)b+=G(coin(i,15),lp(X,-60,u*u),lp(Y,1190,io(u))-Math.sin(u*Math.PI)*60,1,u*300)}
 TWO.forEach((g,j)=>{const[X,Y]=GXY(g),q=io(P(t,st+j*.12,.45)),w=P(t,wk+j*.1,2.1),x1=230+j*190,X2=lp(X,x1,q)-w*w*560,k=lp(.42,1.75,q);if(q<=0)return;b+=G(person(COL[(g*3+(g>>3))%5],g,'sad'),X2,lp(Y,1338,q)-(w>0?Math.abs(Math.sin(t*11+j))*14:0),k*f,Math.sin(t*(w>0?11:3)+j)*(w>0?5:2))+(q>=1?G(G(card('$65'),0,0,.36*on(t,st+.5)),X2+6,1290,f,-6):'')});
 return b}
// 14. the same coins on a pair of scales
function answer(t){const m=W('so',.37),pl=W('so',.44),rt=W('so',.64),tp=W('so',.70),q=io(P(t,m,.45));let b='';
 const a=t<rt?lp(0,-9,back(P(t,pl+.75,.5))):lp(-9,13,back(P(t,tp,.6)));
 const L1b=k=>k<=0?'':G(M('bkL',()=>{S(90);return cr(-130,-122,260,124,C.pl,3,'')}),0,0,back(P(t,pl,.25)))+G(pile(t,pl+.15,75,13,19,9),0,-60)+tag('+ $75',0,76,back(P(t,pl+.15,.3)),220,70,C.mt,C.pl),R1b=()=>G(M('bkR',()=>{S(91);return cr(-130,-198,260,200,C.pl,3,'')}),0,0,back(P(t,rt-.05,.25)))+G(pile(t,rt+.05,130,13,19,9),0,-98)+[0,1].map(i=>G(person(COL[[2,3][i]],TWO[i],'sad'),-46+i*92,-196,1.0*back(P(t,rt+.22+i*.1,.3)))).join('')+tag('− $130',0,76,back(P(t,rt+.2,.3)),240,70,C.tm,C.wh);
 const sk=back(P(t,m+.05,.4));if(sk>0)b+=G(scales(a+Math.sin(t*3)*.4,L1b(1),t>rt-.05?R1b():''),540,GY,1.02,0,1.02*sk);
 b=G(M('stand',()=>{S(86);return cr(-210,-90,420,90,C.p2,5)+cr(-228,-112,456,36,C.pl,4,'s2')}),540,GY,1.62*on(t,Z1+.05,m-.05))+b+G(pdog('$1.50'),540,lp(1078,634,q)-Math.sin(q*Math.PI)*20,lp(.98,.4,q)*on(t,Z1+.08)*(1+.05*Math.sin(P(t,W('so',.27),.4)*Math.PI)),-2);return b}
film({sign:'COSTCO',signW:610,cut:[C.wh,C.gd,C.pl],front,room:()=>roomBox(C.pl,C.mt),hook:()=>combo(),hookY:1236,
 body:t=>x(t,s('same')-1,B1,()=>same(t))+x(t,B1,L1,()=>boss(t))+x(t,L1,S1,()=>own(t))+x(t,S1,M1,()=>stall(t))+x(t,M1,C1,()=>mind(t))+x(t,C1,F1,()=>gate(t))+x(t,F1,T1,()=>fees(t))+x(t,T1,A1,()=>trust(t))+x(t,A1,A2,()=>raise(t))+x(t,A2,K1,()=>ask(t))+x(t,K1,H1,()=>wonder(t))+x(t,H1,R1,()=>three(t))+x(t,R1,Q1,()=>stayed(t))+x(t,Q1,Z1,()=>quit(t))+x(t,Z1,1e4,()=>answer(t)),
 over:t=>piggy(t)+queue(t)+leave(t),
 foot:[[0],[s('same')-.1,'US price. If it had gone up like other prices since the 1980s,','it would be over $4.50 today (our math).'],[s('boss')-.1,'As Craig Jelinek told it in 2018, when he was Costco’s CEO.','The co-founder is Jim Sinegal. He started it with Jeffrey Brotman.'],[s('less')-.1,'In 2018, Jelinek said this earned “a fair return.” In 2022, its','finance chief said the food court wasn’t making “a lot, or any.”'],[s('still')-.1,'Craig Jelinek, 2018.'],[s('card')-.1,'US price. A bigger membership costs $130.'],[s('fees')-.1,'Our math, year to August 2026: $5.9 billion from fees,','$5.8 billion from goods, after costs but before taxes.'],[s('trust')-.1],[s('asked')-.1,'Gary Millerchip, on a call about Costco’s results, September 2024.','He also said renewals showed “no real change in trend.”'],[s('know')-.1,'What people might do is our explanation, not Costco’s.'],[s('three')-.1,'Our math: 245 million hot dog combos and 81 million memberships,','worldwide, year to August 2025. $75 is for a year.'],[s('stayed')-.1,'US and Canada: 92.4% as of November 2026.','The basic fee went from $60 to $65.'],[s('quit')-.1,'Our math, at $65 a year each. An example:','Costco hasn’t said how many members a higher price would lose.'],[s('so')-.1,'In March 2026, Costco’s CEO said the price won’t change','“as long as I’m around.”']]});

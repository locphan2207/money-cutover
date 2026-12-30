// One color for each thing, all the way through: Delta (plane, card) is tomato, American Express is purple, miles are pink, money is gold, you are mint.
// To scale: 1 of 7 coins ($8.2B of $58.3B), 100 and 2 coins, fuel 5 to 8 coins (up 60%), profit 10 to 9 coins ($5.0B to $4.5B).
const icoP=[[0,-42],[7,-28],[8,-10],[44,14],[44,23],[8,11],[6,28],[17,38],[17,44],[0,38]],ico=(c,k=1,r=45,x=0,y=0)=>`<polygon transform="translate(${x} ${y}) rotate(${r}) scale(${k})" points="${[...icoP,...icoP.slice(1,-1).reverse().map(p=>[-p[0],p[1]])].map(p=>p.join()).join(' ')}" fill="${c}"/>`;
const mile=()=>M('mile',()=>{S(300);return cr(-48,-31,96,62,C.b2,3,'s2')+cr(-40,-23,80,46,C.bg,2,'')+ico(C.pl,.52)});
const kard=(l,c=C.tm)=>M('kard'+l+c,()=>{S(310+l.length);return cr(-160,-100,320,200,c,5)+cr(-130,-62,56,42,C.gd,3,'')+cr(-130,-44,56,5,C.g2,0,'')+(l?T(-130,56,l.length>6?40:66,l,C.wh,'start'):[0,1,2].map(i=>cr(-130+i*70,28,54,14,C.b2,1,'')).join(''))+ico(C.wh,.7,45,110,-46)});
// Delta's plane, 500 wide. It stands on 0,0. up=1: flying, no wheels
const jet=(up=0)=>M('jet'+up,()=>{S(320);return poly([[-222,-168],[-262,-292],[-196,-292],[-104,-170]],C.p2)+(up?'':cr(-150,-58,14,42,C.pl,1,'')+cr(148,-50,14,34,C.pl,1,'')+blob(-143,-20,22,C.pl)+blob(155,-20,22,C.pl))
 +poly([[-252,-172],[-150,-182],[60,-186],[160,-180],[214,-150],[248,-108],[222,-72],[140,-52],[-110,-50],[-190,-88]],C.tm)+poly([[172,-160],[208,-140],[222,-116],[176,-118]],C.pl,'')+T(2,-98,82,'Delta',C.wh)+poly([[6,-72],[88,-74],[-2,-12],[-70,-14]],C.p2)});
const amex=()=>M('amex',()=>{S(330);let b=cr(-140,-310,280,310,C.p2,5);for(let r=0;r<2;r++)for(let i=0;i<3;i++)b+=cr(-112+i*88,-222+r*72,48,46,(i+r)%2?C.gd:C.pl,3,'');return b+cr(-30,-72,60,72,C.pl,3,'')+cr(-168,-400,336,146,C.wh,4,'s2')+T(0,-334,62,'American',C.pl)+T(0,-274,62,'Express',C.pl)});
const shop=()=>M('shop',()=>{S(340);let b=cr(-150,-260,300,260,C.b2,5)+cr(-122,-176,130,110,C.pl,3,'')+cr(34,-176,86,176,C.pl,3,'');for(let i=0;i<6;i++)b+=poly([[-172+i*57,-268],[-115+i*57,-268],[-115+i*57,-200],[-143+i*57,-184],[-172+i*57,-200]],i%2?C.wh:C.tm,'s2');return b+cr(-120,-342,240,78,C.pl,4,'s2')+T(0,-284,58,'store',C.wh)});
const bagg=()=>M('bagg',()=>{S(350);return `<path d="M-32 -118V-150H32V-118" fill="none" stroke="${C.pl}" stroke-width="13"/>`+cr(-72,-120,144,116,C.p2,4,'s2')+cr(-44,-120,14,116,C.pl,1,'')+cr(30,-120,14,116,C.pl,1,'')});
const pass=l=>M('pass'+l,()=>{S(360);return cr(-200,-105,400,210,C.pl,5)+cr(-200,-105,400,56,C.tm,3,'')+T(-20,40,76,l,C.wh)+cr(118,-49,5,150,C.wh,1,'')+ico(C.gd,.75,45,160,26)});
const note=()=>M('note',()=>{S(370);return cr(-62,-36,124,72,C.mt,3,'s2')+cr(-50,-25,100,50,C.wh,2,'')+T(0,17,46,'$',C.pl)});
const slab=(w,h,c=C.pl)=>M('slab'+w+h+c,()=>{S(380);return cr(-w/2,-h/2,w,h,c,7)});
const big=(i,l='',r=50)=>M('big'+i+l+r,()=>{S(390+i);return blob(0,0,r,C.g2)+blob(0,0,r*.76,C.gd,'')+(l?T(0,r*.32,r*.88,l,C.pl):'')});
const bill=(h,a)=>M('bill'+h,()=>{S(400);return cr(-88,-112,176,224,C.wh,4)+cr(-88,-112,176,64,C.pl,3,'')+T(0,-64,44,h,C.wh)+T(0,-4,42,a,C.tm)+[0,1,2].map(i=>cr(-60,22+i*28,i==2?70:120,11,C.b2,1,'')).join('')});
const arrow=()=>M('arrow',()=>{S(410);return poly([[0,-90],[62,-14],[26,-14],[26,80],[-26,80],[-26,-14],[-62,-14]],C.mt)});
const cloudy=k=>M('cl0'+k,()=>{S(420+k);return blob(-62,8,44,C.bg,'')+blob(0,-10,62,C.bg,'')+blob(66,8,48,C.bg,'')});
const walk=(t,a,d,x0,x1)=>{const q=P(t,a,d);return[lp(x0,x1,io(q)),q>0&&q<1?Math.abs(Math.sin(t*14))*16:0]};
const front=d=>{S(40);let b=poly(flat(d,zig()),C.mt);S(41);for(let r=0;r<2;r++)for(let c=0;c<2;c++){const x=(d<0?92:596)+c*204;b+=cr(x,510+r*236,176,196,C.wh,4,'s2')+cr(x+13,523+r*236,150,170,(r+c)%2?C.pl:C.p2,3,'')+((r+c+(d<0?0:1))%2||(d<0&&!r)?'':ico(C.bg,1.1,d<0?55:-40,x+88,608+r*236))}
 return b+(d<0?cr(386,1050,148,210,C.tm,4,'s2')+cr(500,1130,14,60,C.gd,2,''):cr(547,1050,148,210,C.tm,4,'s2')+cr(566,1130,14,60,C.gd,2,''))};
// the hook: a plane whose body is a credit card
const hook=()=>M('hook',()=>{S(430);return poly([[-300,-110],[-390,-330],[-282,-334],[-120,-130]],C.p2)+poly([[-20,-120],[80,-120],[-20,-330],[-90,-330]],C.p2)+poly([[300,-150],[392,-96],[446,0],[400,84],[300,150]],C.td)+poly([[338,-92],[388,-62],[412,-18],[338,-18]],C.pl,'')
 +cr(-320,-172,650,346,C.tm,7)+cr(-272,-116,106,80,C.gd,4,'')+cr(-272,-82,106,8,C.g2,0,'')+T(-272,92,150,'Delta',C.wh,'start')+[0,1,2,3].map(i=>cr(-118+i*98,-92,76,24,C.b2,2,'')).join('')+T(262,138,120,'?',C.gd)+poly([[-60,150],[110,146],[-90,372],[-190,374]],C.p2)});
const X=.22,F=i=>s(i)-X,near=(t,a,b)=>t>a-.05&&t<b+.15;
const Q=C.gd,row7=i=>540+(i-3)*108;
function paid(t){const a=W('paid',.6);return G(amex(),272,GY,1)+G(jet(),692,GY-Math.abs(Math.sin(P(t,a+.7,2.6)*21))*7*(t>a+.7&&t<a+3.3),1)+G(kard('',C.p2),272,776,on(t,W('paid',.27))*.66,-3)+tag('2025',660,570,on(t,s('paid')+.25),260,88,C.pl,C.wh)+tag('$8 billion',664,720,on(t,W('paid',.84)),400,86,C.wh,C.tm)+fly(t,a,14,.16,.75,[340,760],[640,1080],60,34)}
function left(t){const u=W('left',.22),q=back(P(t,u,.4));let b=G(jet(),540,GY,1.16)+G(slab(804,160),540,770,1,-.6)+(q>0?G(slab(108,108,C.p2),row7(0),770,.9):'');
 for(let i=1;i<7;i++)b+=G(big(i,'$1'),row7(i),770,on(t,F('left')+.3+i*.05));b+=G(big(0,'$1'),row7(0),lp(770,592,q),on(t,F('left')+.3)*(1+.16*q)*(1+.08*Math.sin(P(t,W('left',.55),.5)*Math.PI*2)));
 return b+tag('American Express',540,592,on(t,u+.3),420,56,C.p2,C.wh)+tag('what Delta brought in',560,888,on(t,W('left',.5)),500,46,C.wh,C.pl)}
function cards(t){const d=W('card',.58),q=io(P(t,s('card')+.15,.6));let b='';[0,1,2].forEach(i=>{const hit=d+i*.16,k=t<hit?1:1+.09*Math.sin(P(t,hit,.25)*Math.PI);b+=G(kard(t>hit?'Delta':''),lp(270,[626,690,740][i],q),lp(1100,[1010,810,640][i],q),1.32*q*k,[-4,2,7][i]*q)});
 return b+G(amex(),272,GY,1)}
function miles(t){const f=W('miles',.76),g=io(P(t,f,.4)),a=W('miles',.2);let b=G(guy(C.mt,0,'happy'),236,GY,1.18)+G(kard('Delta'),430,1010,.62,-8+Math.sin(t*9)*3*(t>a&&t<a+1))+tag('you',236,780,on(t,F('miles')+.35),100,56);
 for(let i=0;i<8;i++){const q=io(P(t,a-.1+i*.1,.45));if(q<=0||g>=1)continue;const x=lp(640+(i%2)*170,725,g),y=lp(690+Math.floor(i/2)*120,860,g);b+=G(mile(),lp(430,x,q),lp(980,y,q)-Math.sin(q*Math.PI)*120,1.5*Math.min(1,q*3)*(1-g*.6),(i%3-1)*4)}
 return b+tag('miles',725,572,on(t,a+.3,f),200,74,C.b2,C.pl)+G(pass('flight'),725,860,on(t,f+.25)*1.08,-3)}
function buy(t){const a=s('buy')+.15;let b=G(amex(),272,GY,1)+G(jet(),692,GY,1);
 for(let i=0;i<6;i++){const q=io(P(t,a+.35+i*.24,.8)),x=[190,272,354][i%3],y=[826,756][Math.floor(i/3)];if(q>0)b+=G(mile(),lp(700,x,q),lp(1040,y,q)-Math.sin(q*Math.PI)*210,1.05*Math.min(1,q*5),(1-q)*40)}
 return b+fly(t,a,13,.17,.7,[300,1190],[545,1110],60,34)+tag('miles',560,620,on(t,a+.5),200,72,C.b2,C.pl)}
function hundred(t){const a=W('hundred',.12),m=W('hundred',.74),q=io(P(t,m,.6));
 return G(guy(C.mt,0,'happy'),212,GY,1.02)+G(kard('Delta'),322,1080,.4,-8)+tag('you',212,846,on(t,F('hundred')+.3),100,50)+G(shop(),528,GY,1.04)+G(amex(),800,GY,.84)+G(slab(318,318),476,722,on(t,a-.15),-1)
 +pile(t,a,100,10,28,13,(i)=>{if(i>=10||i<8)return[476,722,1];const g=476+(i-4.5)*28,h=722-4.5*28;return[476+(lp(g,762+(i-8)*82,q)-g),722+(lp(h,846,q)-h)-Math.sin(q*Math.PI)*70,1+q*1.6]})+tag('$100',476,534,on(t,a+.5),190,76,C.wh,C.tm)+tag('$2',800,760,on(t,m+.55),130,76,C.wh,C.tm)}
function four(t){const m=W('four',.62),lab=(l,y)=>T(170,y+16,46,l,C.wh,'start'),o=.5+.5*Math.sin(t*7);
 let b=G(slab(810,150),540,596,1,-.5)+G(slab(810,150),540,768,on(t,W('four',.2)),.5)+lab('store pays',596)+(t>W('four',.2)+.15?lab('Delta gets',768):'');
 b+=[0,1].map(i=>G(big(i,'$1'),500+i*112,596,on(t,F('four')+.25+i*.06))).join('')+[0,1,2,3].map(i=>G(big(i+2,'$1'),500+i*112,768,on(t,m+i*.16)*(i==3?.62+.38*o:1))).join('');
 return b+G(amex(),272,GY,.93)+G(jet(),700,GY,1)+fly(t,W('four',.3),7,.2,.7,[300,870],[620,1090],90,32)}
function perks(t){const p=(a,x,y)=>{const q=io(P(t,a,.5));return[lp(540,x,q),lp(1080,y,q)-Math.sin(q*Math.PI)*60,back(P(t,a,.5))]},a=W('perks',.14),b1=W('perks',.5),c=W('perks',.78);let b=G(jet(),540,GY,1.25);
 const A=p(a,238,640),B=p(b1,500,820),D=p(c,784,650);b+=G([0,1,2].map(i=>G(mile(),(i-1)*16,(i-1)*-30,1.45,(i-1)*7)).join(''),...A)+tag('miles',238,778,on(t,a+.4),160,50,C.b2,C.pl)+G(bagg(),B[0],B[1],B[2]*1.1)+tag('free bags',500,860,on(t,b1+.4),200,50,C.p2,C.wh)
 +G(M('np',()=>{S(441);return cr(-140,-66,280,132,C.tm,6)+T(0,34,96,'Delta',C.wh)}),...D,3)+fly(t,F('perks')+.25,4,.13,.55,[860,560],[600,1080],60,38)+tag('Delta’s name',778,770,on(t,c+.35),260,46,C.pl,C.wh);return b}
function fees(t){const y=W('fees',.52),n=W('fees',.72);return G(jet(1),492,676,.66,-3+Math.sin(t*3))+fly(t,s('fees')+.2,9,.2,.6,[530,840],[500,640],20,30)+G(guy(CC[2],1,t>y+.4?'flat':'happy'),212,GY,1)+G(guy(C.b2,2,t>n+.4?'sad':'happy'),868,GY,1)+G(amex(),540,GY,.98)
 +G(bill('FEE','yearly'),226,730,on(t,y-.1),-3)+G(bill('BILL','unpaid'),846,756,on(t,n+.35),3)+tag('+ interest',834,598,on(t,n),220,48,C.tm,C.wh)+fly(t,y+.15,12,.24,.6,[300,1140],[450,1170],50,32)+fly(t,n+.3,9,.2,.6,[780,1140],[630,1170],50,32)}
function pick(t){const a=W('pick',.05),m=W('pick',.52),q=io(P(t,m,.5));let b=G(kard('Delta'),312,714,1,lp(-2,-9,q))+tag('American Express',324,566,1,360,40,C.p2,C.wh)+G(kard('',C.pl),768,714,on(t,F('pick')+.3)*(1+.06*q),2)+tag('another card',768,566,on(t,F('pick')+.35),300,46,C.pl,C.wh);
 [0,1,2].forEach(i=>{const w=walk(t,m+i*.14,.95,[200,322,444][i],[645,768,890][i]);b+=G(guy([C.mt,C.p2,C.b3][i],i,t<a+.35?'happy':t<m+.8?'flat':'happy'),w[0],GY-w[1],.92)});
 for(let i=0;i<5;i++){const u=t-a-i*.09,f=Math.max(0,u),y=826-f*140+1500*f*f;if(y<GY+20)b+=G(mile(),168+i*74+f*(i-2)*50,y,1.12,(i%2?6:-5)+f*(i-2)*60)}
 return b}
function before(t){const d=W('before',.31),n=W('before',.72),bk=back(P(t,d,.45)),g=n-.75;let b=G(guy(C.mt,0,t>n+.3?'sad':'happy'),236,GY,1)+G(bagg(),364,GY+4,.9)+G(M('poles',()=>{S(450);return cr(520,820,14,280,C.p2,2,'')+cr(850,820,14,280,C.p2,2,'')}),0,0,t>d+.22?1:0)+G(jet(),690,GY,.98);
 b+=fly(t,s('before')+.05,9,.15,.6,[830,540],[800,1080],0,36)+tag('paid',610,880,on(t,s('before')+.35,d-.05)*1,200,86,C.mt,C.pl)+tag('you',236,846,on(t,F('before')+.3,d-.1),100,54);
 if(bk>0){const yy=lp(-420,0,bk);b+=G(slab(560,342),650,lp(300,668,bk),1,-.6)+T(650,lp(300,668,bk)-106,50,'one flight costs',C.gd);
  for(let i=0;i<8;i++){const x=650+(i%4-1.5)*126,y=lp(300,668,bk)-22+Math.floor(i/4)*102,k=i<5?1:on(t,n+(i-5)*.14);b+=G(M('slot'+(i<5),()=>{S(455);return cr(-54,-37,108,74,i<5?C.p2:C.tm,2,'')}),x,y,k)}}
 for(let i=0;i<5;i++){const q=io(P(t,g+i*.09,.4)),k=on(t,d+.35+i*.05);b+=G(mile(),lp(236,650+(i%4-1.5)*126,q),lp(596+i*62,646+Math.floor(i/4)*102,q),k,(i%2?3:-3)*(1-q))}
 return b+tag('your miles',246,532,on(t,d+.4,g+.1),220,40,C.b2,C.pl)}
function empty(t){const o=W('empty',.42),bk=W('empty',.78),SX=[232,374,516,658],bob=Math.sin(t*2.6)*9;let b='';
 [[200,1180,.9,0],[520,1130,1.2,1],[900,1200,1,2]].forEach(([x,y,k,i])=>{const X0=((x-t*110)%720+720)%720;b+=G(cloudy(i),180+X0,y,Math.max(0,k*Math.min(1,X0/90,(720-X0)/90)))});
 let p=M('cab0',()=>{S(460);return poly([[176,720],[138,520],[232,520],[330,712]],C.p2)+poly([[140,716],[300,696],[740,694],[850,740],[922,830],[944,920],[900,992],[780,1040],[300,1044],[190,980]],C.tm)+cr(172,756,560,220,C.wh,4,'')+poly([[790,776],[846,806],[886,868],[790,870]],C.pl,'')});
 SX.forEach((x,i)=>{p+=G(M('seat',()=>{S(462);return cr(-60,-190,120,220,C.p2,5,'s2')}),x,950,1);const you=i==2,k=you?on(t,F('empty')+.3,o)+on(t,bk):1;if(k>0)p+=G(guy([C.pl,C.b2,C.mt,C.b3][i],[1,2,0,1][i],'happy'),x,1036,.7*k)});
 p+=M('cab1',()=>{S(464);return cr(160,966,620,78,C.tm,3,'')+T(600,1030,66,'Delta',C.wh)+poly([[330,1010],[470,1008],[330,1190],[220,1192]],C.p2)});
 p+=tag('you',516,722,on(t,F('empty')+.4,o)+on(t,bk+.1),100,52)+tag('empty',516,850,on(t,o+.25,bk-.1),110,34,C.wh,C.tm);
 return b+G(p,0,bob)+tag('a bit of fuel',470,560,on(t,bk+.15),200,52,C.wh,C.pl)+tag('a snack',800,560,on(t,bk+.4),180,52,C.wh,C.pl)+G(coin(1,30),470,645,on(t,bk+.3))+G(coin(2,30),800,645,on(t,bk+.55))}
const DO=()=>W('interest',.23);
function lose(t){const r=W('cash',.42),v=W('cash',.8),n=s('back'),c=s('interest')-.05,up=back(P(t,r,.4));let b=G(shop(),540,GY,1.02);
 b+=G(guy(C.p2,1,t>v?'sad':'flat'),224,GY,1)+G(note(),322,1090,1,-6)+G(guy(C.mt,2,t>c+.3?'happy':t>v?'sad':'flat'),856,GY,1)+G(kard('Delta'),752,1090,.38,6);
 const f=t<n-.1;b+=tag('?',540,650,on(t,F('cash')+.3,W('cash',.24)),150,170,C.tm,C.wh)+tag('price',540,lp(750,600,up),on(t,W('cash',.28)),250,92,C.pl,C.gd)+tag('+ card fee',540,718,on(t,r+.1),280,56,C.tm,C.wh);
 b+=fly(t,v-.05,7,.13,.55,[290,1050],[480,1120],120,32)+fly(t,v-.05,7,.13,.55,[790,1050],[600,1120],120,32);
 const kk=on(t,n-.05);b+=G(slab(212,236),246,690,kk,-1.5)+G(slab(212,236),836,690,kk,1.5)+tag('cash',246,846,kk,130,50,C.mt,C.pl)+tag('card',836,846,kk,130,50,C.tm,C.wh)+tag('no miles',246,690,on(t,W('back',.6)),150,40,C.wh,C.tm);
 for(let i=0;i<6;i++){const q=io(P(t,c+i*.07,.35));if(q>0)b+=G(mile(),lp(600,790+(i%2)*92,q),lp(960,620+Math.floor(i/2)*70,q),.88*Math.min(1,q*4))}return b}
function weigh(t){const d=W('interest',.52),q=t<d?0:back(P(t,d,.55)),a=lp(-11,12,q);const l=[0,1,2,3,4,5].map(i=>G(mile(),(i%2?52:-52)+(i>3?0:0),-34-Math.floor(i/2)*66,1.05)).join('')+tag('miles',0,-248,1,150,50,C.b2,C.pl);
 const kk=on(t,d-.3),r=kk>0?G(M('intr',()=>{S(470);return cr(-118,-190,236,190,C.pl,6)+T(0,-112,56,'interest',C.wh)+[0,1,2].map(i=>G(big(i,'$',34),-70+i*70,-54)).join('')}),0,lp(-260,0,cl((t-d+.3)/.3)),kk):'';
 return G(guy(C.mt,2,t>d+.3?'sad':'happy'),236,GY,.74)+G(kard('Delta'),318,1150,.3,6)+G(scales(a,l,r,240),540,GY,1.07)}
function both(t){const a=F('both')+.55,m=W('both',.62);let b=G(pass('tickets'),286,1130,on(t,F('both')+.25)*.78*(1+.12*back(P(t,m,.4))),-2)+G(amex(),776,GY,.86)+G(jet(1),580,820,1.02,Math.sin(t*3)*1.2)+tag('2026',212,556,on(t,F('both')+.3),170,58,C.pl,C.wh);
 b+=fly(t,a,8,.3,.6,[300,1040],[470,740],20,32)+fly(t,a,8,.3,.6,[776,920],[640,740],20,32)+fly(t,m-.1,16,.09,.6,[300,1040],[470,740],20,32)+fly(t,m-.1,16,.09,.6,[776,920],[640,740],20,32);
 return b+G(arrow(),556,1130,on(t,m+.1)*1.1)}
function gas(t){const m=W('fuel',.2),n=t<m?5:Math.min(8,5+Math.floor((t-m)/.22)+1);let b=tag('fuel price',580,610,on(t,m-.1),300,84,C.wh,C.tm)+G(arrow(),846,610,on(t,m+.15)*(1+.06*Math.sin(t*9)))+G(jet(),690,GY,1)+`<path d="M330 1190C400 1290 480 1240 560 1130" stroke="${C.pl}" stroke-width="16" fill="none" stroke-linecap="round"/>`+G(M('drum',()=>{S(480);return cr(-112,-300,224,300,C.pl,5)+cr(-122,-306,244,26,C.p2,3,'')+cr(-122,-26,244,26,C.p2,3,'')+T(0,-176,66,'jet',C.gd)+T(0,-104,66,'fuel',C.gd)}),256,GY,1);
 for(let i=0;i<8;i++)b+=G(big(i,'$',30),256,916-i*52,i<5?on(t,F('fuel')+.2+i*.04):i<n?on(t,m+(i-5)*.22):0);
 return b+fly(t,m+.05,7,.2,.6,[620,1080],[330,860],170,32)}
const PB=()=>W('fuel',.41);
function profit(t){const d=W('fuel',.62),lb=(l,y,z=62)=>T(162,y+z*.35,z,l,C.wh,'start');let b=tag('Delta’s profit',540,556,on(t,PB()+.15),360,68,C.wh,C.tm)+G(slab(816,150),540,712,1,-.5)+G(slab(816,150),540,902,1,.5)+lb('2025',712,54)+lb('2026',884,54)+lb('expected',934,30);
 for(let r=0;r<2;r++)for(let i=0;i<10;i++){const x=352+i*60,y=[712,902][r],u=t-d;if(r&&i==9){b+=G(blob(0,0,26,C.p2,''),x,y);const f=Math.max(0,u);if(y+1500*f*f-260*f<GY)b+=G(coin(i,28),x+f*30,y-260*f+1500*f*f,on(t,PB()+.3+i*.03),f*200)}else b+=G(coin(i,28),x,y,on(t,PB()+.3+i*.03))}
 return b+G(jet(),500,GY,.92)}
const TO=()=>W('airline',.66);
function airline(t){let b=[[300,640,1.1],[600,580,.9],[800,720,1.2]].map(([x,y,k],i)=>G(cloudy(i),x-(t-F('airline'))*(14+i*5),y,k*on(t,F('airline')+.2+i*.1))).join('')+G(guy(C.p2,1,'happy',C.tm),196,GY,.8);return b+(t<TO()?G(jet(),590,GY,1.32):'')}
function boarding(t){let b='';if(t>F('airline')+.2&&t<TO()+.05)for(let i=0;i<6;i++){const a=F('airline')+.25+i*.26,d=1.35,q=P(t,a,d);if(q<=0||q>=1)continue;const L0=i%2,x=lp(L0?1040:40,580+(L0?70:-30),q),y=GY+58-Math.abs(Math.sin(t*14+i))*16,k=Math.min(1,q*8,(1-q)*8)*1.4;b+=G((i==0||i==3?G(person(C.mt,i),0,0):person(CC[[2,1,4,2,0,1][i]],i))+G(mile(),40,-46,.62,Math.sin(t*9+i)*8),x,y,k)}
 const u=t-TO();if(u>0&&u<1.95){const q=u/1.5,x=590+620*Math.pow(q,1.7),y=GY-1400*Math.pow(q,2);b+=G(jet(q>.25?1:0),x,y,1.32,-20*io(cl(q*2)))}return b}
function finale(t){const a=W('big',.12),h=W('big',.6),q=io(P(t,h,.55));let b=G(amex(),272,GY,1)+G(jet(),700,GY,.98)+G(slab(804,156),540,592,1,-.6)+G(slab(108,108,C.p2),row7(0),592,.92);
 for(let i=1;i<7;i++)b+=G(big(i,'$1'),row7(i),592,on(t,F('big')+.25+i*.04));for(let i=0;i<5;i++){const z=io(P(t,a+i*.17,.65)),k=1-P(t,h-.2,.2);if(z>0)b+=G(mile(),lp(700,272,z),lp(1050,790,z)-Math.sin(z*Math.PI)*150,1.1*Math.min(1,z*5)*k)}
 const pl=1+.14*Math.abs(Math.sin(P(t,h+.65,1.1)*Math.PI*2));return b+fly(t,h-.5,11,.16,.65,[300,1190],[545,1110],60,34)+tag('miles',650,770,on(t,a+.1,h-.1),200,70,C.b2,C.pl)+(q>0?G(big(0,'$1'),lp(272,row7(0),q),lp(790,592,q),Math.min(1,q*4)*pl*(1+.12*q)):'')}
const Z=.74;
film({sign:'DELTA',signW:500,front,room:()=>roomBox(C.p2,C.mt),hookY:815,hook:()=>G(hook(),-6,0,1.06,-7),
 cam:[[0,540,GY,1],[W('airline',.4),540,GY,1],[TO()+.25,540,GY,Z],[F('big')-.25,540,GY,Z],[F('big')+.45,540,GY,1],[99,540,GY,1]],
 body:t=>{const x=(a,b,f)=>near(t,a,b)?set(t,a,b-.2,()=>f(t)):'',I=['paid','left','card','miles','buy','hundred','four','perks','fees','pick','before','empty'],D=[paid,left,cards,miles,buy,hundred,four,perks,fees,pick,before,empty];
  return I.map((l,i)=>x(i?F(l):s(l)-1,i<11?F(I[i+1]):F('cash'),D[i])).join('')+x(F('cash'),DO(),lose)+x(DO(),F('both'),weigh)+x(F('both'),F('fuel'),both)+x(F('fuel'),PB(),gas)+x(PB(),F('airline'),profit)+x(F('airline'),F('big'),airline)+x(F('big'),1e4,finale)},
 over:boarding,
 foot:[[0],[s('paid')-.1,'2025: $8.2 billion. This is money coming in, not profit.'],[s('left')-X,'Our math: $58.3 billion of sales in 2025,','leaving out fuel that Delta’s refinery sold to others.'],[s('card')-X],[s('hundred')-X,'An example. $2.24 is the 2025 average for all its cards.'],[s('four')-X,'Our math: the 2025 deal divided by Delta card spending is $3.78.','That includes miles for people with other American Express cards.'],[s('fees')-X,'Yearly fees in 2026: $150 for Gold, up to $650 for Reserve.'],[s('pick')-X],[s('before')-X,'The number of miles can change daily. It can go down too.'],[s('empty')-X,'2025: about 35 million tickets were paid for with Delta miles.','On average, 16 of every 100 Delta seats were empty.'],[s('cash')-X,'From a 2026 study of card fees in general.','American Express says its customers spend more at stores.'],[s('interest')-X,'From a 2023 government report on credit cards in general.','People who pay the full bill usually come out ahead.'],[s('both')-X,'Our math for tickets: 7%, 12%, 15%. American Express: 10%, 16%, 15%.','Growth in the first three quarters of 2026, from a year earlier.'],[s('fuel')-X,'Delta’s forecast from October 2026, before taxes:','about $4.5 billion, from $5.0 billion in 2025 (adjusted).'],[s('airline')-X]]});

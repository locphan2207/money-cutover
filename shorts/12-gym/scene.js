// Sizes that are data: one small person = 100 members, one coin on the bills board = $5,000 a month
const COL=[C.tm,C.p2,C.b2,C.pl,C.b3],x=(t,a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.25,f):'';
const dumb=(c=C.pl)=>M('dumb'+c,()=>{S(31);return cr(-80,-11,160,22,c==C.pl?C.p2:C.pl,3,'s2')+cr(-92,-52,30,104,c,4,'s2')+cr(62,-52,30,104,c,4,'s2')+cr(-116,-34,24,68,c,3,'s2')+cr(92,-34,24,68,c,3,'s2')});
const kettle=()=>M('kettle',()=>{S(32);const o=[],n=[];for(let i=0;i<=14;i++){const a=Math.PI*(1+i/14);o.push([Math.cos(a)*(215+(i%2)*8),-560+Math.sin(a)*225]);n.unshift([Math.cos(a)*125,-545+Math.sin(a)*130])}
 let b=poly([[-240,-380],...o,[240,-380],[150,-380],...n,[-150,-380]],C.pl);const p=[];for(let i=0;i<18;i++){const a=i/18*6.283,R=305*(1+(i%2?.02:-.02));p.push([Math.cos(a)*R,Math.min(-6,-275+Math.sin(a)*R)])}
 return b+poly(p,C.pl)+cr(-205,-395,410,250,C.mt,7,'s2')+T(0,-240,170,'$15',C.pl)+T(0,-172,62,'a month',C.pl)});
// the membership card, 340 x 210
const card=(p,sub='a month')=>M('card'+p+sub,()=>{const g=p=='$25';S(34);return cr(-170,-105,340,210,g?C.gd:C.mt,5)+cr(-170,-105,340,44,C.pl,4,'')+T(-150,-73,31,'GYM',C.wh,'start')+T(0,32,104,p,C.pl)+T(0,78,40,sub,C.pl)});
const mini=g=>M('mini'+g,()=>{S(35);return cr(-21,-14,42,28,g?C.gd:C.mt,2,'s2')+`<rect x="-20" y="-13" width="40" height="8" fill="${C.pl}"/>`});
const mill=(c=C.mt)=>M('mill'+c,()=>{S(36);return poly([[78,-20],[96,-24],[70,-190],[50,-186]],C.p2,'s2')+cr(24,-206,66,40,C.pl,4,'s2')+cr(34,-198,34,20,C.gd,2,'')+cr(-110,-30,220,30,C.pl,4,'s2')+cr(-100,-36,176,14,c,3,'')});
// someone running on a treadmill
const run=(t,c,i,k=1.35)=>G(mill([C.mt,C.tm][i%2]),0,0,k*.86)+G(person(c,i),-12*k,-30*k*.86-Math.abs(Math.sin(t*11+i*1.7))*17,k,6+Math.sin(t*11+i)*5);
const couch=c=>M('couch'+c,()=>{S(37);return cr(-92,-112,184,104,c,6)+cr(-74,-14,14,16,C.pl,1,'')+cr(60,-14,14,16,C.pl,1,'')});
const arms=c=>M('arms'+c,()=>{S(38);return cr(-92,-46,184,38,c,4,'s2')+cr(-112,-76,34,72,c,4,'s2')+cr(78,-76,34,72,c,4,'s2')});
const home=(t,c,i,k,sc=C.p2)=>G(couch(sc)+G(person(c,i,i%3?'happy':'flat'),0,-22,1.08,Math.sin(t*1.6+i)*2)+arms(sc),0,0,k);
const plan=(l,ck,c)=>M('plan'+l+ck.length+c,()=>{S(39);let b=cr(-178,-200,356,400,C.wh,5)+cr(-178,-200,356,96,c,4,'s2')+T(0,-134,58,l,C.wh);for(let i=0;i<28;i++)b+=`<rect x="${-153+(i%7)*45}" y="${-84+Math.floor(i/7)*66}" width="36" height="50" fill="${'#f9c4d0'}"/>`;return b});
const tick=()=>`<path d="M-15 0l11 14l22 -32" stroke="${C.tm}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const front=d=>{S(40);let b=poly(flat(d,zig()),C.mt);S(41);const px=540+d*285;
 b+=cr(px-140,560,280,270,C.wh,6)+cr(px-118,582,236,226,C.p2,5,'s2')+(d<0?G(dumb(C.gd),px,652,.78,-5)+G(dumb(C.tm),px,752,.78,4):G(mill(C.tm),px,800,.95)+G(person(C.mt,2),px-14,772,1.02,7));
 return b+(d<0?cr(390,930,143,330,C.tm,4,'s2')+cr(500,1080,14,70,C.gd,2,'s2'):cr(548,930,143,330,C.tm,4,'s2')+cr(566,1080,14,70,C.gd,2,'s2'))};
const bill=l=>M('bill'+l,()=>{S(80+l.length);return cr(-105,-120,210,240,C.wh,5,'s2')+cr(-105,-120,210,72,C.pl,4,'')+T(0,-68,l.length>5?42:52,l,C.gd)+[0,1,2].map(i=>`<rect x="-74" y="${-20+i*38}" width="${[148,110,90][i]}" height="13" fill="${C.b2}"/>`).join('')});
// the bills board: 20 places, each $5,000
const SL=i=>[-315+(i%10)*70,20+Math.floor(i/10)*68],BY=602;
const board=(l='$100,000 a month')=>M('brd'+l,()=>{S(42);let b=cr(-390,-108,780,230,C.pl,7);b+=T(-352,-40,62,l,C.gd,'start');for(let i=0;i<20;i++){const[a,c]=SL(i);S(300+i);b+=blob(a,c,27,C.p2,'')}return b});
const slot=(i,k=1)=>{const[a,c]=SL(i);return G(coin(i,30),540+a,BY+c,k)};
const paid=(k,X=822,Y=540)=>G(M('paid',()=>{S(43);return cr(-84,-39,168,78,C.mt,4,'s2')+T(0,21,60,'paid',C.pl)}),X,Y,k,5);
const you=(m,k=1.02,xx=0)=>G(guy(C.mt,0,m,C.tm),xx,0,k);

// times
const BD=W('own',.51),F0=s('few'),TG=W('few',.44),MN=W('many',.5),EA=W('bills',.02),FL=W('bills',.36),PD=W('bills',.78);
const FT=s('fit')-.15,GO=W('fit',.5),M0=s('month')-.1,SIX=W('month',.42),WH=s('why')-.15,PL=W('why',.2),RL=W('why',.4),SM=W('why',.57),SH=s('share')-.12,LF=s('left')-.15,MC=W('left',.76),CD=s('card')-.13,TW=s('two')-.1,FE=s('fee')-.1,TT=s('total')-.15,TS=s('test')-.2,EN=s('end')-.45;
const crowd=(i,c=14)=>[163+(i%c)*58,905+Math.floor(i/c)*84];
const TEN=[0,1,2,3,4,5,6,7,8,9].map(i=>(i<5?28:56)+(i%5)*3),REST=[...Array(70).keys()].filter(i=>!TEN.includes(i)).reverse(),PLACE=[...TEN,...REST],ORDER=[...Array(70).keys()].sort((a,b)=>PLACE[a]-PLACE[b]);
// 1. your gym's bills, and who shares them
function gym(t){let b='';
 // rent, staff and other bills drop in, then turn into one board
 ['rent','staff','other bills'].forEach((l,i)=>{const a=W('own',[.29,.36,.41][i]),u=P(t,a-.12,.26),g=io(P(t,BD-.12,.3));if(u>0&&g<1)b+=G(bill(l),lp([290,540,790][i],540,g),lp(lp(-200,640,u*u),BY,g),1.12*(1-g*.6),[-4,3,-3][i]+Math.sin(P(t,a+.14,.3)*9)*2)});
 b+=G(board(),540,BY,back(P(t,BD+.1,.35))*(t>W('own',.83)&&t<F0?1+.05*Math.max(0,Math.sin((t-W('own',.83))*9)):1));
 // you and your machines
 const y=on(t,s('own')+.05,F0-.35);
 if(y>0)b+=G(you(t>BD+.2?'o':'happy',1.08),540,GY,y,Math.sin(t*3)*1.2)+G(mill(C.tm),288,GY,1.35*y)+G(mill(C.mt),795,GY,1.35*y)+tag('you',540,792,on(t,s('own')+.2,W('own',.27)),170,70,C.wh,C.pl);
 // 10 little people are 1,000 members, 70 are 7,000
 const sh=io(P(t,MN-.35,.45));
 for(const i of ORDER){const[X,Y]=crowd(PLACE[i]),k=i<10?on(t,F0-.05+i*.05,1e9,.3):back(P(t,MN-.05+(i-10)*.016,.28));if(k<=0)continue;
  const X0=220+(i%5)*160,Y0=1030+Math.floor(i/5)*208,PP=P(t,FL+(i%21)*.05,.25);
  b+=G(person(COL[(i*3+(i>>2))%5],i,i<10&&t>TG&&t<MN?'sad':'happy'),i<10?lp(X0,X,sh):X,(i<10?lp(Y0,Y,sh):Y)-(PP<1?Math.sin(PP*Math.PI)*12:0),k*(i<10?lp(1.55,.8,sh):.8),Math.sin(t*3+i)*2)}
 // $100 each: ten pieces fall out of the board
 for(let i=0;i<10;i++){const q=P(t,TG+.12+i*.06,.4),f=on(t,TG+.1+i*.06,MN-.4,.1);if(f>0)b+=tag('$100',lp(540,220+(i%5)*160,io(q)),lp(BY,1010+Math.floor(i/5)*208,q*q),f,132,46,C.tm,C.wh)}
 // money comes in: 21 coins of $5,000. 20 cover the bills
 for(let i=0;i<21;i++){const a=FL+i*.055,q=P(t,a,.5);if(q<=0)continue;const[X,Y]=crowd(i*3+5),[u,v]=i<20?[540+SL(i)[0],BY+SL(i)[1]]:[894,772];b+=G(coin(i,30),lp(X,u,io(q)),lp(Y-60,v,io(q))-Math.sin(q*Math.PI)*70,Math.min(1,q*6))}
 b+=tag('1,000 members',540,780,on(t,F0-.05,MN-.4),400,58,C.wh,C.pl)+tag('7,000 members',540,780,on(t,MN,EA-.1),400,64,C.wh,C.tm)+tag('$15 each',540,780,on(t,EA+.05,FL-.05),300,64,C.mt,C.pl)+tag('$105,000 a month',540,780,on(t,FL+.1),500,60,C.mt,C.pl);
 return b+paid(back(P(t,PD,.25)))}
function walkers(t){// however many people come, the board stays the same
 let b='';const a=W('own',.76);for(let i=0;i<12;i++){const q=P(t,a+(i<1?0:.2+i*.05),1.25);if(q>0&&q<1){const d=i%2?1:-1;b+=G(person([C.tm,C.p2,C.wh,C.pl,C.mt][i%5],i),d>0?lp(-80,1160,q):lp(1160,-80,q),1318+(i%3)*28-Math.abs(Math.sin(t*14+i))*18,1.35,Math.sin(t*14+i)*7)}}return b}
// 2. 7,000 would never fit. About 600 come
const SIXERS=[45,42,48,65,62,68],spot=j=>[270+(j%3)*270,j<3?905:GY];
const jam=(i)=>[166+(i%10)*83+(Math.floor(i/10)%2?14:-10),1250-(6-Math.floor(i/10))*113];
const shelf=()=>M('shelf',()=>{S(44);return cr(120,0,840,30,C.pl,5,'s2')});
function fit(t){let b='';const g=on(t,GO+.35);
 b+=G(shelf(),0,905,g>0?1:0)+tag('about 600 a day',540,552,on(t,W('fit',.78)),560,72,C.mt,C.pl);
 for(let j=0;j<6;j++)if(g>0)b+=G(mill([C.mt,C.tm][j%2]),...spot(j),1.35*g);
 for(let i=0;i<70;i++){const[X,Y]=jam(i),k=back(P(t,FT+.05+(6-Math.floor(i/10))*.07+rnd(i)*.08,.3)),z=SIXERS.indexOf(i),sq=Math.sin(t*17+i*2)*(t<GO?3.5:0);if(k<=0)continue;
  if(z>=0){const q=io(P(t,GO+.25,.5)),[u,v]=spot(z),r=q>=1;b+=G(person(COL[i%5],i,t<GO?'o':'happy'),lp(X,u-16,q)+sq,lp(Y,v-36,q)-(r?Math.abs(Math.sin(t*11+z*1.7))*18:0),1.32*k,r?6+Math.sin(t*11+z)*5:sq)}
  else{const q=P(t,GO+rnd(i)*.25,.6),d=X<540?-1:1;if(q<1)b+=G(person(COL[i%5],i,rnd(i)>.5?'o':'sad'),X+sq+d*q*q*1100,Y-Math.sin(q*Math.PI)*90,1.32*k,sq+d*q*40)}}
 return b}
function spill(t){let b='';const L=[[70,700,-24],[1010,640,22],[46,930,-30],[1036,900,26],[200,398,-6],[330,402,5],[770,400,-4],[900,398,8],[90,1290,-6],[985,1295,8]];
 L.forEach(([X,Y,r],i)=>{const k=back(P(t,FT+.55+i*.07,.3)),q=P(t,GO+rnd(i)*.2,.6),d=X<540?-1:1;if(k>0&&q<1)b+=G(person([C.tm,C.p2,C.wh,C.pl,C.mt][i%5],i,'o'),X+d*q*q*900,Y+Math.sin(t*15+i)*4-Math.sin(q*3.14)*80,1.32*k,r+Math.sin(t*13+i)*5)});return b}
// 3 and 5. ten members: six stay home, four go. The same picture comes back when the coins cross over
const topX=i=>235+i*203,HX=i=>255+(i%3)*285,HY=i=>i<3?1080:1250;
function ten(t,a,b0,back2){let b=G(shelf(),0,806);
 for(let i=0;i<4;i++)b+=G(run(t,COL[[0,1,4,2][i]],i,1.25),topX(i),808,back2?1:back(P(t,a+.05+i*.04,.3)));
 for(let i=0;i<6;i++){const f=back2?1:P(t,SIX+i*.07,.36),w=f<=0||f>=1?1:Math.max(.06,Math.abs(Math.cos(f*Math.PI)));const k=back2?1:back(P(t,a+.15+i*.03,.3));b+=G(G(f>.5?home(t,COL[(i+1)%5],i,1.02,C.mt):person(COL[(i+1)%5],i),0,0,w,0,1),HX(i),HY(i),k*(f>.5?1:1.35))}
 return b}
const month=t=>{const d=Math.max(1,Math.min(30,Math.ceil(P(t,s('month')+.1,2.6)*30)));return ten(t,M0,WH)+tag('day '+d,540,532,on(t,M0+.1),250,72,C.tm,C.wh)+tag('0 visits',540,877,on(t,W('month',.72)),280,56,C.wh,C.tm)};
function share(t){let b=ten(t,SH,LF,1)+tag('work out',540,532,on(t,SH+.2),330,68,C.mt,C.pl);
 for(let i=0;i<6;i++)b+=fly(t,W('share',.3)+i*.11,4,.36,.75,[HX(i),HY(i)-110],[topX([0,1,3,0,2,3][i])+20,690],60,24);return b+tag('stay home',540,877,on(t,SH+.2),340,56,C.wh,C.tm)}
// 4. why they keep paying: the plan and what happens, then a card too small to cut
const TK=[1,3,5,8,10,12,15,17,19,24],TR=[2,9,16,25],cell=j=>[-135+(j%7)*45,-59+Math.floor(j/7)*66];
const cal=(l,list,c,t,a,gap)=>plan(l,list,c)+list.map((j,i)=>G(tick(),...cell(j),1.05*back(P(t,a+i*gap,.2)))).join('');
function why(t){let b='';const o=SM-.05,sm=io(P(t,W('why',.68),.55)),mood=t>W('why',.8)?'flat':t>RL?'o':'happy';
 b+=G(cal('my plan',TK,C.p2,t,PL+.3,.07),335,686,.94*on(t,PL,o),-3)+G(cal('real life',TR,C.tm,t,RL+.4,.16),745,686,.94*on(t,RL,o),3);
 // paying again and again
 b+=fly(t,s('why')+.1,5,.2,.6,[540,1000],[540,600],0,34);
 b+=G(card('$15'),540,lp(678,735,sm),on(t,WH+.15,PL-.1)*1.25+back(P(t,SM,.35))*lp(1.65,.42,sm),-3+Math.sin(t*2)*1.5);
 // scissors come to cut it, then give up
 const c=io(P(t,SM+.25,.4)),z=P(t,W('why',.84),.5);if(c>0&&z<1)b+=G(scis(z>0?8:10+9*Math.abs(Math.sin(t*9)),C.pl,C.tm,C.wh),lp(1250,lp(910,740,sm),c)+z*120,750+z*z*390,1.15,-90+z*70);
 return b+G(couch(C.mt),540,GY,2.3)+G(guy(C.p2,1,mood),540,GY+30,1.04,Math.sin(t*2.5)*1.4)+G(arms(C.mt),540,GY,2.3)}
// 6 and 10. the bills board again: one coin left, then thirteen
const oldMill=()=>M('old',()=>{S(45);return G(cr(-110,-30,220,30,C.pl,4,'s2')+cr(-100,-36,70,14,C.b3,3,'')+cr(-10,-36,86,14,C.b3,3,'',),0,0,1,-5)+poly([[78,-20],[96,-24],[126,-176],[106,-182]],C.p2,'s2')+G(cr(-33,-20,66,40,C.pl,4,'s2')+`<path d="M-16 -10l12 9l-7 9l18 -4" stroke="${C.wh}" stroke-width="4" fill="none"/>`,150,-160,1,38)+`<path d="M-60 -40l14 -34M-46 -40l30 -26" stroke="${C.pl}" stroke-width="6" stroke-linecap="round"/>`});
const X13=i=>[185+(i%5)*76,866+Math.floor(i/5)*68];
function money(t,big){const a=big?TT:LF,m=W('total',.46);let b=G(board('bills: $100,000'),540,BY,1);
 for(let i=0;i<20;i++)b+=slot(i,back(P(t,a+.22+i*.018,.2)));
 b+=paid(1);
 if(!big){const h=P(t,W('left',.4),.5);b+=tag('$105,000 a month',540,790,on(t,LF+.3),500,56,C.mt,C.pl)+G(you(t>W('left',.5)?'sad':'flat',1.02),330,GY,1,Math.sin(t*3)*1.2)+G(coin(0,30),lp(894,424,io(h)),lp(790,1108,io(h))-Math.sin(h*Math.PI)*60,1.05);
  b+=G(oldMill(),670,GY,1.4*back(P(t,LF+.35,.3)),t>MC&&t<MC+.9?Math.sin(t*34)*3:0);
  if(t>MC)b+=tag('old',640,1030,on(t,MC),170,64,C.tm,C.wh)}
 else{for(let i=0;i<13;i++){const q=P(t,m-.5+i*.06,.4);if(q>0){const[X,Y]=X13(i);b+=G(coin(i,30),X,lp(780,Y,q*q),1)}}
  b+=tag('$165,000 a month',540,780,on(t,m),500,60,C.mt,C.pl)+G(you(t>m?'happy':'flat',1),760,GY-(t>m+.4?Math.abs(Math.sin(t*8))*14:0),1,Math.sin(t*4)*2)+G(t>m+.9?mill(C.tm):oldMill(),320,GY,1.05*flip(t,m+.72),0,1.05)+tag('new',290,1130,on(t,m+1.1),150,50,C.mt,C.pl);}
 return b}
// 7. the $25 card opens every gym, and brings a friend
const GX=[265,540,815];
function pricier(t){let b='';GX.forEach((X,i)=>b+=G(office('Planet Fitness',[C.p2,C.tm,C.mt][i],226,330),X,GY,on(t,W('card',.4)+i*.16)));
 const u=io(P(t,W('card',.38),.4));
 return G(card('$25'),540,lp(690,625,u),back(P(t,W('card',.12),.35))*lp(1.75,1.25,u),-3+Math.sin(t*2.4)*1.6)+b+(u<1?G(you('happy',1),540,GY,1-u):'')}
function hop(t){const a=W('card',.5),h=.42;if(t<a-.1||t>TW)return'';const q=(t-a)/h,i=Math.max(0,Math.min(2,Math.floor(q))),f=q>=0&&q<3?Math.min(1,(q-i)/.75):1;const P0=[-60,...GX],X=q<0?-60:lp(P0[i],P0[i+1],io(f)),Y=1330-Math.sin(f*Math.PI)*110,out=io(P(t,TW-.25,.3));if(q<0)return'';
 const bx=io(P(t,W('card',.84),.3));return G(person(C.wh,1),X-bx*70,Y+20,2*(1-out),Math.sin(t*8)*4)+G(mini(1),X-bx*70+44,Y-90,1.5*(1-out),10)+G(person(C.pl,2),X+95,1350-Math.abs(Math.sin(t*8))*14,2*back(P(t,W('card',.87),.3))*(1-out),-Math.sin(t*8)*4)+tag('+ friend',X+10,1080,on(t,W('card',.9),TW-.2),240,54,C.wh,C.tm)}
const three=t=>[0,1,2].map(i=>{const X=265+i*275,a=W('two',.12)+i*.2,g=i<2&&t>a+.18,f=i<2?flip(t,a):1;return G(guy([C.p2,C.tm,C.b2][i],i,'happy'),X,GY,1.3,Math.sin(t*3+i)*1.5)+G(G(card(g?'$25':'$15'),0,0,f*.74,0,.74),X,1095,back(P(t,TW+.12+i*.06,.3)),[-3,2,-2][i])}).join('')+tag('2 out of 3',540,610,on(t,W('two',.35)),440,84,C.gd,C.pl);
// 8. every month a payment, and one more once a year
const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function year(t){let b=M('yr',()=>{S(46);return cr(-385,-350,770,680,C.wh,7)+cr(-385,-350,770,120,C.p2,5,'s2')+T(0,-264,82,'1 year',C.wh)+MO.map((m,i)=>{S(320+i);return cr(-360+(i%4)*183,-205+Math.floor(i/4)*176,170,158,'#f9c4d0',3,'')+T(-275+(i%4)*183,-160+Math.floor(i/4)*176,44,m,C.pl)}).join('')});
 for(let i=0;i<12;i++)b+=G(coin(i,40),-275+(i%4)*183,-98+Math.floor(i/4)*176,back(P(t,FE+.35+i*.085,.22)));
 b=G(b,540,890,1,-1);const k=P(t,W('fee',.42),.26);if(k>0)b+=G(M('fee',()=>{S(47);return cr(-205,-120,410,240,C.tm,6)+T(0,18,150,'$49',C.wh)+T(0,86,52,'yearly fee',C.wh)}),648,955,lp(2.6,1.12,k*k),lp(20,-7,k));return b}
// 9. $10 again: each new member pays less, more join, and the pile is still shorter
const Q=W('test',.3),T10=W('test',.5),JN=W('test',.64),OV=W('test',.75),SG=W('test',.18);
function test(t){const p10=t<SG+.18||t>T10+.18,yr=t<SG+.05?'until 2024':t<Q?'since 2024':'2026';let b=G(G(card(p10?'$10':'$15'),0,0,flip(t,SG)*flip(t,T10),0,1),lp(540,345,io(P(t,Q-.1,.4))),lp(800,625,io(P(t,Q-.1,.4))),lp(2,1.15,io(P(t,Q-.1,.4))),-3+Math.sin(t*2)*1.4);
 b+=tag(yr,540,1110,on(t,TS+.3,SG),430,72,C.wh,C.pl)+tag(yr,540,1110,on(t,SG+.25,Q-.1),430,72,C.wh,C.pl)+tag('2026',345,805,on(t,Q+.15),230,60,C.wh,C.pl);
 if(t<Q)return b;
 // joiners in front, each with a stack of coins. The pile on the right adds them all up
 let n=0;const per=t>T10+.3?2:3,px=822,cy=j=>GY-22-j*31;
 [4,5,6,7,0,1,2,3].forEach(i=>{const a=i<6?Q+.2+i*.08:JN+(i-6)*.22,q=P(t,a,.4);if(q<=0)return;const X=190+(i%4)*132,Y=i<4?1246:1052;b+=G(person(COL[i%5],i),X,Y-(q<1?Math.abs(Math.sin(t*14))*16:0),1.35*back(q)*(i<6?1:1+.25*Math.sin(P(t,a+.3,.35)*Math.PI)),Math.sin(t*3+i)*2);
  if(q>=1)for(let j=0;j<per;j++)b+=G(M('sl'+j,()=>{S(330+j);return cr(-24,-7,48,15,j%2?C.gd:C.g2,2,'s2')}),X+4,Y-16-j*15);});
 for(let i=0;i<8;i++){const a=i<6?Q+.5+i*.08:JN+.45+(i-6)*.22;if(t>a+.15)n+=t<a+.3?1:per}
 const full=t<T10+.3?18:Math.max(12,n);const N=t<T10+.3?n:full;
 for(let j=0;j<18;j++){const gone=t>T10+.3&&j>=N,f=j>=12?P(t,T10+.3+(17-j)*.04,.45):0;if(j<N)b+=G(M('big'+j%5,()=>{S(340+j%5);return cr(-82,-14,164,29,j%2?C.gd:C.g2,3,'s2')}),px+(rnd(j)-.5)*10,cy(j));else if(gone&&t<JN+9){b+=G(M('gap'+j%5,()=>{S(340+j%5);return cr(-82,-14,164,29,'#f9c4d0',3,'')}),px+(rnd(j)-.5)*10,cy(j));if(f<1)b+=G(M('big'+j%5,()=>{S(340+j%5);return cr(-82,-14,164,29,j%2?C.gd:C.g2,3,'s2')}),px-f*60,cy(j)+f*f*700,1-f*.3,f*50)}}
 const l=on(t,T10-.35);if(l>0)b+=`<path d="M690 ${cy(17)-18}H950" stroke="${C.tm}" stroke-width="10" stroke-dasharray="26 16"/>`+tag('at $15',822,cy(17)-66,l,220,56,C.tm,C.wh);
 b+=tag('not enough',594,cy(16)+92,on(t,W('test',.84)),240,45,C.tm,C.wh);
 return b}
// 11. the whole answer on 70 people: they share the bill, 42 aren't there, 48 have the pricier card
const AW=[...Array(70).keys()].sort((a,b)=>rnd(a+5)-rnd(b+5)),away=new Set(AW.slice(0,42)),RI=new Set([...Array(70).keys()].sort((a,b)=>rnd(a+301)-rnd(b+301)).slice(0,48));
function answer(t){let b=G(board('bills: $100,000'),540,BY,1);const go=W('end',.54),up=W('end',.73);
 for(let i=0;i<20;i++){const q=P(t,W('end',.27)+i*.05,.5);if(q>0){const[X,Y]=crowd(i*3+5);b+=G(coin(i,30),lp(X,540+SL(i)[0],io(q)),lp(Y-60,BY+SL(i)[1],io(q)),Math.min(1,q*6))}}
 for(let i=0;i<70;i++){const[X,Y]=crowd(i),k=back(P(t,EN+.1+(i%14+Math.floor(i/14))*.02,.28)),q=away.has(i)?P(t,go+rnd(i)*.45,.35):0,a=up+rnd(i+40)*.55,g=RI.has(i)&&t>a+.18;
  if(q<1)b+=G(person(COL[(i*3+(i>>2))%5],i),X,Y+q*q*10,.8*k*(1-q),Math.sin(t*3+i)*2);b+=G(G(mini(g?1:0),0,0,RI.has(i)?flip(t,a):1,0,1),X,Y-30,k*lp(1.02,1.22,q))}
 return b+paid(back(P(t,W('end',.47),.25)))+tag('only $15',540,780,on(t,EN+.2,W('end',.27)),300,64,C.mt,C.pl)+tag('7,000 members',540,780,on(t,W('end',.27)+.05,go-.05),400,60,C.wh,C.tm)+tag('not there',540,780,on(t,go+.1,up-.05),330,60,C.wh,C.tm)+tag('$25',540,780,on(t,up+.1),190,64,C.gd,C.pl)}
film({sign:'GYM',signW:420,cut:[C.pl,C.gd,C.wh],front,room:()=>roomBox(C.pl,C.p2),hook:()=>G(kettle(),0,0,.98),
 cam:[[0,540,GY,1],[FT,540,GY,1],[FT+.6,540,GY,.86],[GO+.1,540,GY,.86],[GO+.7,540,GY,1],[99,540,GY,1]],
 body:t=>x(t,s('own')-1,FT,()=>gym(t))+x(t,FT,M0,()=>fit(t))+x(t,M0,WH,()=>month(t))+x(t,WH,SH,()=>why(t))+x(t,SH,LF,()=>share(t))+x(t,LF,CD,()=>money(t))+x(t,CD,TW,()=>pricier(t))+x(t,TW,FE,()=>three(t))+x(t,FE,TT,()=>year(t))+x(t,TT,TS,()=>money(t,1))+x(t,TS,EN,()=>test(t))+x(t,EN,1e4,()=>answer(t)),
 over:t=>walkers(t)+(t>FT&&t<M0?spill(t):'')+hop(t),
 foot:[[0],[s('own')-.1,'Our estimate, from gyms the company runs itself, 2025.','Leaves out building the gym and buying the machines.'],[s('few')-.1,'A made-up example.'],[s('many')-.1,'September 2026: 21.5 million members, 2,962 gyms. Our math.'],[s('bills')-.1,'An example, if everyone paid $15. Our math.'],[s('fit')-.1,'2025: more than 650 million workouts. Our math, for each gym.'],[s('month')-.1,'Planet Fitness, 2024: about 40% came in a 30-day period.'],[s('why')-.1,'Going less than planned: a 2006 study of three other US gyms.','Small price: an analyst’s view, CNN, 2022, when it was $10.'],[s('share')-.1],[s('left')-.1,'The same example, with everyone paying $15.'],[s('card')-.1,'The PF Black Card, $24.99 a month for new members.'],[s('two')-.1,'Third quarter of 2026: about 68% of members.'],[s('fee')-.1,'Its December 2026 offer says up to $59.'],[s('total')-.1,'Money coming in, before any bills. Average for the middle third','of gyms the company runs itself, 2025.'],[s('test')-.1,'$10 for new members, for two weeks around early September 2026.','It paid off in some places, but not across all gyms.'],[s('end')-.1,'Not there: in a 30-day period, 2024.','Pay more: about 68% have the $24.99 membership, late 2026.']]});

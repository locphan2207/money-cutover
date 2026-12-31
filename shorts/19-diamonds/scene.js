// Every diamond is the same mint drawing, because they look the same. Tomato is always the lab, purple is always the mines and De Beers.
// On the counter 1 coin is $100: 4 and 37 today, 39 and 59 in 2018. The heap is 250 blocks, 1 ton each.
const LT='#cdeee4',DK='#6dbda8',f3=(p,c)=>poly(p,c,'');
const facets=()=>f3([[-56,-81],[-100,-38],[-40,-38]],LT)+f3([[-56,-81],[0,-81],[-40,-38]],C.mt)+f3([[0,-81],[-40,-38],[40,-38]],C.wh)+f3([[56,-81],[0,-81],[40,-38]],LT)+f3([[56,-81],[100,-38],[40,-38]],DK)+f3([[-100,-38],[-40,-38],[0,81]],C.mt)+f3([[-40,-38],[40,-38],[0,81]],LT)+f3([[100,-38],[40,-38],[0,81]],DK);
const OUTL=[[-58,-84],[58,-84],[104,-38],[0,86],[-104,-38]];
const gem=(w,x,y,r=0)=>w<=0?'':G(M('gem',()=>poly(OUTL,DK)+facets()),x,y,w/200,r);
const gs=(w,x,y,r=0)=>w<=0?'':G(M('gs',()=>poly(OUTL,DK,'')+f3([[-56,-81],[56,-81],[100,-38],[-100,-38]],LT)+f3([[-40,-38],[0,-81],[40,-38]],C.wh)+f3([[-100,-38],[40,-38],[0,81]],C.mt)),x,y,w/200,r);
const star=(x,y,k,c=C.gd)=>k<=0?'':G(M('st'+c,()=>{S(21);return poly([[0,-40],[9,-9],[40,0],[9,9],[0,40],[-9,9],[-40,0],[-9,-9]],c,'s2')}),x,y,k);
const twinkle=(t,x,y,w,k=1)=>[[-.52,-.34],[.5,-.42],[.56,.2],[-.42,.3]].map(([a,b],i)=>star(x+a*w,y+b*w,k*Math.max(0,Math.sin(t*4.2+i*1.7))*w/260)).join('');
const heart=(x,y,k,r=0)=>k<=0?'':G(M('hrt',()=>{S(23);return poly([[0,46],[-46,2],[-48,-26],[-28,-44],[-8,-38],[0,-22],[9,-38],[29,-44],[48,-25],[45,3]],C.tm,'s2')}),x,y,k,r);
const fgem=(t,a,n,gap,d,[x0,y0],[x1,y1],h=140,w=62,sp=30)=>{let b='';for(let i=0;i<n;i++){const q=P(t,a+i*gap,d);if(q>0&&q<1)b+=gs(w*Math.min(1,q*7,(1-q)*7),lp(x0,x1,q)+(rnd(i+9)-.5)*sp,lp(y0,y1,q)-Math.sin(q*Math.PI)*h,(q-.5)*70)}return b};
const sce=(t,a,b,f)=>t>a-.05&&t<b+.12?set(t,a,b-.2,f):'',lv=(t,F)=>1-io(P(t,F-.2,.25));
const brown='#7a4a2a';
// a lab machine, 300 x 470. The window is centred on 0,-290. c: whose machine
const lab=(c=C.tm,d=C.td)=>M('lab'+c,()=>{S(30);return cr(-120,-24,50,26,C.pl,3,'')+cr(70,-24,50,26,C.pl,3,'')+cr(-46,-512,92,60,d,4,'s2')+cr(-150,-466,300,448,c,6)+cr(-116,-420,232,250,C.wh,4,'s2')+cr(-100,-404,200,218,C.pl,4,'')+cr(-116,-146,122,92,C.wh,3,'s2')+T(-55,-82,58,'lab',C.pl)+`<circle cx="52" cy="-122" r="17" fill="${C.pl}"/><circle cx="100" cy="-122" r="17" fill="${C.wh}"/>`+cr(30,-88,92,28,d,3,'')});
const grow=(t,q,w=150)=>{let b='';if(q<1&&q>0)for(let i=0;i<9;i++){const u=(t*1.3+i/9)%1;b+=`<circle cx="${(-80+(i*47)%160)*(1-u*.7)}" cy="${-395+u*95}" r="6" fill="${C.b2}"/>`}return b+gem(w*q,0,-290)};
// a mine: a mound of rock with a way in, 250 wide. 
const mine=(k=0)=>M('mine'+k,()=>{S(34+k);return poly([[-135,4],[-118,-70],[-78,-128],[-34,-150],[22,-172],[66,-140],[104,-92],[134,4]],C.p2)+poly([[-78,-128],[-34,-150],[-8,-100],[-52,-84]],C.b3,'')+poly([[66,-140],[104,-92],[84,-60],[52,-96]],C.b3,'')+cr(-52,-98,104,102,C.wh,3,'s2')+cr(-38,-84,76,88,C.pl,3,'')});
const pick=()=>M('pick',()=>{S(37);return cr(-9,-170,18,180,brown,2,'s2')+poly([[-92,-138],[-50,-176],[0,-186],[50,-176],[92,-138],[46,-156],[0,-160],[-46,-156]],C.pl,'s2')});
const miner=(m,k=1)=>guy(C.b2,k,m,C.gd);
// reaching up. up: 0 arms down, 1 up
const armsUp=(c,k,m,up)=>{const arm=d=>G(M('arm'+c+k+d,()=>{S(161);return cr(-17,-128,34,132,c,3,'s2')+blob(0,-140,23,SK[k%3])}),d*58,-238,1,lp(168*d,14*d,up));return arm(-1)+arm(1)+guy(c,k,m)};
const deb=(h=300)=>office('De Beers',C.p2,330,h);
// De Beers' vault, 300 x 360. n gems inside, op: door 0 shut, 1 open
const vault=(n,op)=>{let b=M('vlt',()=>{S(40);return cr(-150,-360,300,360,C.p2,5)+cr(-126,-22,60,24,C.pl,3,'')+cr(66,-22,60,24,C.pl,3,'')+blob(0,-180,126,C.wh)+`<circle cx="0" cy="-180" r="104" fill="${C.pl}"/>`+cr(-160,-424,320,84,C.wh,4,'s2')+T(0,-361,60,'De Beers',C.pl)});
 const at=[[0,-105],[-44,-112],[44,-112],[-66,-146],[-22,-146],[22,-146],[66,-146],[-76,-184],[-38,-184],[0,-184],[38,-184],[76,-184],[-54,-222],[-18,-222],[18,-222],[54,-222],[-26,-256],[26,-256]];
 for(let i=0;i<Math.min(at.length,n);i++)b+=gs(46,at[i][0],at[i][1],(rnd(i)-.5)*30);
 return b+G(M('vdr',()=>{S(42);let d=blob(108,0,122,C.b3)+`<circle cx="108" cy="0" r="78" fill="${C.b2}"/>`;return d+cr(96,-60,24,120,C.gd,2,'s2')+cr(48,-12,120,24,C.gd,2,'s2')+blob(108,0,24,C.g2)}),-108,-180,lp(1,-.62,op),0,1)};
// a pole with the price sliding up and down it
const pole=(x,y0,y1)=>M('pole'+x,()=>{S(44);let b=cr(x-15,y0,30,y1-y0,C.pl,3,'s2');for(let y=y0+36;y<y1-20;y+=52)b+=cr(x+15,y,30,9,C.pl,1,'');return b});
// the shop counter: a diamond on each side, and a dark window of coins under each. nl, nr: coins showing
const CL=318,CR=762,CY=905,stand=c=>M('std'+c,()=>{S(47);return cr(-92,-34,184,36,c,4,'s2')+cr(-58,-58,116,28,c==C.tm?C.td:C.pl,3,'s2')});
const wind=x=>M('win'+x,()=>{S(48);return cr(x-190,950,380,258,C.pl,4,'')});
const counter=(t,o)=>{let b=(o.mid||'')+M('ctr',()=>{S(49);return cr(124,CY+16,832,GY-CY-14,C.b2,4)+cr(108,CY,864,38,C.pl,4,'s2')})+wind(CL)+wind(CR);
 const cs=(x,n)=>{let r='';for(let i=0;i<Math.ceil(n);i++){const k=Math.min(1,n-i);r+=G(coin(i,17),x+(i%10-4.5)*35.5,1181-Math.floor(i/10)*37,k)}return r};
 return b+cs(CL,o.nl||0)+cs(CR,o.nr||0)+((o.nl||o.nr)?tag('1 coin = $100',540,1233,o.key??1,250,34,C.wh,C.pl):'')+G(stand(C.tm),CL,CY+4)+G(stand(C.p2),CR,CY+4)};
const GW=250,G0=CY-54-GW*.43;
const cnt=(t,a,d,n)=>n*io(P(t,a,d));

const front=d=>{S(50);let b=poly(flat(d,zig()),C.p2);S(51);
 const X=d<0?90:752;b+=cr(X,560,240,330,C.wh,5)+cr(X+20,580,200,290,C.pl,4,'');
 b+=G(ring(),X+120,775,1.25)+cr(X+20,846,200,26,C.b2,3,'');
 for(let i=0;i<6;i++)b+=cr((d<0?58:548)+i*80,424,81,92,i%2?C.wh:C.mt,3,'s2');
 return b+(d<0?cr(392,960,142,300,C.tm,4,'s2')+cr(500,1090,14,66,C.gd,2,''):cr(547,960,142,300,C.tm,4,'s2')+cr(566,1090,14,66,C.gd,2,''))};
// a ring with a diamond, standing in the middle of its band
const ring=()=>M('ring',()=>`<circle cx="0" cy="14" r="42" fill="none" stroke="${C.gd}" stroke-width="13" filter="url(#s2)"/>`+gs(62,0,-44));
const ringS=()=>M('ringS',()=>`<circle cx="0" cy="9" r="14.5" fill="none" stroke="${C.gd}" stroke-width="6"/>`+gs(32,0,-13));

const F1=e('price')+.28,F2=e('lab')+.22,F3=e('dig')+.28,F4=e('one')+.2,F5=e('hold')+.2,F6=e('ads')+.2,F7=e('both')+.34,F8=W('loose',.495),F9=e('loose')+.28,F10=e('grow')+.2,F11=e('race')+.28,F12=W('rings',.675),F13=e('rings')+.2,F14=e('down')+.28,F15=e('still')+.42,F16=e('so')+.2;
// 1. two diamonds. One slides over the other: the same shape, the same size
const J0=W('two',.6),J1=W('two',.98)+.1;
function two(t){const q=io(P(t,J0,.55))-io(P(t,J1,.5)),x=lp(CL,CR,q),y=G0-Math.sin(q*Math.PI)*130,p1=W('price',.3),p2=W('price',.76),sm=q>.97;
 const look=t>p2?'o':'happy';
 return counter(t,{mid:G(guy(C.mt,0,look),540,1030,1.2,Math.sin(t*2.6)*1.3),nl:cnt(t,p1,.35,4),nr:cnt(t,p2,.9,37),key:on(t,p1+.1)})
 +gem(GW,CR,G0)+gem(GW*lp(1,1.0,q),x,y,Math.sin(q*Math.PI)*-10)+tag('same size',CR,600,on(t,J0+.62,J1-.02),300,68,C.wh,C.pl)
 +tag('$400',CL,600,on(t,p1),260,104,C.tm,C.wh)+tag('$3,700',CR,600,on(t,p2),330,96,C.p2,C.gd)}
// 2. one grows in a machine, one comes out of the ground
const HT=[.6,.7,.8].map(f=>W('lab',f));
function origin(t){const g=io(P(t,F1+.35,W('lab',.44)-F1-.35)),up=back(P(t,HT[2]+.08,.5)),last=HT.reduce((v,h)=>t>h-.22&&t<h+.12?Math.sin(P(t,h-.22,.34)*Math.PI):v,0),sh=HT.some(h=>t>h&&t<h+.15)?Math.sin(t*60)*5:0;let b='';
 b+=G(lab()+grow(t,g),316,GY,1.18);
 b+=tag('$400',316,570,1,250,84,C.tm,C.wh)+tag('$3,700',752,570,1,320,84,C.p2,C.gd);
 b+=gem(190*Math.min(1,up*1.2),690,lp(1130,840,up),lp(-40,0,up))+(up>.9?twinkle(t,690,840,200):'')+G(M('mnd',()=>{S(35);let m=poly([[-190,4],[-176,-70],[-120,-138],[-50,-176],[24,-184],[96,-150],[150,-80],[176,4]],C.p2);for(let i=0;i<9;i++)m+=blob(-120+(i*83)%250,-28-(i*47)%100,15+i%3*5,i%2?C.pl:C.b3,'');return m}),690+sh,GY);
 for(let i=0;i<8;i++)HT.forEach((h,j)=>{const q=P(t,h,.5);if(q>0&&q<1)b+=G(M('chip'+i%3,()=>{S(60+i%3);return blob(0,0,14,i%2?C.pl:C.p2,'')}),740+(rnd(i+j*9)-.5)*300*q,1080-Math.sin(q*Math.PI)*(90+rnd(i)*110)+q*60,1-q)});
 b+=G(miner(t>HT[2]+.2?'happy':'flat'),886,GY,.86)+G(pick(),842,1130,1.05,t>HT[2]+.35?-14:lp(18,-74,last));
 return b}
// 3. 250 blocks of rock, 1 ton each, for one diamond
const ROWS=[30,29,28,27,26,25,24,22,20,19],HP=(()=>{const a=[];ROWS.forEach((n,r)=>{for(let c=0;c<n;c++)a.push([(c-(n-1)/2)*27,-13.5-r*27])});return a})();
const blk=i=>M('blk'+i%7,()=>{S(70+i%7);return cr(-13.5,-13.5,27,27,[C.pl,C.p2,C.p2,C.b3,C.pl,C.p2,C.b3][i%7],2.6,'')});
const heapAll=()=>M('heap',()=>HP.map(([x,y],i)=>G(blk(i),x,y,1,(rnd(i)-.5)*14)).join(''));
const D0=W('dig',.26),D1=W('dig',.55),DM=W('dig',.655);
const slab=i=>M('slb'+i%4,()=>{S(80+i%4);return cr(-74+jt(5),-46,148,46,i%2?C.g2:C.gd,3,'s2')});
function dig(t){const m=io(P(t,DM-.1,.55));let b='';
 if(m<1)b+=gem(230*on(t,F2+.2)*(1-m),540,650,Math.sin(t*2)*3)+(m<=0&&t>F2+.5?twinkle(t,540,650,250):'');
 let h='';if(t>D1+.75)h=heapAll();else HP.forEach(([x,y],i)=>{const a=D0+(i/250)*(D1-D0)+rnd(i)*.12,q=P(t,a,.42);if(q>0)h+=G(blk(i),x+(1-q)*(rnd(i+7)-.5)*60,lp(-820,y,q*q),1,(rnd(i)-.5)*14+(1-q)*90)});
 const hx=lp(540,805,m),hk=lp(1,.4,m);b+=G(h,hx,GY,hk);
 if(t>D1+.3&&m<1)b+=G(person(C.b2,1)+cr(-24,-124,48,18,C.gd,2,''),770,GY-262,.62*on(t,D1+.35)*(1-m));
 b+=tag('250 tons of rock',540,845,on(t,W('dig',.35),DM-.05),600,82,C.p2,C.gd);
 if(m>0){b+=G(lab()+grow(t,1),250,GY,.74*m);const g1=W('dig',.68);
  for(let i=0;i<8;i++){const q=P(t,g1+i*.1,.24);if(q>0)b+=G(slab(i),610,GY-i*46-(1-q)*(1-q)*300,Math.min(1,q*4))}
  const q=P(t,W('dig',.84),.24);if(q>0)b+=G(slab(0),440,GY-(1-q)*(1-q)*300,Math.min(1,q*4));
  b+=tag('dig one',720,800,on(t,W('dig',.7)),300,84,C.p2,C.gd)+tag('grow one',300,800,on(t,W('dig',.84)),320,76,C.tm,C.wh)}
 return b}
// 4. De Beers sells its own diamonds, and the other mines' too
const own=[212,GY],oth=[868,GY];
const empire=(t,o={})=>G(mine(),own[0],GY,.98)+G(mine(1),oth[0],GY,.98);
const Q1=W('one',.33),Q2=W('one',.54),Q3=W('one',.81);
function one(t){let b=empire(t);
 b+=fgem(t,W('one',.45),24,.17,.75,[own[0],1090],[500,940],190,66)+fgem(t,Q3+.05,12,.13,.72,[oth[0],1090],[580,940],190,66);
 b+=G(deb(380),540,GY,on(t,Q1))+tag('1900s',540,560,on(t,W('one',.2)),270,104,C.wh,C.tm);
 return b+tag('its own mines',250,905,on(t,W('one',.45)),0,38,C.p2,C.gd)+tag('other mines',836,905,on(t,Q3-.05),0,42,C.tm,C.wh)}
// buyers in front of the building. have(i): when buyer i gets a diamond
const PC=[C.mt,C.gd,C.tm,C.wh,C.p2],buyers=(t,F0,F,n,have,o={})=>[...Array(n).keys()].sort((a,c)=>a%2-c%2).map(i=>{const q=out(P(t,F0+rnd(i+3)*.4,.6)),off=lv(t,F);if(q<=0||off<=0)return'';const x1=(o.x0??150)+i*((o.x1??930)-(o.x0??150))/(n-1),h=have?have(i):1e9,mv=q<.97,y=1312+(i%2)*46-(mv?Math.abs(Math.sin(t*15+i))*20:t>h?Math.abs(Math.sin(t*5+i))*10:0),x=lp(i<n/2?-120:1200,x1,q);
 return G(person(PC[i%5],i,o.m?o.m(i):t>h?'happy':'flat'),x,y,off*1.3,mv?Math.sin(t*15+i)*8:0)+gs(64*on(t,h+.42)*off,x,y-195)}).join('');
const drops=(t,h,x0,y0,i,n,X0=150,X1=930)=>fgem(t,h,1,1,.5,[x0,y0],[X0+i*(X1-X0)/(n-1),1312+(i%2)*46-195],60,64,0);
const sold=i=>Q2+.05+[4,1,6,3,0,5,2,7][i]*.16;
const oneOver=t=>buyers(t,F3+.35,F4,8,sold)+[...Array(8).keys()].map(i=>drops(t,sold(i),540,1170,i,8)).join('');
// 5. too many for sale pushes the price down, so De Beers buys the extras and shuts them in its vault
const H0=W('hold',.05),H1=W('hold',.3),HB=W('hold',.36),HS=W('hold',.47),HE=W('hold',.66);
const HPP=(()=>{const a=[];[7,6,5,4,3].forEach((n,r)=>{for(let c=0;c<n;c++)a.push([(c-(n-1)/2)*48,-22-r*38])});return a})(); // 25 on the table
function hold(t){const dip=io(P(t,H0+.35,H1-H0+.35)),bk=io(P(t,HS+.45,HE-HS)),py=640+230*dip*(1-bk);let b=pole(188,520,1240)+tag('price',252,py,1,190,64,C.tm,C.wh);
 b+=M('tbl',()=>{S(84);return cr(330,1090,330,36,C.pl,4,'s2')+cr(352,1120,34,140,C.pl,3,'')+cr(604,1120,34,140,C.pl,3,'')+cr(362,1130,266,72,C.wh,3,'s2')+T(495,1184,50,'for sale',C.tm)});
 HPP.forEach(([x,y],i)=>{const a=i<6?F4+.2+i*.03:H0+(i-6)/19*(H1-H0),q=P(t,a,.3),gone=i>=7?P(t,HS+(24-i)*.045,.5):0;if(q<=0||gone>=1)return;
  b+=gs(56*Math.min(1,q*4)*(gone>.8?(1-gone)*5:1),lp(495+x,790,gone),lp(1090+y-(1-q)*(1-q)*420,1060,gone)-Math.sin(gone*Math.PI)*170,(rnd(i)-.5)*24)});
 const inn=Math.floor(18*P(t,HS+.45,.85)),op=io(P(t,HB-.25,.35))*(1-io(P(t,HE+.1,.3)));
 b=G(vault(inn,op),800,GY,1.0)+b;
 return b+fly(t,HB,8,.07,.55,[790,1060],[500,1010],120,30)+(t>HE+.35?tag('extras',800,1215,on(t,HE+.35),0,54,C.gd,C.pl):'')}
// 6. ads. 10 people: 2 have a diamond at first, 8 in the end
const A1=W('ads',.26),A2=W('ads',.62),PX=i=>540+(i-4.5)*80,WANT=[3,7,1,5,8,0,6,4];
function ads(t){let b=M('bbd',()=>{S(86);return cr(270,780,30,480,C.pl,3,'')+cr(780,780,30,480,C.pl,3,'')+cr(190,535,700,330,C.pl,6)+cr(212,557,656,286,C.b2,4,'')})+tag('De Beers ad',540,527,on(t,W('ads',.06)),360,54,C.wh,C.p2);
 b+=gem(215*on(t,A1),350,712,Math.sin(t*3)*2)+G(M('eq',()=>{S(88);return cr(-36,-28,72,20,C.pl,2,'')+cr(-36,10,72,20,C.pl,2,'')}),540,705,on(t,W('ads',.38)))+heart(725,712,on(t,W('ads',.46))*2.1*(1+.05*Math.sin(t*8)));
 [...Array(10).keys()].forEach(i=>{const w=WANT.indexOf(i),a=w<0?1e9:w<2?F5+.35:A2+(w-2)*.12,has=t>a+.4,j=has&&t>A2?Math.abs(Math.sin(t*7+i))*16:0;
  b+=G(person([C.mt,C.gd,C.tm,C.wh,C.p2][i%5],i,has?'happy':'flat'),PX(i),GY+4-j,1.3*on(t,F5+.12+i*.02));
  if(w>=2)b+=fgem(t,a,1,1,.45,[350,730],[PX(i),1058],40,64,0);if(w>=0)b+=gs(68*(w<2?on(t,a):on(t,a+.4)),PX(i),1050-j)});
 return b}
// 7. both hold the price up
function both(t){const u=io(P(t,s('both')+.02,.75)),h=lp(150,390,u),by=GY-h;let b='';
 b+=G(`<clipPath id="bp1"><rect x="-200" y="-460" width="400" height="${460}"/></clipPath>`+M('pv',()=>{S(90);return cr(-140,-420,280,440,C.p2,5)+blob(0,-215,112,C.wh)+`<circle cx="0" cy="-215" r="92" fill="${C.pl}"/>`+[[0,-150],[-42,-160],[42,-160],[-62,-198],[-20,-198],[22,-198],[62,-198],[-42,-236],[0,-236],[42,-236],[-20,-272],[22,-272]].map(([x,y],i)=>gs(46,x,y,(i%3-1)*10)).join('')}),300,GY+420-h,1);
 b+=G(M('pa',()=>{S(91);return cr(-140,-420,280,440,C.pl,5)+cr(-118,-398,236,300,C.b2,4,'')+gs(120,0,-315)+T(0,-84,0,'',C.pl)})+heart(0,-190,1.35),780,GY+420-h,1);
 b+=tag('stored',300,GY-42,on(t,F6+.3),220,60,C.wh,C.pl)+tag('ads',780,GY-42,on(t,F6+.4),170,60,C.wh,C.pl);
 return b+G(M('psl',()=>{S(92);return cr(-370,-176,740,176,C.tm,7)+T(0,-34,158,'price',C.wh)}),540,by+4,1,Math.sin(t*9)*(1-u)*2.5)}
// 8. a big mine sells its own, and De Beers can't hold the price still
const K1=W('loose',.09),K2=W('loose',.31);
function loose(t){const w=io(P(t,K2-.15,.5)),a=Math.sin((t-K2)*6.2)*w,b0=empire(t);let b=b0+G(deb(270),540,GY);
 const by=GY-270-44,sway=a*9;
 b+=G(armsUp(C.p2,1,w>.4?'o':t>K1+.3?'flat':'happy',1)+G(tag('price',0,-425,1,230,80,C.tm,C.wh),0,0,1),540+a*26,by+6,.74*on(t,F7+.1),sway);
 b+=fgem(t,F7+.3,40,.3,.8,[own[0],1090],[480,1010],130,62);
 return b+tag('sells its own',822,905,on(t,K1),0,42,C.tm,C.wh)}
const LX=[600,700,800,900],kS=i=>K1+.1+i*.16;
const looseOver=t=>{let b=buyers(t,F7+.3,F8,7,i=>i<3?F7+.5+i*.15:K1+.2+(i-3)*.22);for(let i=0;i<7;i++)b+=i<3?drops(t,F7+.5+i*.15,540,1170,i,7):drops(t,K1+.2+(i-3)*.22,oth[0],1200,i,7);return b};
// 9. the vault empties, and the price line goes from calm to jumpy. Not real prices, so no numbers
const V0=W('loose',.62),V1=W('loose',.8),JP=[.5,.95,.25,.8,.1,.7,.35,1,.05,.6,.2,.9];
function jumpy(t){const op=io(P(t,V0-.1,.4)),n=Math.round(18*(1-P(t,V0+.25,1.1)));let b=G(vault(n,op),296,GY,1.02)+tag('2000s',296,590,on(t,F8+.3),300,108,C.wh,C.tm);
 const u=P(t,F8+.4,V1-F8-.4),pts=[];for(let i=0;i<=12*u;i++)pts.push([-190+i*14,8+Math.sin(i*.9)*7]);let X=-190+168*u,Y=8+Math.sin(12*u*.9)*7;pts.push([X,Y]);
 const j=Math.min(JP.length-1,Math.max(0,(t-V1)*7.2));if(t>V1){for(let i=0;i<=Math.floor(j);i++)pts.push([-22+(i+1)*17.5,130-JP[i]*250]);const i=Math.floor(j),v=lp(JP[i],JP[Math.min(JP.length-1,i+1)],j-i);X=-22+(j+1)*17.5;Y=130-v*250;pts.push([X,Y])}
 b+=G(M('pbd',()=>{S(94);return cr(-18,170,36,330,C.pl,3,'s2')+cr(-222,-180,444,370,C.pl,6)+cr(-120,-232,240,90,C.wh,4,'s2')+T(0,-166,66,'price',C.tm)})+`<path d="M${pts.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${C.gd}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>`+blob(X,Y,19,C.tm,''),716,790,1);
 return b}
const jumpyOver=t=>{const h=i=>V0+.25+i*.17;let b=buyers(t,F8+.2,F9,6,h,{x0:130,x1:600});for(let i=0;i<6;i++)b+=drops(t,h(i),300,1090,i,6,130,600);return b};
// 10. 2018, on the same counter: 39 coins against 59
function y2018(t){const l0=W('grow',.42),r0=W('grow',.76);return counter(t,{mid:G(calendar('year','2018'),540,775,.66*on(t,F9+.25),Math.sin(t*2)*1.5),nl:cnt(t,l0,.8,39),nr:cnt(t,r0,1.1,59),key:on(t,l0)})
 +gem(GW*(1+.12*Math.sin(Math.PI*P(t,W('grow',.17),.5))),CL-8,G0)+gem(GW*(1+.12*Math.sin(Math.PI*P(t,W('grow',.7),.5))),CR+8,G0)
 +tag('almost $4,000',338,570,on(t,l0+.1),0,54,C.tm,C.wh)+tag('even more',772,570,on(t,W('grow',.85)),0,66,C.p2,C.gd)}
// 11. more and more machines, more and more diamonds, and the price comes down the pole
const MC=[[C.tm,C.td],[C.p2,C.pl],[C.b2,C.b3],[C.mt,DK],[C.b3,C.pl],[C.tm,C.td],[C.mt,DK],[C.p2,C.pl]],MO=[0,5,2,7,4,1,6,3],MA=i=>{const n=MO.indexOf(i);return n<3?[F10+.2,W('race',.15),W('race',.3)][n]:W('race',.45)+(n-3)*.13},RP=W('race',.7),RE=W('race',.9);
const RH=(()=>{const a=[];[13,12,11,10,8].forEach((n,r)=>{for(let c=0;c<n;c++)a.push([420+(c-(n-1)/2)*45,GY-20-r*35])});return a})();
function race(t){let b=M('shv',()=>{S(96);return cr(128,794,596,20,C.pl,3,'s2')+cr(128,1062,596,20,C.pl,3,'s2')});
 RH.forEach(([x,y],i)=>{const a=lp(W('race',.33),W('race',.8),Math.pow(i/RH.length,.75)),q=P(t,a,.35);if(q>0)b+=gs(54*Math.min(1,q*4),x,lp(y-210,y,q*q),(rnd(i)-.5)*30)});
 for(let i=0;i<8;i++){const x=205+(i%4)*147,y=i<4?796:1064,k=on(t,MA(i));if(k>0)b+=G(lab(...MC[i])+grow(t,(t*.9+rnd(i))%1),x,y,.47*k)}
 const q=io(P(t,RP,RE-RP)),v=Math.round(lp(40,4,q));b+=pole(790,520,1240)+tag('$'+(v>=10?Math.floor(v/10)+','+v%10+'00':v+'00'),848,lp(585,1165,q),on(t,W('race',.42)),0,v>=10?66:78,C.tm,C.wh);
 return b}
// 12. 100 new rings, 53 with a lab diamond
function rings(t){const f=W('rings',.5);let b='';for(let i=0;i<100;i++){const c=i%10,r=9-Math.floor(i/10),a=F11+.15+(c+9-r)*.02,k=back(P(t,a,.25));if(k<=0)continue;const isL=i<53,fl=f+i*.012,l=isL&&t>fl+.18;
  b+=G(M('rt'+(l?1:0)+i%3,()=>{S(98+i%3);return cr(-30,-30,60,60,l?C.tm:C.p2,2,'')})+ringS(),172+c*63,566+r*68,k*(isL?flip(t,fl):1),0,k)}
 return b+tag('lab',862,1020,on(t,f+.5),160,92,C.tm,C.wh)+tag('mined',858,700,on(t,f+.75),0,58,C.p2,C.gd)}
// 13. buyers cross to the lab side, and the mined price drops from 59 coins to 37
const X0=W('rings',.78);
function cheaper(t){const d=io(P(t,X0,1.0));return counter(t,{nl:4,nr:59-22*d,mid:G(guy(C.mt,0,t>X0+.4?'sad':'flat'),540,1030,1.2,Math.sin(t*2.6)*1.3)})+gem(GW,CL,G0)+gem(GW,CR,G0)+tag('$400',CL,600,1,260,104,C.tm,C.wh)+tag('$3,700',CR,600,on(t,X0+.75),330,96,C.p2,C.gd)
 +(t<X0+.72?G(M('adn',()=>{S(99);return poly([[0,60],[-58,-8],[-24,-6],[-24,-70],[24,-70],[24,-6],[58,-8]],C.p2,'s2')}),CR,600+Math.abs(Math.sin(t*6))*20,on(t,F12+.3,X0+.55)*1.05):'')}
const cross=t=>[...Array(9).keys()].sort((a,c)=>a%2-c%2).map(i=>{const mover=i>=3&&i<8,q=mover?io(P(t,F12+.35+rnd(i)*.5,.9)):0,x=lp(i<3?160+i*105:590+(i-3)*76,i<3?0:210+(i-3)*84,q)+(i<3?0:0),X=i<3?160+i*105:x,off=lv(t,F13)*back(P(t,F12+.1+rnd(i)*.15,.3)),mv=q>0&&q<1;return G(person(PC[i%5],i),X,1312+(i%2)*46-(mv?Math.abs(Math.sin(t*15+i))*18:0),off*1.3,mv?Math.sin(t*15+i)*8:0)}).join('');
// 14. De Beers sinks, and Botswana's mines bring in less
const BW=[[20,-22],[21,-22],[21,-18.3],[23.5,-18.2],[25.2,-17.8],[26.2,-19.5],[27.7,-20.5],[28,-21.6],[29.4,-22.2],[27.5,-23.6],[26.5,-24.6],[25.7,-25.6],[23.5,-25.5],[22.5,-26.1],[21.5,-26.8],[20.7,-26.8],[20.6,-25.2],[20,-24.7]].map(([x,y])=>[(x-24.6)*49,(-y-22.4)*54]);
const E1=W('down',.1),E2=W('down',.32),E3=W('down',.55);
function down(t){const d=io(P(t,E1+.1,.7));let b='';const tilt=-5*d,ky=lp(1,.62,d);
 b+=G(deb(360)+G(guy(C.p2,1,t>E1+.2?'sad':'flat'),0,-398,.72,0),286,GY,1,tilt,ky);
 for(let i=0;i<7;i++){const q=P(t,E1+.15+i*.1,.8);if(q>0&&q<1)b+=G(coin(i,30),lp(300,150+i*50,q),lp(960,1230,q*q)-Math.sin(q*Math.PI)*170,Math.min(1,(1-q)*6))}
 const k=on(t,E2);if(k>0){b+=G(M('bw',()=>{S(102);return poly(BW,C.mt)}),716,790,k)+tag('Botswana',716,560,on(t,E2+.12),0,72,C.wh,C.pl)+G(mine(1),716,905,k*.92);
  b+=fly(t,E2+.5,5,.13,.8,[716,850],[716,1100],-10,30);
  [0,1,2].forEach(i=>b+=G(miner(t>E3+.35?'sad':'flat',i),590+i*126,GY,.62*on(t,E2+.2+i*.08)));
  for(let i=0;i<6;i++){const q=P(t,E2+.45+i*.13,.75);if(q>0&&q<1)b+=G(coin(i,28*(1-i*.11)),lp(716,590+(i%3)*126,q),lp(850,1010,q)-Math.sin(q*Math.PI)*110,Math.min(1,q*6,(1-q)*6))}}
 return b}
// 15. press the machine and more come out. Press the ground and nothing does
const N1=W('still',.41),N2=W('still',.55),N3=W('still',.74),N4=W('still',.84);
const earth=()=>M('erth',()=>{S(104);return cr(-170,-430,340,434,C.pl,6)+poly([[-172,-432],[172,-430],[172,-318],[90,-300],[0,-326],[-80,-298],[-172,-316]],C.b3,'')+poly([[-172,-316],[-80,-298],[0,-326],[90,-300],[172,-318],[172,-216],[60,-198],[-40,-222],[-172,-200]],C.p2,'')+[...Array(9)].map((_,i)=>blob(-130+(i*97)%265,-40-(i*61)%330,12+i%3*5,i%2?C.p2:C.b3,'')).join('')+blob(0,-120,98,C.wh)+`<circle cx="0" cy="-120" r="78" fill="${C.b3}"/>`});
const SH=(()=>{const a=[];[7,6,5,4].forEach((n,r)=>{for(let c=0;c<n;c++)a.push([274+(c-(n-1)/2)*46,GY+34-r*36])});return a})();
function still(t){const sk=t>N4&&t<N4+.5?Math.sin(t*55)*7:0;let b=G(lab()+grow(t,t>N3?(t*2.2)%1:1),274,GY,1.0)+G(earth()+gem(118,0,-120),800+sk,GY,1.0);
 b+=(t>N2&&t<N4?twinkle(t,800,1138,170):'')+tag('$400',274,640,on(t,F14+.35),0,88,C.tm,C.wh)+tag('$3,700',800,640,on(t,F14+.35),0,88,C.p2,C.gd);
 return b+tag('made by nature',772,545,on(t,N2),0,50,C.wh,C.pl)}
function stillOver(t){const w=io(P(t,N1,.55)),off=lv(t,F15);let b='';
 b+=G(guy(C.gd,2,t>N2-.1?'happy':'flat'),lp(520,566,w),1326-Math.abs(Math.sin(w*Math.PI*2))*22,.98*off*back(P(t,F14+.2,.35)),w>0&&w<1?4:0);
 b+=G(tag('?',0,0,1,110,120,C.wh,C.tm),524,850,on(t,s('still')+.1,N1)*off,Math.sin(t*5)*6)+heart(572,880,on(t,N2+.1)*1.3*off);
 SH.forEach(([x,y],i)=>{const q=P(t,N3+.05+i*.05,.38);if(q>0)b+=gs(58*Math.min(1,q*4)*off,lp(274,x,q),lp(980,y,q*q),(rnd(i)-.5)*30)});
 return b+tag('no more',820,1160,on(t,N4+.45)*off,0,72,C.tm,C.wh)}
// 16. the cheap one is beautiful too
const B1=W('so',.66);
function so(t){const j=Math.sin(Math.PI*P(t,B1,.5))*50,k=1+.22*io(P(t,B1,.35));return counter(t,{nl:4,nr:37,mid:G(guy(C.mt,0,'happy'),540,1030,1.2,Math.sin(t*2.6)*1.3)})+gem(GW*k,CL,G0-j-(k-1)*108)+gem(GW,CR,G0)
 +twinkle(t,CR,G0,GW,on(t,W('so',.3),B1+.1))+twinkle(t+.4,CL,G0-j-(k-1)*108,GW*k,on(t,W('so',.46)))+tag('$400',CL,lp(590,556,io(P(t,B1,.35))),1,230,lp(96,84,io(P(t,B1,.35))),C.tm,C.wh)+tag('$3,700',CR,590,1,330,96,C.p2,C.gd)}
const soOver=t=>[...Array(8).keys()].sort((a,c)=>a%2-c%2).map(i=>{const q=out(P(t,F15+.4+rnd(i)*.4,.6)),off=lv(t,F16);if(q<=0)return'';const X=lp(i<4?-120:1200,i<4?160+i*96:640+(i-4)*92,q),h=i<4?B1+.35+i*.12:W('so',.42)+(i-4)*.12,y=1312+(i%2)*46-(q<.97?Math.abs(Math.sin(t*15+i))*20:t>h?Math.abs(Math.sin(t*6+i))*12:0);return G(person(PC[i%5],i,q>.9?'happy':'flat'),X,y,off*1.3)+heart(X,y-185,on(t,h)*off*.62,(i%3-1)*8)}).join('');
// 17. plenty of buyers on both sides. More of one keep coming, and there is no more of the other
const Z1=W('why',.22),Z2=W('why',.7);
const WH=(()=>{const a=[];[8,7,6,5,4,3].forEach((n,r)=>{for(let c=0;c<n;c++)a.push([314+(c-(n-1)/2)*48,GY-20-r*38])});return a})();
function why(t){const cy=GY-262*.98;let b=M('dv',()=>{S(106);return cr(532,500,16,758,C.pl,3,'')});
 WH.forEach(([x,y],i)=>{const a=i<8?F16+.15+i*.02:Z2-.1+(i-8)*.04,q=P(t,a,.34);if(q>0)b+=gs(58*Math.min(1,q*4),x,y-(1-q)*(1-q)*480,(rnd(i)-.5)*26)});
 b+=G(heapAll(),766,GY,.46*on(t,F16+.1),0,.9*on(t,F16+.1))+gem(150*on(t,F16+.2),766,GY-306,Math.sin(t*3)*2)+(t>F16+.6?twinkle(t,766,GY-306,190):'');
 const p=on(t,W('why',.04)),g=1+.16*io(P(t,Z2+.1,.35));
 return b+tag('$400',330,585,p,240,92,C.tm,C.wh)+tag('$3,700',750,585,p*g,320,92,C.p2,C.gd)+tag('easy to get more',330,735,on(t,Z2+.15),0,43,C.wh,C.pl)+tag('hard to get more',750,735,on(t,Z2),0,43,C.wh,C.pl)}
const whyOver=t=>[...Array(10).keys()].sort((a,c)=>a%2-c%2).map(i=>{const q=out(P(t,Z1+rnd(i)*.35,.6)),off=1-io(P(t,s('close')-.15,.25));if(q<=0)return'';const X=lp(i<5?-120:1200,140+i*89,q),y=1316+(i%2)*46-(q<.97?Math.abs(Math.sin(t*15+i))*20:Math.abs(Math.sin(t*6+i))*12),h=W('why',.44)+i*.04;return G(person(PC[i%5],i),X,y,off*1.3)+heart(X,y-182,on(t,h,Z2+.9)*off*.55,(i%3-1)*8)}).join('');
film({sign:'DIAMONDS',signW:740,cut:[C.wh,C.gd,C.mt],front,room:()=>roomBox(C.pl,C.tm),hookY:850,
 hook:t=>gem(790,0,0)+twinkle(t,0,-20,760,1.1)+tag('$ $ $',0,20,1,420,170,C.tm,C.wh),
 body:t=>sce(t,s('cut')+.95,F1,()=>two(t))+sce(t,F1,F2,()=>origin(t))+sce(t,F2,F3,()=>dig(t))+sce(t,F3,F4,()=>one(t))+sce(t,F4,F5,()=>hold(t))+sce(t,F5,F6,()=>ads(t))+sce(t,F6,F7,()=>both(t))+sce(t,F7,F8,()=>loose(t))+sce(t,F8,F9,()=>jumpy(t))+sce(t,F9,F10,()=>y2018(t))+sce(t,F10,F11,()=>race(t))+sce(t,F11,F12,()=>rings(t))+sce(t,F12,F13,()=>cheaper(t))+sce(t,F13,F14,()=>down(t))+sce(t,F14,F15,()=>still(t))+sce(t,F15,F16,()=>so(t))+sce(t,F16,1e4,()=>why(t)),
 over:t=>(t>F3&&t<F4+.1?oneOver(t):'')+(t>F7&&t<F8+.1?looseOver(t):'')+(t>F8&&t<F9+.1?jumpyOver(t):'')+(t>F12&&t<F13+.1?cross(t):'')+(t>F14&&t<F15+.1?stillOver(t):'')+(t>F15&&t<F16+.1?soOver(t):'')+(t>F16&&t<s('close')+.2?whyOver(t):''),
 foot:[[0],[s('two')-.1,'1 carat each. Experts need a machine to tell them apart.'],[s('price')-.1,'StoneAlgo: average online prices for 1 carat, many grades,','December 29, 2026. Stores can charge more.'],[s('lab')-.1],[s('dig')-.1,'Metric tons, on average, for a 1-carat gem.','The same rock also gives smaller diamonds.'],[s('one')-.1,'About 75 to 80% of uncut diamonds sold,','from its own mines and other companies’ mines.'],[s('ads')-.1,'About 1 in 5 U.S. brides had a diamond ring in the late 1930s.','More than 8 in 10 did in later years.'],[s('both')-.1],[s('grow')-.1,'Analysts’ estimates for 1 carat: lab about $3,700 to $4,000,','mined about $5,900 to $8,000.'],[s('race')-.1,'StoneAlgo: average online price for 1 carat, December 29, 2026.'],[s('rings')-.1,'53% of those sold at U.S. jewelers in 2025, by one estimate.','Fewer buyers in China also pushed mined prices down.'],[s('down')-.1,'Botswana’s economy shrank in 2024 and 2025.'],[s('still')-.1]]});

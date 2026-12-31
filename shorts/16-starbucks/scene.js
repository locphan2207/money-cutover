// One coin is $5, so $50 is always 10 coins. In the big cup one coin is $10 million: 168 coins are $1.68 billion, 22 of them are $222 million.
const LP='#f9c4d0',KR='#c98d5e',BR='#7a4a2a';
const star=(r=26,c=C.tm)=>M('st'+r+c,()=>{S(30);const p=[];for(let i=0;i<10;i++){const a=i*.6283-1.571,R=i%2?r*.5:r;p.push([Math.cos(a)*R+jt(r*.05),Math.sin(a)*R+jt(r*.05)])}return poly(p,c,'s2')});
// a coffee, 208 tall, standing on 0,0. l: a price on the sleeve
const cup=(l='')=>M('cup'+l,()=>{S(31);return poly([[-60,-172],[60,-170],[43,0],[-43,1]],C.mt)+poly([[-60,-130],[60,-129],[50,-46],[-50,-47]],C.wh,'')+(l?T(0,-68,56,l,C.pl):`<g transform="translate(0 -88) rotate(28)"><ellipse rx="19" ry="27" fill="${BR}"/><path d="M0 -25q-11 13 0 25t0 25" stroke="${C.wh}" stroke-width="5" fill="none"/></g>`)+cr(-70,-188,140,26,C.pl,3,'s2')+cr(-54,-209,108,24,C.pl,3,'')});
const ghost=()=>M('gh',()=>`<path d="M-60 -172H60L43 0H-43ZM-70 -188H70V-168H-70ZM-54 -209H54V-190H-54Z" fill="none" stroke="${C.b3}" stroke-width="7" stroke-dasharray="17 11"/>`);
const gift=(l='gift card')=>M('gift'+l,()=>{S(32);return cr(-190,-120,380,240,C.mt,5)+cr(-190,-120,380,66,C.pl,4,'')+T(0,-71,50,'Starbucks',C.wh)+T(0,50,l[0]=='$'?124:74,l,C.pl)});
const debit=()=>M('debit',()=>{S(33);return cr(-140,-88,280,176,C.p2,5)+cr(-140,-62,280,34,C.pl,2,'')+cr(-116,-8,48,38,C.gd,3,'')+T(38,56,64,'debit',C.wh)});
// a phone with the app open, 560 tall, standing on 0,0. l: the balance, w: its width while it changes
const phone=(l,w=1)=>M('phone',()=>{S(34);return cr(-150,-560,300,560,C.pl,6)+cr(-130,-532,260,502,C.mt,4,'')+T(0,-456,50,'Starbucks',C.pl)+cr(-112,-416,224,166,C.wh,4,'s2')+cr(-112,-206,224,66,C.pl,4,'s2')+T(0,-158,46,'add',C.wh)+cr(-34,-20,68,9,C.p2,1,'')})+G(T(0,38,l.length>3?84:104,l,C.tm),0,-334,w,0,1);
const awn=(w,y,n)=>{let b='';for(let i=0;i<n;i++)b+=cr(-w/2+i*w/n,y,w/n+1,56,i%2?C.wh:C.pl,3,'s2');return b};
const shop=(w=400,h=430,l='Starbucks',c=C.mt)=>M('shop'+w+h+l,()=>{S(35);const z=Math.min(76,(w+10)/(l.length*.57));return cr(-w/2,-h,w,h,c,6)+cr(-w/2+26,-h+118,w-146,h-190,C.pl,4,'s2')+cr(w/2-102,-h+130,76,h-130,C.wh,4,'s2')+cr(w/2-88,-h+148,48,h-230,C.pl,3,'')+cr(-w/2+16,-52,w-126,20,C.wh,3,'s2')+awn(w+40,-h+52,8)+cr(-w/2-22,-h-44,w+44,98,C.wh,5,'s2')+T(0,-h+5+z*.36,z,l,C.pl)});
const clerk=()=>M('clerk',()=>G(person(C.p2,0),0,0,1.35)+G(M('apr',()=>{S(29);return cr(-20,-62,40,62,C.wh,2,'')}),0,0,1.2));
const bank=(w=400,h=430)=>M('bank'+w+h,()=>{S(36);const n=Math.max(2,Math.round(w/100)),z=w*.2;let b=cr(-w/2,-h*.72,w,h*.72,C.p2,5);b+=cr(-w*.3,-h*.6,w*.6,h*.47,C.pl,4,'');for(const d of[-1,1])b+=cr(d*w*.4-w*.055,-h*.68,w*.11,h*.68,C.wh,3,'s2');return b+cr(-w*.55,-h*.07,w*1.1,h*.075,C.wh,3,'s2')+poly([[-w*.57,-h*.7],[0,-h-30],[w*.57,-h*.7]],C.p2)+cr(-w*.55,-h*.75,w*1.1,h*.07,C.wh,3,'s2')+T(0,-h*.79,z,'BANK',C.wh)});
const bankS=()=>M('bankS',()=>{S(37);return cr(-42,-62,84,62,C.p2,3,'s2')+[-28,-7,14].map(x=>cr(x,-54,13,54,C.wh,1.5,'')).join('')+poly([[-54,-58],[0,-100],[54,-59]],C.pl,'s2')});
// the big see-through cup of coins, 455 tall
const ROW=[11,12,12,13,13,14,14,15,15,16,16,17],SLOT=ROW.flatMap((n,r)=>[...Array(n).keys()].map(c=>[(c-(n-1)/2)*31,-32-r*31]));
const jar=(f,lid=1)=>M('jar',()=>{S(38);return poly([[-322,-424],[0,-428],[322,-424],[268,-200],[216,4],[-216,4],[-268,-200]],C.mt)+poly([[-292,-412],[0,-410],[292,-412],[244,-200],[196,-8],[-196,-8],[-244,-200]],C.pl,'')})+SLOT.map(([x,y],i)=>{const v=f(i,x,y);return v?G(coin(i,17),v[0],v[1],v[2]??1):''}).join('')+(lid>0?G(M('lid',()=>{S(39);return cr(-272,-512,544,62,C.p2,5)+cr(-338,-464,676,56,C.p2,5)+T(0,-428,50,'Starbucks',C.wh)}),0,-lp(420,0,lid),Math.min(1,lid*3)):'');
const all=(i,x,y)=>[x,y];
const you=(m,x,k=1,r=0)=>G(guy(C.b3,2,m),x,GY,k,r),bob=t=>Math.sin(t*3)*1.2;
// ten coins, $50: two rows of five. f(i) moves each
const ten=(f)=>[...Array(10).keys()].map(i=>{const v=f(i,(i%5-2)*50,(i<5?-26:26));return v&&v[2]>0?G(coin(i,24),...v):''}).join('');
const arc=(q,[x0,y0],[x1,y1],h=120)=>[lp(x0,x1,io(q)),lp(y0,y1,io(q))-Math.sin(q*Math.PI)*h];
const web=()=>M('web',()=>{const R=[[34,208],[70,196],[136,158],[186,100],[212,34],[214,-6]];return`<g stroke="${C.wh}" stroke-width="5" fill="none" stroke-linecap="round">${R.map(p=>`<path d="M0 0L${p[0]} ${p[1]}"/>`).join('')}${[.28,.5,.74,.94].map(k=>`<path d="M${R.map(p=>`${p[0]*k} ${p[1]*k}`).join('L')}"/>`).join('')}</g>`});
const spider=()=>M('spi',()=>{S(97);let b='';for(const d of[-1,1])for(let i=0;i<4;i++)b+=`<path d="M0 0L${d*22} ${-16+i*8}L${d*32} ${-4+i*11}" stroke="${C.tm}" stroke-width="5" fill="none"/>`;return b+blob(0,0,18,C.tm,'')+'<circle cx="-6" cy="3" r="4" fill="#fff"/><circle cx="6" cy="3" r="4" fill="#fff"/>'});
const cal=(y,k=1)=>G(y==''?'':M('cl'+y,()=>{S(95);const d=y.length<4;return cr(-176,-150,352,300,C.wh,5)+cr(-176,-150,352,96,C.tm,4,'s2')+T(0,-80,66,d?'day':'year',C.wh)+T(0,98,d?150:134,y,C.pl)}),0,0,k,0,1);
// each scene folds just after its last word and the next one unfolds
const sce=(t,a,b,f)=>t>a-.05&&t<b+.12?set(t,a,b-.2,f):'';
const F1=e('banks')+.27,F2=e('bank')+.2,F3=e('load')+.24,F4=e('points')+.22,F5=e('ten')+.2,F6=e('once')+.23,F7=e('early')+.2,F8=e('back')+.23,F9=e('never')+.2,F10=e('lose')+.35;

// 1. People load money before they buy, and it adds up in one big cup
const HA=W('held',.235),HB=W('held',.32),HP=W('held',.47),HM=W('held',.6),HL=W('held',.8),HS=W('held',.89),BK=s('banks')-.15;
function hold(t){let b='';
 const g=io(P(t,HP-.1,.45)),out1=io(P(t,HL-.15,.3));
 // the card and the phone, first full size, then tipped over the big cup
 const cx=lp(330,212,g),cy=lp(690,668,g),px=lp(752,872,g),py=lp(1215,800,g);
 if(t<HP+.1)b+=G(ghost(),330,1225,1.35*on(t,HB,HP-.15),Math.sin(t*3)*2)+tag('no coffee yet',330,895,on(t,HB+.2,HP-.15),330,52,C.wh,C.tm);
 if(t>HP-.1){const k=back(P(t,HP,.4)),m=io(P(t,BK,.5)),z=lp(1.18,.62,m);
  if(m>0)[205,352,876].forEach((x,i)=>b+=G(bank(150,[560,650,610][i]),x,GY,1,0,back(P(t,BK+.35+i*.1,.4))));
  const J=(i,x,y)=>{const a=HP+.22+i*.011,q=P(t,a,.42);if(q>=1)return[x,y];if(q<=0)return;const L=i%2,sx=(L?px-60:cx+60)-540,sy=(L?py-150:cy+40)-GY;return[lp(sx/1.18,x,q),lp(sy/1.18,y,q*q),1]};
  b+=G(jar(t>HL?all:J,back(P(t,HL,.35)))+[[-190,-395],[-70,-372],[60,-398],[175,-376],[-10,-330]].map(([x,y],i)=>{const q=P(t,HS+i*.07,.3);return q>0?G(star(34),x,y-(1-q*q)*330,1,(1-q)*200+i*20):''}).join(''),lp(540,616,m),GY,k*z)}
 if(out1<1)b+=G(gift(),cx,cy,back(P(t,s('held')-.35,.4))*lp(.98,.5,g)*(1-out1),lp(-3,38,g)+Math.sin(t*(g?22:2))*1.5)+G(phone('$50'),px,py,back(P(t,HA-.12,.4))*lp(1.06,.42,g)*(1-out1),lp(2,-36,g)+(g?Math.sin(t*22)*1.5:0));
 b+=tag('almost $1.7 billion',540,560,on(t,HM,BK),600,72,C.pl,C.gd)+tag('late 2026',540,560,on(t,HP+.15,HM-.1),320,72,C.wh,C.pl)+tag('+ points',850,672,on(t,HS+.1,BK),190,50,C.wh,C.tm);
 return b+tag('$1.7 billion',616,890,on(t,BK+.3),330,58,C.pl,C.gd)}
function loaders(t){// people with money, in front of the room
 let b='';const off=1-io(P(t,HP-.2,.3));if(off>0)for(let i=0;i<7;i++){const x=150+i*130,a=s('held')-.1+i*.06,toP=i>2;b+=G(person([C.tm,C.p2,C.gd,C.wh,C.pl,C.tm,C.p2][i],i),x,1350-Math.abs(Math.sin(t*5+i))*10,1.7*back(P(t,a,.35))*off);
   for(let j=0;j<4;j++){const st=(toP?HA+.1:s('held')+.45)+j*.42+rnd(i)*.3,q=P(t,st,.55);if(q>0&&q<1&&st<HB+.1){const[X,Y]=arc(q,[x,1200],toP?[752,760]:[330,690],90);b+=G(coin(i+j,26),X,Y,Math.min(1,q*6,(1-q)*6)*off)}}}
 // 17 small banks out of 20
 const o2=1-io(P(t,F1-.2,.28));if(t>BK+.5)for(let i=0;i<17;i++){const r=i<9?0:1,x=r?146+(i-9)*112.5:90+i*112.5,y=r?1392:1296,k=back(P(t,BK+.75+i*.05,.3))*o2;b+=G(bankS(),x,y,k*1.03)+(t>W('banks',.58)?G(coin(i,19),x-13,y-103,on(t,W('banks',.58)+i*.02)*o2)+G(coin(i+1,19),x+15,y-100,on(t,W('banks',.6)+i*.02)*o2):'')}
 return b+tag('these hold less',268,1132,on(t,W('banks',.55),F1-.2),0,50,C.tm,C.wh)}

// 2. The same $50 in a bank, then in the app
const B1=W('bank',.24),B2=W('bank',.5),B3=W('bank',.74),L1=W('load',.16),L2=W('load',.47),L3=W('load',.76);
function fifty(t,app){let b='',m='happy';const S0=[452,790];
 if(!app){m=t>B3+.45?'happy':t>B2?'o':'happy';b+=G(bank(420,520),735,GY)+G(you(m,225,1.08,bob(t)),0,0)+tag('you',225,800,1,150,62,C.wh,C.pl);
  b+=ten((i,dx,dy)=>{const a=B1+i*.05,q=P(t,a,.45),r=P(t,B3+i*.05,.45),H=[S0[0]-10+dx*.9,S0[1]-110+dy],V=[735+dx*.88,1090+dy*.9];const[x,y]=r>0?arc(r,V,H,60):arc(q,H,V,60);return[x,y,on(t,s('bank')+.05+i*.02)]})
  +tag('$50',442,590,on(t,s('bank')+.1,B1),170,76)+tag('$50 back',442,575,on(t,B3+.5),290,68,C.mt,C.pl)+tag('my $50?',285,705,on(t,B2+.05,B3+.1),250,60,C.wh,C.tm);
  return b}
 const pay=t>L2+.3,no=P(t,L3,.3),sad=t>L3+.4;
 b+=G(shop(370,470),760,GY)+G(clerk(),697,GY-73)+you(sad?'sad':'happy',225,1.08,bob(t))+tag('you',225,800,on(t,F2,L3-.1),150,62,C.wh,C.pl);
 b+=ten((i,dx,dy)=>{const q=P(t,L1+.1+i*.05,.4);if(q>=1)return;const[x,y]=arc(q,[S0[0]-10+dx*.9,S0[1]-110+dy],[452,985],40);return[x,y,Math.min(1,(1-q)*6)]})+tag('$50',442,590,on(t,F2,L1),170,76);
 // the coin that comes back out as cash hits a wall
 const cq=P(t,L3,.35),cr2=P(t,L3+.35,.4);if(cq>0&&cr2<1)for(let i=0;i<3;i++){const u=cr2>0?1-cr2:cq;b+=G(coin(i,28),lp(452,365,u)+i*14,lp(960,880,u)-Math.sin(u*2.6)*(90+i*36),Math.min(1,u*5))}
 b+=G(phone(t<L1+.45?'$0':pay?'$45':'$50',flip(t,t>L2-.1?L2+.12:L1+.27)),452,1240,.7*back(P(t,F2+.35,.35)));
 // one coffee for one coin
 const sq=P(t,L2,.45),kq=P(t,L2+.4,.5);if(sq>0&&sq<1){const[x,y]=arc(sq,[452,900],[730,1000],110);b+=G(coin(2,28),x,y)}
 if(kq>0)b+=G(cup(),lp(730,322,io(kq)),lp(1180,1190,io(kq))-Math.sin(kq*3.14)*110,lp(.4,.62,kq));
 return b+G(stamp('no cash',back(P(t,L3+.3,.22)),0,0,-6,360,82),385,690,1)+tag('usually',300,585,on(t,W('load',.68)),220,54,C.wh,C.tm)}

// 3. Loading $50 gives 25 points, enough for $1 off
const P1=W('points',.22),P2=W('points',.45),P3=W('points',.62),P4=W('points',.8);
function points(t){let b='';const ld=s('points')+.05;
 b+=you(t<ld+.5?'o':'happy',210,1.05,bob(t))+tag('why?',210,790,on(t,F3+.1,P1-.1),190,72,C.wh,C.tm);
 for(let i=0;i<10;i++){const q=P(t,ld+.1+i*.05,.45);if(q>0&&q<1){const[x,y]=arc(q,[290,1080],[462,800],190);b+=G(coin(i,26),x,y,Math.min(1,q*6,(1-q)*6))}}
 b+=G(phone(t<ld+.53?'$0':'$50',flip(t,t<P2-.2?ld+.35:-9)),462,1244,.84*(1+.07*Math.sin(P(t,P2+.1,.4)*Math.PI)));
 // 25 stars, then folded into a coupon
 const f=io(P(t,P3-.2,.4));
 if(f<1)for(let i=0;i<25;i++){const q=P(t,P1+i*.035,.45);if(q>0){const X=770+(i%5-2)*66,Y=690+(Math.floor(i/5)-2)*62,[x,y]=arc(q,[462,820],[X,Y],100);b+=G(star(29),lp(x,770,f),lp(y,690,f),Math.min(1,q*4)*(1-f*.6),Math.sin(t*3+i)*6)}}
 b+=tag('25 points',770,880,on(t,P1+.75,P3-.2),290,66,C.wh,C.tm);
 const co=back(P(t,P3+.05,.3)),c1=on(t,P3-.15);
 b+=G(cup(),760,GY-4,1.35*c1);
 if(t>P4-.1){const q=out(P(t,P4-.1,.35)),z=io(P(t,P4+.35,.35))*(1-io(P(t,P4+1.05,.3)));if(z>.9)b+=`<path d="M782 885q8 40 -4 80" stroke="${BR}" stroke-width="20" stroke-linecap="round" fill="none"/>`;
  b+=G(M('shot',()=>{S(41);return poly([[-52,-108],[52,-108],[40,0],[-40,0]],LP)+poly([[-46,-72],[46,-72],[38,-6],[-38,-6]],BR,'')+cr(44,-86,34,14,LP,2,'')+cr(66,-86,13,50,LP,2,'')+cr(40,-46,34,14,LP,2,'')}),lp(1150,856,q),900,1.12,z*-62)}
 b+=G(M('coup',()=>{S(42);const p=[];for(let i=0;i<=8;i++)p.push([-175+(i%2?14:0),-95+i*23.75]);const r=p.map(([x,y])=>[-x,y]).reverse();return poly([...p,...r],C.tm)+T(0,26,104,'$1 off',C.wh)+G(star(20,C.wh),0,64)}),770,lp(690,650,P(t,P4-.1,.3)),co,-4+Math.sin(t*3)*1.5);
 return b}

// 4. Ten coffees, ten card fees
const T1=W('ten',.17),T2=W('ten',.36),T3=W('ten',.6),T4=W('ten',.875),CX=i=>220+(i%5)*160,CY=i=>i<5?752:1008,TP=i=>T2+.05+i*.075,FE=i=>T3+.05+i*.2;
const fee=(l='22¢')=>M('fee'+l,()=>{S(43);return cr(-68,-29,136,58,C.tm,3,'s2')+T(0,16,44,l,C.wh)});
function fees(t){let b='';const w=on(t,F4+.1,T1-.2);
 if(w>0)b+=G(G(shop(500,600),685,GY)+G(guy(C.mt,0,'happy',C.pl,1),262,GY,1.25,bob(t))+G(M('ldsg',()=>{S(44);return cr(-14,-40,28,330,KR,3,'s2')+cr(-160,-190,320,180,C.tm,6)+T(0,-110,72,'load',C.wh)+T(0,-38,72,'$50!',C.gd)}),545,985,1,3+Math.sin(t*9)*4),0,GY-GY*w,1,0,w);
 for(let i=0;i<10;i++){const q=back(P(t,T1-.02+i*.05,.3)),hop=Math.sin(P(t,TP(i),.25)*Math.PI)*16,f=back(P(t,FE(i),.22)),go=io(P(t,T4-.05+i*.012,.35));b+=G(cup('$5'),CX(i),CY(i)-hop,.92*q);
  if(f>0&&go<1)b+=G(fee(),lp(CX(i),540,go),lp(CY(i)+34,1170,go),f*(1+.12*Math.sin(P(t,FE(i),.3)*3.14))*(1-go*.5),i%2?2:-2)}
 // the card taps each coffee
 const n=(t-TP(0))/.075;let x=540,y=1170;if(n>-3&&n<13){const c=cl(n/9)*9,i=Math.floor(c),u=c-i,A=[CX(i),CY(i)-60],B=[CX(Math.min(9,i+1)),CY(Math.min(9,i+1))-60],h=[lp(A[0],B[0],u),lp(A[1],B[1],u)],z=io(P(n,-3,3))*(1-io(P(n,9.5,3.5)));x=lp(540,h[0],z);y=lp(1170,h[1]+50,z)}
 b+=G(debit(),x,y,on(t,W('ten',.27),T4-.15)*.76,-6);
 return b+tag('over $2',540,1168,on(t,T4+.12),420,118,C.tm,C.wh)}

// 5. One $50 load, one fee. The slabs are to scale: 44 high is 22 cents
const O1=W('once',.13),O2=W('once',.4),O3=W('once',.555),O4=W('once',.735),SH4=44;
const slab=(l,h)=>M('slb'+l+h,()=>{S(45+h);return cr(-130,-h+2,260,h-3,C.tm,2.5,'s2')+T(0,-h/2+13,36,l,C.wh)});
function once(t){let b=M('mid',()=>`<path d="M540 520V1240" stroke="${LP}" stroke-width="8" stroke-dasharray="22 16"/>`);
 for(let i=0;i<10;i++)b+=G(cup('$5'),200+(i%5)*65,i<5?618:716,.43*back(P(t,F5+.1+i*.02,.25)))+G(slab('fee 22¢',SH4),330+(rnd(i)-.5)*12+(t>O3&&t<O3+.45?Math.sin(t*40+i)*5:0),lp(GY-320,GY-i*SH4,P(t,F5+.2+i*.035,.2)**2),P(t,F5+.2+i*.035,.05));
 const sh=t>O3&&t<O3+.45;
 b+=G(phone(t<O1+.5?'$0':'$50',flip(t,O1+.32)),668,790,.48);for(let i=0;i<10;i++)b+=G(cup(),i<4?772+i*53:798+(i-4)%3*53,i<4?618:i<7?706:794,.35*back(P(t,W('once',.33)+i*.03,.25)));
 for(let i=0;i<10;i++){const q=P(t,O1+i*.045,.4);if(q>0&&q<1)b+=G(coin(i,24),668+(i%5-2)*34*(1-q),lp(960,600,out(q)),Math.min(1,q*6,(1-q)*6))}
 const q=P(t,O2,.24);if(q>0)b+=G(slab('fee 25¢',49),750,lp(830,GY,q*q),1);
 b+=tag('10 fees',330,768,on(t,O3),230,62,C.wh,C.tm)+tag('1 fee',750,1168,on(t,O2+.25,O4),190,62,C.wh,C.tm);
 // what is missing on the right is what it saves
 const u=io(P(t,O4,.5));if(u>0)b+=`<path d="M470 ${GY-440}H${lp(470,890,u)}" stroke="${C.pl}" stroke-width="7" stroke-dasharray="20 13"/>`+G(M('save',()=>{S(48);return cr(-130,-391,260,389,C.mt,4,'s2')+T(0,-232,58,'saves',C.pl)+T(0,-168,58,'about',C.pl)+T(0,-84,96,'$2',C.pl)}),750,GY-49,1,0,back(P(t,O4+.05,.45)));
 return b}

// 6. Money first, coffee later
const E1=W('early',.05),E2=W('early',.2),E3=W('early',.325),E4=W('early',.485),E5=W('early',.77),DAY=[[0,'1'],[E2,'2'],[E2+.27,'3'],[E2+.54,'4']];
function early(t){let b=G(shop(400,500),735,GY);const d=at3(t,DAY),nx=DAY.filter(x=>x[0]>0&&t>=x[0]-.18).pop(),lo=t>E4;
 b+=you(t<E3?'happy':t<E3+.7?'happy':t>E5+.3?'happy':'flat',220,1.08,bob(t))+tag('you',220,800,on(t,F6,E3),150,62,C.wh,C.pl);
 b+=ten((i,dx,dy)=>{const q=P(t,E1+i*.045,.5),[x,y]=arc(q,[392+dx*.7,960+dy],[688+dx*.88,1055+dy*1.2],120);return[x,y,on(t,F6+.15)*lp(.85,.95,q)]});
 b+=G(cal(nx&&t<nx[0]?DAY[DAY.indexOf(nx)-1][1]:d[1],nx?flip(t,nx[0]-.18):1),355,622,on(t,F6+.1,E4-.1)*.78,-3);
 const k=P(t,E3,.5);if(k>0)b+=G(cup(),lp(790,350,io(k)),lp(1200,1210,k)-Math.sin(k*3.14)*120,lp(.4,.72,k)*(1-io(P(t,E4,.3))));
 // a paper that says who lent what to whom
 b+=G(M('loan',()=>{S(49);return cr(-200,-160,400,320,C.wh,5)+cr(-200,-160,400,84,C.pl,4,'s2')+T(0,-99,56,'like a loan',C.gd)+T(0,-12,58,'from you',C.pl)+T(0,54,52,'to Starbucks',C.pl)+T(0,132,74,'$50',C.tm)}),316,642,on(t,E4+.05)*.88,-3+Math.sin(t*2)*1.2);
 for(let i=0;i<4;i++){const q=P(t,E5+i*.1,.55);if(q>0){const[x,y]=arc(q,[700,1000],[325+i*58,1160-(i%2)*30],130);b+=G(star(32),x,y,Math.min(1,q*4),Math.sin(t*3+i)*8)}}
 return b+tag('a few points',424,1072,on(t,E5+.55),0,42,C.wh,C.tm)}

// 7. What is left in the app pulls you back
const RB=W('back',.42),RC=W('back',.86);
function comeback(t){const x=t<RB?lp(620,765,io(P(t,F7+.1,RB-F7-.1))):lp(765,580,io(P(t,RB+.05,RC-RB))),mv=t<RB+.05||t<RC,pull=t>RB&&t<RC;
 const y=GY-(t<RC?Math.abs(Math.sin(t*13))*14:0),tx=x-16,ty=820;
 return G(shop(300,520),290,GY)+G(clerk(),243,GY-73)+G(shop(220,400,'other coffee',C.b2),832,GY)+`<path d="M392 960Q${(392+tx)/2} ${pull?890:lp(980,960,P(t,F7,1))} ${tx} ${ty}" stroke="${C.p2}" stroke-width="11" fill="none"/>`+G(guy(C.b3,2,t>RC?'happy':pull?'o':'happy'),x,y,1.08,pull?-13:t<RB?5:bob(t))+tag('$45 left',x,790-(GY-y),on(t,F7+.1),0,58,C.pl,C.gd)}

// 8. Most is spent, some stays for years, and that part becomes sales
const N1=W('never',.12),N2=W('never',.3),N3=W('never',.42),N4=W('never',.63),N5=W('never',.72),YR=[[0,'2026'],[N2+.12,'2027'],[N2+.42,'2028'],[N2+.72,'2029']];
const REG=()=>M('reg',()=>{S(51);let b=cr(-150,-300,300,190,C.tm,6)+cr(-112,-275,224,84,C.pl,4,'s2')+T(0,-214,66,'sales',C.gd);for(let i=0;i<8;i++)b+=cr(-108+(i%4)*56,-176+Math.floor(i/4)*32,46,24,C.wh,2,'');return b+cr(-172,-112,344,112,C.td,5)+cr(-34,-66,68,18,C.wh,2,'')});
function never(t){let b='';const m=io(P(t,N4,.5)),X=lp(540,330,m),Z=lp(1.02,.72,m),CP=i=>[i%2?905:178,1235-Math.floor(i/2)*200];
 if(t<N3+.4)for(let i=0;i<6;i++)b+=G(cup(),...CP(i),.72*on(t,N1+.25+i*.17,N3));
 const J=(i,x,y)=>{if(i>=22){const a=N1+(167-i)*.0105,q=P(t,a,.4);if(q>=1)return;if(q<=0)return[x,y];const c=CP(Math.min(5,Math.floor((167-i)/24.4)));return[lp(x,(c[0]-X)/Z,q),lp(y,(c[1]-90-GY)/Z,q)-Math.sin(q*3.14)*200,1-q*.3]}
  const q=P(t,N5+i*.045,.5);if(q>=1)return;const[u,v]=arc(q,[x,y],[(770-X)/Z,(1000-GY)/Z],330);return[u,v,1]};
 b+=G(jar(J,t<N1+.1?1-io(P(t,N1-.2,.3)):0),X,GY,Z);
 // years go by and it is still there
 const nx=YR.filter(x=>x[0]>0&&t>=x[0]-.18).pop(),yk=on(t,N2-.12,N3-.02);
 if(yk>0)b+=G(cal(nx&&t<nx[0]?YR[YR.indexOf(nx)-1][1]:at3(t,YR)[1],nx?flip(t,nx[0]-.18):1),540,985,yk*.86);
 b+=tag('most gets spent',540,560,on(t,N1+.2,N2-.1),500,70,C.mt,C.pl)+tag('doesn’t expire',540,560,on(t,N2+.1,N3-.02),460,70,C.wh,C.tm)+tag('never used',lp(540,330,m),lp(720,840,m),on(t,W('never',.5)),360,66,C.tm,C.wh);
 const w=P(t,N3+.15,.7),sp=out(P(t,N3+.5,.8));if(w>0)b+=G(`<clipPath id="wb"><circle r="${225*w}"/></clipPath><g clip-path="url(#wb)">${web()}</g>`+`<path d="M95 40V${lp(40,205,sp)}" stroke="${C.wh}" stroke-width="4"/>`+(sp>0?G(spider(),95,lp(40,205,sp)+Math.sin(t*3)*5,1.35,Math.sin(t*5)*6):''),X-268*Z,GY-392*Z,Z*1.15);
 const r=back(P(t,N4+.2,.4));if(r>0)b+=G(REG(),770,GY,r*1.06)+tag('$222 million',752,790,on(t,W('never',.78)),0,68,C.pl,C.gd)+tag('in one year',752,690,on(t,N4+.4),280,52,C.wh,C.pl);
 return b}

// 9. A card in a drawer
const V1=W('lose',.36),V2=W('lose',.66),V3=W('lose',.76);
function lose(t){const op=back(P(t,F9+.15,.3))*(1-io(P(t,V2-.05,.25))),q=P(t,V1+.1,.45),wk=io(P(t,V2+.1,.9)),x=lp(245,60,wk),D=690,py=890;
 const card=k=>{const[u,v]=arc(q,[395,1040],[D,py-34],150);return G(gift('$25'),u,v,k*lp(.54,.62,q),lp(-6,9,q))};
 const man=G(guy(C.p2,1,t<V2?'happy':'flat'),x,GY-(wk>0&&wk<1?Math.abs(Math.sin(t*13))*14:0),1.1*(1-wk),wk>0?-5:bob(t));let b=M('dr',()=>{S(52);let b=cr(-210,-440,420,440,C.p2,7)+cr(-230,-462,460,44,C.pl,5,'s2');for(let i=0;i<2;i++)b+=cr(-180,-262+i*125,360,105,C.b3,4,'s2')+blob(0,-210+i*125,14,C.gd);return b});
 b=man+G(b,D,GY)+G(M('hole',()=>{S(53);return cr(-184,-394,368,112,C.pl,3,'')}),D,GY);
 const front=G(M('drf',()=>{S(54);return cr(-190,-54,380,108,C.b3,4)+blob(0,0,14,C.gd)}),D,GY-338+op*62,1+op*.07);
 b+=(q>.75?card(1)+front:front+card(1));
 const w=P(t,V3,.55);if(w>0)b+=G(`<clipPath id="wd"><circle r="${225*w}"/></clipPath><g clip-path="url(#wd)">${web()}</g>`+G(spider(),88,lp(30,150,out(w))+Math.sin(t*3)*4,1.2),D-208,GY-418,1.25);
 return b+tag('who loses?',540,570,on(t,F9+.1,V1),380,76,C.tm,C.wh)+tag('forgotten',D,600,on(t,V3),330,68,C.tm,C.wh)}

// 10. The bank gives you money, Starbucks gives you coffee
const A1=W('end',.29),A2=W('end',.505),A3=W('end',.6),A4=W('end',.79);
function answer(t){let b='';const m=io(P(t,A2-.25,.45)),X=lp(540,800,m),Z=lp(1.03,.86,m);
 b+=G(shop(320,390)+G(clerk(),-47,-73)+(t<A4+.2?G(jar(all,m),0,-434,lp(.5,.56,m)*(1-io(P(t,A4-.1,.25)))):'')+G(cup(),0,-434,1.36*back(P(t,A4+.12,.35))),X,GY,Z)+tag('$1.7 billion',540,535,on(t,F10+.4,A1+.1),0,64,C.pl,C.gd);
 // a bank sign that does not stick
 const q=P(t,A1,.22),f=P(t,A1+.5,.5);if(q>0&&f<1)b+=G(M('bsg',()=>{S(55);return cr(-190,-64,380,128,C.p2,6)+T(0,40,112,'BANK',C.wh)}),540-f*120,lp(560,790,q*q)+f*f*620,1.05,q<1?0:Math.sin(P(t,A1+.22,.3)*9)*4-f*70);
 if(m>0)b+=G(bank(310,400),275,GY,.98*back(P(t,A2-.05,.4)));
 b+=G(guy(C.b3,2,t>A3+.35?'happy':'flat'),540,GY,.94*back(P(t,A2,.4)),bob(t))+tag('you',540,825,on(t,A2+.1),140,58,C.wh,C.pl);
 b+=ten((i,dx,dy)=>{if(t<A2+.1)return;const u=P(t,A3+i*.045,.45),[x,y]=arc(u,[275+dx*.7,1120+dy*.7],[437+(i%2)*44,1225-Math.floor(i/2)*42],130);return[x,y,on(t,A2+.2)*lp(.7,.86,u)]});
 const c=P(t,A4,.5);if(c>0)b+=G(cup(),lp(790,655,io(c)),lp(1190,1244,c)-Math.sin(c*3.14)*140,lp(.4,.86,c));
 return b+G(M('dol',()=>{S(59);return blob(0,0,92,C.g2)+blob(0,0,70,C.gd,'')+T(0,36,104,'$',C.pl)}),275,730,on(t,A3))+tag('owes you money',322,562,on(t,A3+.1),0,46,C.pl,C.gd)+tag('owes you coffee',756,562,on(t,A4+.2),0,46,C.mt,C.pl)}

const front=d=>{S(40);let b=poly(flat(d,zig()),C.mt);S(41);const X=d<0?[86,232]:[782,928];
 X.forEach(x=>b+=cr(x-8,576,82,36,C.wh,3,'s2')+cr(x,606,66,600,C.wh,4,'s2')+cr(x-10,1196,86,50,C.wh,3,'s2'));
 b+=cr(d<0?64:548,540,468,46,C.wh,4,'s2');for(let i=0;i<4;i++)b+=cr((d<0?64:548)+i*117,452,118,76,(i+(d<0?0:1))%2?C.wh:C.p2,4,'s2');
 return b+(d<0?cr(372,900,161,360,C.tm,4,'s2')+cr(500,1070,14,70,C.gd,2,'s2'):cr(548,900,161,360,C.tm,4,'s2')+cr(566,1070,14,70,C.gd,2,'s2'))};
// the hook: a coffee cup with a safe's dial, and a slot for coins
const hook=t=>{let b='';const q=P(t,.3,.9);b+=G(coin(1,74),0,lp(-1050,-772,back(P(t,.1,.4)))+Math.max(0,t-.7)*46);
 return b+M('hk',()=>{S(56);let b=poly([[-262,-600],[0,-606],[262,-600],[182,0],[-182,0]],C.wh)+poly([[-252,-500],[0,-506],[252,-500],[201,-130],[-201,-130]],KR,'s2')+cr(-292,-662,584,82,C.pl,6)+cr(-222,-744,444,92,C.pl,6,'s2')+cr(-96,-744,192,14,C.p2,2,'');
  S(57);const p=[];for(let i=0;i<20;i++){const a=i/20*6.283;p.push([Math.cos(a)*150+jt(3),-318+Math.sin(a)*150+jt(3)])}return b+poly(p,C.pl)+[...Array(12)].map((_,i)=>`<path d="M0 -${128}V-${108}" transform="translate(0 -318) rotate(${i*30})" stroke="${C.wh}" stroke-width="9" stroke-linecap="round"/>`).join('')})
 +G(M('dial',()=>{S(58);return[0,1,2].map(i=>G(cr(-94,-13,188,26,C.gd,3,'s2')+blob(-92,0,21,C.g2,'')+blob(92,0,21,C.g2,''),0,0,1,i*60)).join('')+blob(0,0,36,C.g2)}),0,-318,1,io(q)*150)};
film({sign:'STARBUCKS',signW:800,cut:[C.pl,C.gd,C.wh],front,room:()=>roomBox(C.pl,C.mt),hook,hookY:1266,
 body:t=>sce(t,s('cut')+.95,F1,()=>hold(t))+sce(t,F1,F2,()=>fifty(t,0))+sce(t,F2,F3,()=>fifty(t,1))+sce(t,F3,F4,()=>points(t))+sce(t,F4,F5,()=>fees(t))+sce(t,F5,F6,()=>once(t))+sce(t,F6,F7,()=>early(t))+sce(t,F7,F8,()=>comeback(t))+sce(t,F8,F9,()=>never(t))+sce(t,F9,F10,()=>lose(t))+sce(t,F10,1e4,()=>answer(t)),
 over:t=>t>s('held')-.2&&t<F1+.1?loaders(t):'',
 foot:[[0],[s('held')-.1,'Worldwide, September 27, 2026.','Starbucks doesn’t say how much of it is points.'],[s('banks')-.1,'Our math: 3,579 of 4,190 insured banks, late 2026.'],[s('bank')-.1,'An example.'],[s('load')-.1,'Some states make stores pay out small balances in cash.','Money on a Starbucks card isn’t insured like a bank account.'],[s('points')-.1,'25 bonus Stars for loading $50 in the app, December 2026.'],[s('ten')-.1,'Average for Visa debit cards from big banks, 2025.','Other cards differ. What Starbucks really pays isn’t public.'],[s('once')-.1,'Our math: ten fees are about $2.23. One fee on $50 is about 25 cents.'],[s('early')-.1],[s('never')-.1,'Year to September 27, 2026. An estimate by Starbucks.','No expiry in the U.S. Some unspent money may go to the states.'],[s('end')-.1]]});

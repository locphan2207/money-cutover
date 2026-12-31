// One color for each thing: MoviePass (phone, bosses) is mint, you are tomato, theaters are purple with a tomato sign, tickets are pink, investors are dark plum and pink.
// To scale: one coin is $1 ($10 in, $27 out, a $9 ticket has 9 places), one small person is 100,000 members, one cell on the calendar is a day.
const TC='#f7a3b8',LP='#f9c4d0',st=id=>s(id)-.15,x=(t,a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.25,f):'';
const you=(m='happy')=>guy(C.tm,0,m),mp=(m='happy',k=1)=>guy(C.mt,k,m,C.mt),inv=(i,m='happy')=>guy([C.pl,C.b3][i],i?0:2,m);
// a ticket, centred on 0,0
const tkP=(w,h)=>[[-w/2,-h/2],[w/2,-h/2+2],[w/2+1,-h*.16],[w/2-h*.13,0],[w/2,h*.17],[w/2-1,h/2],[-w/2,h/2+1],[-w/2-1,h*.17],[-w/2+h*.13,0],[-w/2,-h*.16]];
const tick=(l,w=300,h=150,z=60)=>M('tick'+[l,w,h],()=>{S(30);return poly(tkP(w,h),TC,h<60?'s2':'sh')+(l?T(0,z*.35,z,l,C.tm):'')});
const mini=()=>M('mini',()=>{S(31);return poly(tkP(58,38),TC,'s2')+cr(-15,-4,30,8,C.tm,1,'')});
// the $9 ticket: nine places for nine coins. SX: where place j is
const SX=j=>-240+j*60,SY=45,tk9=()=>M('tk9',()=>{S(32);let b=poly(tkP(590,206),TC)+T(0,-10,92,'$9',C.tm);for(let j=0;j<9;j++){S(330+j);b+=blob(SX(j),SY,24,C.wh,'')}return b});
const hole=j=>M('hole'+j,()=>{S(330+j);return blob(0,0,25,C.tm,'')+`<path d="M-10 0h20" stroke="${C.wh}" stroke-width="7" stroke-linecap="round"/>`});
// the phone, 340 by 560, standing on 0,0
const phone=(kind,p='$10')=>M('ph'+kind+p,()=>{S(34);const big=kind=='icon';let b=cr(-170,-560,340,560,C.mt,6)+cr(-146,-526,292,466,C.wh,4,'')+blob(0,-31,15,C.pl,'');
 if(!big)b+=cr(-146,-526,292,92,C.pl,3,'')+T(0,-461,52,'MoviePass',C.wh);
 if(kind=='full')b+=T(0,-350,58,'unlimited',C.pl)+T(0,-290,58,'movies',C.pl)+T(0,-155,142,p,C.tm)+T(0,-88,54,'a month',C.pl);
 if(kind=='price')b+=(p=='$50'?T(0,-345,60,'up to',C.pl):'')+T(0,-205,150,p,C.tm)+T(0,-130,60,'a month',C.pl);
 if(kind=='app')b+=poly([[-54,-335],[-54,-165],[74,-250]],C.tm,'s2');
 if(kind=='back')b+=T(0,-345,62,'credits',C.pl)+[0,1,2,3,4].map(i=>cr(-120+i*51,-300,36,36,C.b2,2,'')).join('')+T(0,-120,58,'movies',C.pl);
 if(big)b+=T(0,-135,160,p,C.tm);return b});
// the phone breaking in two. q: 0 whole, 1 broken
const broken=q=>{const z=[[-190,-300],[-110,-350],[-40,-300],[30,-365],[100,-315],[190,-370]],d=u=>`M${z.map(p=>p.join(' ')).join('L')}L190 ${u?40:-600}L-190 ${u?40:-600}Z`;return q<=0?phone('icon'):[0,1].map(u=>`<clipPath id="bk${u}"><path d="${d(u)}"/></clipPath>`+G(G(`<g clip-path="url(#bk${u})">${phone('icon')}</g>`,0,280),u?-16*q:40*q,-280+(u?14*q:-34*q),1,u?-6*q:16*q)).join('')};
const cinema=l=>M('cin'+l,()=>{S(50+l.length);let b=cr(-185,-330,370,330,C.p2,6);for(const X of[-150,70])b+=cr(X,-235,80,120,C.wh,4,'s2')+cr(X+9,-226,62,102,X<0?C.b2:C.mt,3,'');
 b+=cr(-56,-190,55,190,C.tm,3,'s2')+cr(1,-190,55,190,C.tm,3,'s2')+cr(-16,-100,8,36,C.wh,1,'')+cr(8,-100,8,36,C.wh,1,'')+cr(-215,-400,430,124,C.tm,6);for(let i=0;i<9;i++)b+=blob(-184+i*46,-384,9,C.wh,'')+blob(-184+i*46,-292,9,C.wh,'');
 const z=l.length<4?78:62;return b+T(0,-338+z*.35,z,l,C.wh)});
const bucket=()=>M('bk',()=>{S(20);let b=poly([[-96,-232],[98,-236],[72,0],[-74,-2]],C.wh);for(let i=-1;i<=1;i++)b+=poly([[i*62-15,-232],[i*62+13,-234],[i*47+10,-2],[i*47-11,-2]],C.tm,'s2');for(let i=0;i<19;i++)b+=G(pop(23,i),-90+(i%7)*30+(i>13?16:0),-236-Math.floor(i/7)*25+rnd(i)*10);return b});
const lock=()=>M('lock',()=>{S(51);return `<path d="M-36 -40V-74A36 36 0 0 1 36 -74V-40" fill="none" stroke="${C.p2}" stroke-width="20"/>`+cr(-62,-48,124,104,C.pl,5,'s2')+blob(0,-6,14,C.wh,'')+cr(-6,-4,12,34,C.wh,1,'')});
const share=()=>M('share',()=>{S(52);return cr(-43,-41,86,82,C.mt,3,'s2')+T(0,9,28,'share',C.pl)+cr(-26,-26,52,7,C.wh,1,'')+cr(-26,20,52,7,C.wh,1,'')});
const bub=(w,h,tx,ty,c=LP)=>M('bub'+[w,h,tx,ty],()=>{S(53);return poly([[-w/2,-h/2+16],[-w/2+18,-h/2],[w/2-16,-h/2+3],[w/2,-h/2+20],[w/2-3,h/2-18],[w/2-20,h/2],[tx+34,h/2-2],[tx,ty],[tx-30,h/2],[-w/2+16,h/2-2],[-w/2-2,h/2-20]],c,'s2')});
const turn=(t,a,f0,f1)=>G(t<a+.18?f0:f1,0,0,flip(t,a),0,1);
// the month on the wall: 30 days, a place for a ticket on each. n(i): size of the ticket on day i, or [dx,dy,size,turn]
const CX=i=>-340+(i%10)*75.5,CY=i=>-62+Math.floor(i/10)*98;
const month=(l,n)=>M('mon'+l,()=>{S(54);let b=cr(-395,-190,790,386,C.pl,7)+T(0,-122,66,l,C.wh);for(let i=0;i<30;i++){S(400+i);b+=cr(CX(i)-33,CY(i)-42,66,84,C.p2,2,'')}return b})+[...Array(30).keys()].map(i=>{const k=n(i);return G(mini(),CX(i)+k[0],CY(i)+k[1],k[2]*1.06,k[3])}).join('');
const front=d=>{S(40);let b=poly(flat(d,zig()),C.p2);S(41);const px=540+d*335;
 b+=cr(px-120,590,240,330,C.pl,6)+cr(px-102,608,204,294,d<0?C.mt:C.bg,4,'s2')+(d<0?G(tick('',150,90),px-22,755,1,-14)+cr(px-60,850,120,16,C.pl,2,''):blob(px+18,750,62,C.pl)+[0,72,144,216,288].map(a=>blob(px+18+33*Math.cos(a/57.3),750+33*Math.sin(a/57.3),11,C.bg,'')).join('')+cr(px-60,850,120,16,C.pl,2,''));
 for(let i=0;i<6;i++){const X=(d<0?56:548)+i*(d<0?79:80),w=80;b+=poly([[X,452],[X+w,452],[X+w,532],[X+w/2,560],[X,532]],i%2?C.wh:C.tm,'s2')}
 return b+(d<0?cr(390,930,143,330,C.tm,4,'s2')+cr(500,1080,14,70,C.wh,2,'s2'):cr(548,930,143,330,C.tm,4,'s2')+cr(566,1080,14,70,C.wh,2,'s2'))};

// 1. a movie every day, $10
const A0=s('app')-1,TK0=W('app',.5),TKN=W('app',.68),PR=W('app',.72);
function app(t){const j=Math.abs(Math.sin(t*7))*(t>TK0&&t<TKN?16:0);
 return G(month('2017',i=>[0,0,back(P(t,TK0+(TKN-TK0)*i/30,.2)),0]),540,694)+G(you(),350,GY-j,.86,Math.sin(t*3)*1.5)+tag('you',205,1050,on(t,s('app')+.1),120,58,C.wh,C.pl)
 +G(turn(t,PR,phone('app'),phone('price')),735,GY,(back(P(t,W('app',.25),.35))||0)*(.6+.05*Math.sin(P(t,PR+.3,.3)*Math.PI)),-2+Math.sin(t*2)*1.2)}
// 2. it used to cost up to $50: people walk past, two join
const JN=W('before',.7);
function before(t){let b=tag('2016',540,556,on(t,st('before')+.2),250,86,C.wh,C.pl)+G(turn(t,W('before',.3),phone('price'),phone('price','$50')),540,GY,1.12,Math.sin(t*2)*.8);
 [[238,C.gd,1],[842,C.wh,0]].forEach(([X,c,k],i)=>{const q=P(t,JN+i*.3,.45);if(q>0)b+=G(person([C.p2,C.b3][i],k),lp(i?1000:80,X,out(q)),GY-Math.abs(Math.sin(q*9))*14*(q<1),1.7*Math.min(1,q*4),Math.sin(t*4+i)*2)});return b}
function passers(t){const a=st('before')+.15;let b='';for(let i=0;i<11;i++){const q=P(t,a+i*.16,1.5);if(q<=0||q>=1)continue;const d=i%3==1?-1:1;b+=G(person([C.tm,C.p2,C.wh,C.pl,C.mt][i%5],i,'flat'),d>0?lp(-80,1160,q):lp(1160,-80,q),1318+(i%3)*24-Math.abs(Math.sin(t*14+i))*16,1.4,Math.sin(t*14+i)*6)}return b}
// 3. MoviePass pays the theater, you get the ticket
const PAY=W('buy',.32),TKT=W('buy',.5);
function buy(t){const w=io(P(t,s('buy')-.1,.8)),q=io(P(t,TKT,.65)),up=Math.sin(q*Math.PI);
 return G(cinema('theater'),795,GY,.98+.03*Math.sin(P(t,PAY+.5,.8)*Math.PI*3))+G(you(),lp(140,215,w),GY-Math.abs(Math.sin(w*12))*12,.95,Math.sin(t*3)*1.5)+G(mp(t>PAY?'flat':'happy'),460,GY,.95,Math.sin(t*2.4)*1.3)
 +tag('you',215,838,on(t,s('buy')),120,56,C.wh,C.pl)+tag('MoviePass',460,838,on(t,s('buy')+.2),230,52,C.mt,C.pl)
 +(q>0?G(tick('movie ticket',430,210,66),lp(790,440,q),lp(1130,618,q)-up*40,lp(.3,1.18,q),-4+Math.sin(t*2)):'')
 +fly(t,PAY,9,.075,.55,[500,1070],[770,1080],150,32)
 +tag('full price',440,744,on(t,W('buy',.8)),250,62,C.tm,C.wh)}
// 4. one ticket leaves $1, two tickets cost $8 too much
const C0=W('two',.29),G1=W('two',.4),K1=W('two',.55),D2=W('two',.8),G2=W('two',.85),R2=W('two',.88),TXX=414,T1=792,T2=1040;
function two(t){const d=back(P(t,D2-.12,.32));let b=d>0?G(tk9(),TXX,lp(T1,T2,d),.95,0):'';b+=G(tk9(),TXX,T1,.95*back(P(t,s('two')+.1,.4)),-1+3*Math.sin(P(t,W('two',.14),.4)*9)*(1-P(t,W('two',.14),.4)));
 b+=tag('you pay $10',430,540,on(t,C0),330,58,C.wh,C.pl);
 for(let j=0;j<8;j++)b+=G(hole(j+1),TXX+SX(j+1)*.95,T2+SY,.95*back(P(t,R2+j*.035,.18)));
 b+=G(mp(t>R2?'sad':t>K1+.3?'happy':'flat'),832,GY,.98,t>R2?Math.sin(t*22)*1.5:Math.sin(t*2.5)*1.5)+tag('MoviePass',834,862,on(t,s('two')+.2),200,42,C.mt,C.pl);
 for(let j=0;j<10;j++){const a=back(P(t,C0+j*.04,.22));if(a<=0)continue;const X0=185+j*60,Y0=628;if(j<9){const q=io(P(t,G1+j*.05,.4));b+=G(coin(j,26),lp(X0,TXX+SX(j)*.95,q),lp(Y0,T1+SY,q),a)}
  else{const q=io(P(t,K1,.45)),r=io(P(t,G2,.35));b+=G(coin(j,26),lp(lp(X0,832,q),TXX+SX(0)*.95,r),lp(lp(Y0,772,q),T2+SY,r)-Math.sin(r*Math.PI)*60,a*lp(1,lp(1.5,1,r),q))}}
 return b+tag('keeps $1',830,676,on(t,K1+.25,D2-.2),220,50,C.mt,C.pl)+tag('loses $8',828,740,on(t,R2+.05),220,52,C.tm,C.wh)}
// 5 and 6. the plan: theaters hand over some coins. Then AMC says no, and the coins go back
const N0=st('amc'),NO=W('amc',.31),FP=W('amc',.47),LS=W('amc',.69),BR=W('amc',.86),TY=612;
function plan(t){let b='';const am=io(P(t,N0+.1,.4)),no=t>NO,k=lp(1,1.22,am);
 // the ticket that was short $8
 const tk=on(t,-9,LS-.05);
 if(tk>0){let u=G(tk9(),0,0,1),full=t>FP+.18;for(let j=0;j<9;j++){const a=j<4?W('plan',.58)+(j-1)*.1:W('plan',.81)+(j-4)*.1,q=j<1||j>6?0:io(P(t,a,.5)),z=j<1||j>6?0:io(P(t,NO+(j-1)*.05,.45)),fx=j<4?450:870,fy=j<4?1180:1040;
   if(full){const g=P(t,FP+.55+j*.06,.45);u+=G(coin(j,26),lp(SX(j),100,io(g)),lp(SY,1080-TY,io(g)),g<1?1:0);continue}
   if(j>0)u+=G(hole(j),SX(j),SY+2);if(j<1)u+=G(coin(j,26),SX(0),SY);else if(q>0&&z<1)u+=G(coin(j,26),lp(lp(fx-540,SX(j),q),110,z),lp(lp(fy-TY,SY,q),1080-TY,z)-Math.sin(q*Math.PI)*70,Math.min(1,q*6))}
  b+=G(u,540,TY,tk*flip(t,FP),0,tk)}
 const cn=G(turn(t,N0+.08,cinema('theaters'),cinema('AMC')),640,GY,k,no&&t<NO+.5?Math.sin(t*36)*1.2:0);
 const pep=G(bucket(),874,GY,.7*back(P(t,W('plan',.72),.3))*(1-io(P(t,N0+.3,.3))),4)+G(tick('ticket',190,96,48),470,1200,back(P(t,W('plan',.52),.3))*(1-io(P(t,N0+.3,.3))),-5);
 // two smaller theaters, so AMC is the biggest
 const sm=on(t,N0+.45,NO+.35);
 const c=b;b=cn+[[390,.42],[902,.42]].map(([X,z],i)=>G(cinema('small'),X,GY+6,z*sm)).join('')+pep+c;
 b+=G(mp(t>NO?'sad':t>W('plan',.62)?'happy':'flat'),215,GY,.95,Math.sin(t*3)*1.6)+tag('MoviePass',222,838,on(t,st('plan')+.25),200,42,C.mt,C.pl);
 b+=tag('short $8',540,756,on(t,st('plan')+.3,W('plan',.56)),220,52,C.tm,C.wh);
 const nk=P(t,NO,.2);if(nk>0)b+=stamp('NO',lp(2,1,nk*nk)*(1-io(P(t,FP-.1,.25))),640,1062,-8,300,118,C.pl);
 b+=tag('full price',540,744,on(t,FP+.3,LS-.05),220,45,C.wh,C.tm);
 const bk=on(t,LS);if(bk>0){const q=back(P(t,BR,.35));b+=G(bub(430,250,80,185)+G(broken(q),0,96,.34,t<BR?Math.sin(t*16)*3:0),560,620,bk)}
 return b}
// 7. three million join. $10 in, $27 out, 24 of it for tickets
const SB=W('spent',.285),IN=W('spent',.36),OU=W('spent',.63),TI=W('spent',.86),ox=i=>360+(i%10)*60,oy=i=>705+Math.floor(i/10)*66;
const crowd=t=>{let b='';for(let i=0;i<30;i++){const c=i%10,r=Math.floor(i/10),q=back(P(t,st('spent')+.15+(2-r)*.12+rnd(i)*.7,.3));b+=G(person([C.tm,C.p2,C.b2,C.pl,C.b3][(i*3+r)%5],i),168+c*82+(r%2?8:0),GY-(2-r)*172-Math.abs(Math.sin(t*6+i))*10*(q>=1),1.32*q,Math.sin(t*4+i)*3)}return b+tag('3 million members',540,640,on(t,W('spent',.07)),680,84,C.mt,C.pl)};
function spent(t){let b=tag('$10 in',228,575,on(t,IN),180,48,C.mt,C.pl)+tag('$27 out',232,771,on(t,OU),170,46,C.tm,C.wh);
 for(let i=0;i<10;i++)b+=G(coin(i,28),ox(i),575,back(P(t,IN+i*.07,.22)));
 for(let i=0;i<27;i++){const a=OU+.05+i*.034,f=TI+i*.022,q=P(t,a,.3);if(q>0)b+=G(turn(t,i<24?f:1e9,coin(i,28),mini()),lp(540,ox(i),io(q)),lp(1060,oy(i),io(q)),Math.min(1,q*4))}
 return b+tag('tickets',770,915,on(t,W('spent',.92)),220,60,TC,C.tm)+G(mp(t>OU+.4?'o':'happy'),540,GY,.88,t>OU?Math.sin(t*18)*1.6:Math.sin(t*3)*1.5)+tag('MoviePass',330,1120,on(t,SB+.2),240,50,C.mt,C.pl)}
// 8. investors buy pieces of the owner, and that fills the hole
const SH0=W('who',.5),IVX=[690,856];
const PO=[3,7,11,2,6,10,1,5,9,0];
function who(t){let b=M('wb',()=>{S(55);return cr(150,520,780,250,C.pl,7)});const h=W('who',.18);
  for(let i=0;i<27;i++){const X=230+(i%10)*69,Y=575+Math.floor(i/10)*69;S(430+i);b+=M('wh'+i,()=>{S(430+i);return blob(X,Y,27,C.p2,'')});if(i<10)b+=G(coin(i,28),X,Y);else{const a=SH0+(i-10)*.115,q=P(t,a,.5),sx=IVX[i%2]-20;if(q>0)b+=G(coin(i,28),lp(sx,X,io(q)),lp(1060,Y,io(q))-Math.sin(q*Math.PI)*50,Math.min(1,q*6));else if(t<h+.2)b+=G(T(0,17,48,'?',C.gd),X,Y,back(P(t,s('who')+.05+(i-10)*.02,.2))*(1-P(t,h,.2)),Math.sin(t*12+i)*8)}}
 // the owner's paper: whole, then cut into shares
 const o=on(t,W('who',.36)),g=lp(0,12,io(P(t,SH0-.15,.35)));
 if(o>0){let u='';for(let i=0;i<12;i++){const c=i%4,r=Math.floor(i/4),n=PO.indexOf(i),q=n<0?0:P(t,SH0+.1+n*.2,.5);if(q>=1)continue;const X=(c-1.5)*(86+g),Y=(r-1)*(82+g);if(q<=0)u+=G(share(),X,Y,1)}
  b+=G(M('own',()=>{S(56);return cr(-215,-155,430,310,LP,5,'')})+u,350,1085,o);
  PO.forEach((i,n)=>{const q=P(t,SH0+.1+n*.2,.5);if(q>0){const e1=io(q),X=350+(i%4-1.5)*98,Y=1085+(Math.floor(i/4)-1)*94;fl.push(G(share(),lp(X,IVX[(n+1)%2]-6+(n>>1)*5,e1),lp(Y,1120-(n>>1)*13,e1)-Math.sin(q*Math.PI)*90,lp(1,.8,e1),lp(0,-8+(n*7)%17,e1)))}})}
 b+=tag('MoviePass’s owner',352,880,on(t,W('who',.38)),380,46,C.mt,C.pl);
 [0,1].forEach(i=>{const q=back(P(t,h+i*.12,.35));b+=G(inv(i),IVX[i],GY,.97*q,Math.sin(t*3+i)*1.6)});
 b+=tag('investors',773,838,on(t,h+.15),230,54,C.wh,C.pl)+fl.join('');fl.length=0;return b}
const fl=[];
// 9. the two who go the most are locked out
const LK=W('lock',.27),MX=[215,415,625,835],MN=[2,13,3,16];
function locked(t){let b='';MX.forEach((X,i)=>{const hot=i%2,on1=hot&&t>LK+.3;b+=G(guy([C.b2,C.p2,C.b3,C.tm][i],i,on1?'sad':'happy'),X-32,GY,.76,on1?Math.sin(t*20)*1.5*(1-P(t,LK+.3,.8)):Math.sin(t*3+i)*1.5);
  for(let j=0;j<MN[i];j++)b+=G(mini(),X+58+(rnd(j+i*9)-.5)*8,GY-20-j*24,1.25*back(P(t,st('lock')+.3+j*.035,.2)),(rnd(j+i*5)-.5)*8);
  b+=G(phone('app'),X-32,GY-28,.2)});
 b+=G(phone('app'),540,752,.45*on(t,st('lock')+.1,W('lock',.4)),Math.sin(t*20)*(t>LK-.3&&t<LK?3:0));
 [1,3].forEach((i,n)=>{const q=P(t,LK+n*.08,.3);if(q>0)b+=G(lock(),lp(540,MX[i]-32,q),lp(640,1186,q*q),lp(.6,.84,q)*(1+.2*Math.sin(P(t,LK+.3+n*.08,.2)*Math.PI)))});
 b+=tag('75,000 members',540,600,on(t,W('lock',.41),W('lock',.84)),620,78,C.tm,C.wh)+tag('locked out',540,712,on(t,W('lock',.5),W('lock',.84)),360,56,C.wh,C.tm);
 const g=W('lock',.85);return b+G(M('gov',()=>{S(57);let u=cr(-190,-150,380,150,C.wh,4)+cr(-206,-16,412,26,C.pl,3,'s2');for(let i=0;i<5;i++)u+=cr(-168+i*76,-140,32,126,C.b2,3,'s2');return u+poly([[-220,-146],[0,-262],[220,-146]],C.pl)+T(0,-160,42,'government',C.wh)}),540,820,1.12*back(P(t,g,.35)))}
// 10. the cash runs out, then the tickets do
const CO=W('out',.42),FA=W('out',.67),KEEP=[4,15,26];
function outc(t){let b=G(month('2018',i=>{if(KEEP.includes(i))return[0,0,1+(t>FA+.4?.22:0),0];const q=P(t,FA+rnd(i)*.35,.75);return[(rnd(i+4)-.5)*160*q,-60*Math.sin(q*3)+760*q*q,q<1?1:0,q*(rnd(i+8)-.5)*300]}),540,694);
 const tip=back(P(t,CO,.4)),n=12;let c='';for(let i=0;i<n;i++){const a=s('out')+.15+(n-1-i)*((CO-s('out')-.5)/n);if(t<a)c+=G(coin(i,28),-78+(i%4)*52,-172-Math.floor(i/4)*34)}
 const box=c+M('box',()=>{S(58);return cr(-125,-160,250,160,C.p2,5)+cr(-138,-178,276,36,C.pl,4,'s2')+T(0,-54,80,'cash',C.wh)});
 for(let i=0;i<n;i++){const q=P(t,s('out')+.15+(n-1-i)*((CO-s('out')-.5)/n),.5);if(q>0&&q<1)b+=G(coin(i,28),lp(462+(i%4)*52,300+i*42,io(q)),lp(1060,800,io(q)),Math.min(1,(1-q)*5))}
 b+=G(mp(t>CO-.3?'sad':'o'),255,GY,.86,Math.sin(t*3)*1.6)+G(box,540,GY-(tip>0&&tip<1?30*Math.sin(tip*3):0),1,-9*tip+(t>CO+.3&&t<CO+1?Math.sin(t*26)*3:0))+tag('empty',540,1035,on(t,CO+.2),200,58,C.tm,C.wh);
 return b+G(you(t>FA+.2?'sad':'happy'),815,GY,.86,Math.sin(t*2.6)*1.6)+tag('only 3',815,836,on(t,W('out',.74)),200,64,C.wh,C.tm)}
// 11. closed. The shares crumple
const SD=W('shut',.27),WO=W('shut',.72);
function shut(t){const d=P(t,SD,.35),dr=d*d;let b=tag('2019',540,560,on(t,st('shut')+.2),260,90,C.wh,C.pl);
 const sh=`<clipPath id="scr"><rect x="-146" y="-526" width="292" height="466"/></clipPath><g clip-path="url(#scr)">${G(M('shut',()=>{S(59);let u=cr(-150,-470,300,470,C.p2,2,'');for(let i=0;i<9;i++)u+=cr(-150,-462+i*52,300,10,C.pl,1,'');return u}),0,lp(-530,-58,dr))}</g>`;
 b+=G(phone('full')+sh+(d>=1?G(M('clo',()=>{S(60);return cr(-165,-60,330,120,C.tm,5)+T(0,27,82,'closed',C.wh)}),0,-300,1+.25*(1-P(t,SD+.35,.2)),-7):''),540,GY,1.02,d>0&&d<1?Math.sin(t*40):0);
 [0,1].forEach(i=>{const X=i?852:228,q=io(P(t,WO+i*.12,.6)),f=P(t,WO+.75+i*.12,.4),k=back(P(t,W('shut',.45)+i*.1,.35));b+=G(inv(i,q>.3?'sad':'happy'),X,GY,.97*k,Math.sin(t*3+i)*1.5);
  if(q<1)b+=G(share(),X,790,1.75*k*lp(1,.35,q),q*200+Math.sin(t*3)*2,1.75*k*lp(1,.2,q));if(q>.55)b+=G(M('crum',()=>{S(61);return blob(0,0,34,C.mt)+cr(-14,-10,24,6,C.pl,1,'')+cr(-6,4,18,6,C.wh,1,'')}),X+(i?72:-68)*Math.sqrt(f),lp(790,1225,f*f),1,f*300)});return b}
// 12. what the bosses knew, and what they told investors
const TL2=W('guilty',.51),GU=W('guilty',.83);
function guilty(t){const kn=W('guilty',.24),b0=[236,434];let b=b0.map((X,i)=>G(mp(t>GU?'sad':t>TL2?'happy':'flat',i),X,GY,1,Math.sin(t*2.6+i)*1.4)).join('')+tag('two bosses',335,842,on(t,W('guilty',.12)),280,54,C.mt,C.pl);
 const k=on(t,kn);if(k>0)b+=G(bub(380,236,10,185)+G(broken(back(P(t,W('guilty',.38),.35))),0,96,.34),322,634,k);
 b+=[0,1].map(i=>G(inv(i,t>GU?'sad':t>TL2+.5?'happy':'flat'),[722,872][i],GY,.95*back(P(t,st('guilty')+.15+i*.1,.35)),Math.sin(t*3+i)*1.4)).join('')+tag('investors',795,842,on(t,st('guilty')+.3),220,52,C.wh,C.pl);
 const m=on(t,TL2,GU-.15);if(m>0)b+=G(bub(330,236,-150,175,C.p2)+G(M('okph',()=>phone('icon')+blob(150,-60,95,C.tm)+`<path d="M104 -62l34 38l62 -78" stroke="${C.wh}" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),0,96,.34,Math.sin(t*5)*3),768,634,m);
 b0.forEach((X,i)=>{const q=P(t,W('guilty',.88)+i*.12,.18);if(q>0)b+=G(M('gu',()=>{S(62);return cr(-82,-40,164,80,C.tm,4,'s2')+T(0,18,52,'guilty',C.wh)}),X,1115,lp(2,1,q*q),i?5:-6)});return b}
// 13. AMC's own plan
const FM=W('own',.22),TH=W('own',.36),B0=W('own',.475),TR=W('own',.75),PC=W('own',.905);
const tearZ=()=>{S(77);const z=[];for(let i=0;i<=8;i++)z.push([64+(i%2?14:-14)+jt(3),-115+i*28.75]);return z};
const part=h=>M('part'+h,()=>{const z=tearZ();S(78);return h?poly([...z,[318,117],[320,34],[292,0],[320,-34],[322,-114]],TC):poly([[-320,-114],...z,[-322,116],[-320,34],[-292,0],[-320,-34]],TC)});
const amcCard=l=>M('ac'+l,()=>{S(63);return cr(-205,-130,410,260,C.p2,6)+cr(-205,-130,410,72,C.tm,4,'')+T(0,-74,54,'AMC plan',C.wh)+(l?T(0,-14,40,'up to',C.wh)+T(0,66,92,'$30',C.gd)+T(0,110,38,'a month',C.wh):tkP&&G(tick('',150,90),0,34,1,-8))});
function own(t){let b='';const bump=1+.05*Math.sin(P(t,W('own',.5),.5)*Math.PI);
 b+=G(cinema('AMC'),754,GY,.91*bump*back(P(t,st('own')+.05,.4)));
 const a=1-io(P(t,B0-.05,.3));if(a>0)b+=G(turn(t,TH,amcCard(''),amcCard('$30')),342,650,1.02*back(P(t,W('own',.08),.35))*a,-2+Math.sin(t*2)*1.3)
  +G(M('wk',()=>{S(64);let u=cr(-205,-125,410,250,C.pl,6)+T(0,-58,58,'1 week',C.wh);for(let i=0;i<7;i++){S(440+i);u+=cr(-191+i*55.3,-32,49,124,C.p2,2,'')}return u})+[0,2,4,5].map((d,i)=>G(mini(),-166+d*55.3,30,1.15*back(P(t,FM+i*.13,.25)),-90)).join(''),342,980,back(P(t,W('own',.15),.35))*a);
 const u=on(t,B0+.2),q=P(t,TR,.25),g=io(P(t,TR+.2,.55));
 b+=G(office('movie studio',C.td,300,330),300,GY,back(P(t,W('own',.66),.4)));
 if(u>0){const n=Math.sin(P(t,TR-.4,.4)*Math.PI*4)*2;
  b+=G(part(0)+(q>=1?T(-128,18,49,'studio’s part',C.tm):''),lp(540,lp(526,456,g),q),lp(640,700,g),u,n-g*3)+G(part(1)+(q>=1?T(194,20,58,'AMC',C.tm):''),lp(540,lp(554,570,g),q),640,u,n+g*4);if(q<1)b+=G(T(0,26,76,'movie ticket',C.tm),540,640,u*(1-q),n)}
 const p=P(t,PC,.28);if(p>0)b+=G(bucket(),540,lp(300,GY,p*p),.92*(1+.08*Math.sin(P(t,PC+.28,.25)*Math.PI)),0)+fly(t,PC+.3,8,.07,.5,[540,1010],[754,1150],90,32);
 return b}
// 14. it is back, without "unlimited"
const UN=W('back',.72);
function backS(t){const q=P(t,UN,.75);return G(phone('back')+(q<1?G(M('strip',()=>{S(65);return cr(-146,-46,292,176,C.wh,3,'s2')+T(0,62,60,'unlimited',C.tm)}),q*70,-370+q*q*900,1,q*55+(t>UN-.4&&q<=0?Math.sin(t*30)*2.5:0)):''),540,GY,1.18,Math.sin(t*2.2)*1.3)
 +G(mp('happy'),225,GY,.97*back(P(t,st('back')+.2,.35)),Math.sin(t*4)*2.5)+G(you(t>UN+.2?'flat':'happy'),858,GY,.97*back(P(t,st('back')+.3,.35)),Math.sin(t*3)*1.5)}
// 15. investors' coins become your tickets, until there are none
const F0=W('end',.43),RO=W('end',.8),SO=W('end',.89),NC=16;
const movie=t=>{const o=(t*170)%560;return `<clipPath id="mv"><rect x="-250" y="-135" width="500" height="270"/></clipPath><g clip-path="url(#mv)">${cr(-252,-137,504,274,C.mt,2,'')+blob(165,-72,36,C.wh,'')+[-1,0,1].map(i=>G(M('mh',()=>{S(66);return poly([[-310,140],[-310,20],[-280,12],[-190,-40],[-90,30],[0,-25],[110,40],[200,-10],[280,12],[310,20],[310,140]],C.p2,'')}),i*560-o)).join('')+cr(-252,84,504,54,C.pl,2,'')+G(sedan(C.tm),-10+Math.sin(t*2)*40,106,.62,Math.sin(t*13)*1.2)}</g>`};
function endS(t){const gone=i=>F0+.05+i*((RO-F0-.45)/NC),dk=t>SO,ph=io(P(t,SO,.4));let b=M('scr0',()=>{S(67);return cr(270,494,540,310,C.pl,6)});
 b+=dk?G(M('dark',()=>{S(68);return cr(-250,-135,500,270,'#4a2a5c',2,'')+T(0,24,74,'The End',C.wh)}),540,649):G(movie(t),540,649);
 b+=[0,1].map(i=>G(inv(i,t>RO-.1?'sad':'happy'),[184,284][i],GY,.76*back(P(t,W('end',.3)+i*.1,.35)),Math.sin(t*3+i)*1.5)).join('')+tag('investors',245,900,on(t,W('end',.33)),220,50,C.wh,C.pl);
 for(let i=0;i<NC;i++){const a=gone(NC-1-i),q=P(t,a,.42),k=back(P(t,W('end',.32)+i*.015,.2));if(q<=0)b+=G(M('sl'+i%5,()=>{S(340+i%5);return cr(-38,-9,76,20,i%2?C.gd:C.g2,2,'s2')}),398+(rnd(i)-.5)*6,GY-12-i*18,k);else if(q<1)b+=G(coin(i,30),lp(392,545,io(q)),lp(GY-12-i*18,1090,io(q))-Math.sin(q*Math.PI)*90,1)}
 b+=G(phone('full')+(dk?`<rect x="-150" y="-530" width="300" height="474" fill="${C.pl}" opacity=".62"/>`:''),564,GY,.66,Math.sin(t*2)*(dk?0:1)+ph*-7);
 let n=0;for(let i=0;i<13;i++){const a=gone(i*NC/13)+.35,q=P(t,a,.45);if(q>0)b+=G(mini(),lp(570,722,io(q)),lp(1080,GY-20-i*22,io(q))-Math.sin(q*Math.PI)*100,1.2,(rnd(i)-.5)*9)}
 return b+G(you(dk?'sad':'happy'),846,GY-(t>F0+.4&&t<RO?Math.abs(Math.sin(t*7))*10:0),.88,Math.sin(t*2.7)*1.5)+tag('you',846,885,on(t,st('end')+.3),130,54,C.wh,C.pl)}
// the hook is too long for the shared caption, which would print it on one line. Same look, three lines
const capAll=caption;caption=t=>{if(t>=s('cut')-.07)return capAll(t);const l=L[0],z=76,ws=l.cap.split(' '),wt=ws.map(w=>w.length+2.2+(/\d/.test(w)?5:0)),tot=wt.reduce((a,b)=>a+b);let a=0;const sw=wt.map(w=>{const v=l.s+a/tot*(l.e-l.s);a+=w;return v});mx.font=`${z}px "Bagel Fat One"`;
 return [[0,1,2],[3,4,5],[6,7,8,9]].map((g,n)=>{const w=mx.measureText(g.map(j=>ws[j]).join(' ')).width+64,y=1322+n*98;S(200+n);return cr(540-w/2,y-z*.62,w,z*1.24,C.pl,4,'s2')+`<text x="540" y="${y+z*.33}" font-size="${z}" text-anchor="middle">${g.map(j=>`<tspan fill="${t>=sw[j]-.03&&(j==9||t<sw[j+1]-.03)?C.gd:C.wh}">${ws[j]}</tspan>`).join(' ')}</text>`}).join('')};
film({sign:'MOVIEPASS',signW:760,cut:[C.wh,C.mt,C.pl],front,room:()=>roomBox(C.pl,C.p2),hook:()=>G(phone('full'),0,0,1.42),
 body:t=>x(t,A0,st('before'),()=>app(t))+x(t,st('before'),st('buy'),()=>before(t))+x(t,st('buy'),st('two'),()=>buy(t))+x(t,st('two'),st('plan'),()=>two(t))+x(t,st('plan'),st('spent'),()=>plan(t))+x(t,st('spent'),SB,()=>crowd(t))+x(t,SB,st('who'),()=>spent(t))+x(t,st('who'),st('lock'),()=>who(t))+x(t,st('lock'),st('out'),()=>locked(t))+x(t,st('out'),st('shut'),()=>outc(t))+x(t,st('shut'),st('guilty'),()=>shut(t))+x(t,st('guilty'),st('own'),()=>guilty(t))+x(t,st('own'),st('back'),()=>own(t))+x(t,st('back'),st('end')-.2,()=>backS(t))+x(t,st('end')-.2,1e4,()=>endS(t)),
 over:t=>t>st('before')&&t<st('buy')+.1?passers(t):'',
 foot:[[0],[s('app')-.1,'$9.95 a month, from August 2017. One movie a day, no 3D or IMAX.'],[s('before')-.1,'The unlimited plan in 2016. The price depended on the city.','It had about 20,000 members that December.'],[s('buy')-.1],[s('two')-.1,'A made-up example. MoviePass paid about $9 a ticket in early 2018.'],[s('plan')-.1,'In return for bringing in more people. It also hoped to sell ads.','April to June 2018: ads were about $1 of every $80 it took in.'],[s('amc')-.1,'AMC, 2017 and 2018. Almost 1,000 small theaters did agree to share.'],[s('spent')-.1,'3 million members: June 2018.','$27: its owner’s costs, April to June 2018. Our math.'],[s('who')-.1,'Helios and Matheson, 2018. It also borrowed from investors.'],[s('lock')-.1,'From a 2021 Federal Trade Commission complaint, later settled.','It canceled their passwords, and resetting them often failed.'],[s('out')-.1,'July 2018. It borrowed $5 million. The new limit began that August.','From over 3 million members to about 225,000 by April 2019.'],[s('shut')-.1,'MoviePass’s owner went bankrupt in January 2020.'],[s('guilty')-.1,'The bosses of MoviePass and its owner, in 2024 and 2025.','One to fraud, the other to conspiracy to commit fraud.'],[s('own')-.1,'AMC Stubs A-List, late 2026. The price depends on the state.','The typical member sees 2 or 3 movies a month.'],[s('back')-.1,'One of its founders bought it in 2021. Plans now use credits.'],[s('end')-.1]]});

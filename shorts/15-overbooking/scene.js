// The plane always has exactly 100 seats, 10 by 10. One coin is $100 everywhere. The crowd at "1 in 36,000" is 36,000 people.
const TC='#f7a3b8',EM=[17,34,58,71,86],SH=[C.p2,C.wh,C.gd,C.b2]; // ticket color, the 5 who don't come, passengers' shirts. Tomato is only for the 5 extra tickets
const notch=(w,h,c,f='sh')=>poly([[-w,-h],[w,-h+2],[w-2,-h*.4],[w-h*.34,0],[w,h*.4],[w-1,h],[-w,h-2],[-w+1,h*.4],[-w+h*.34,0],[-w,-h*.4]],c,f);
const ticket=(l,sub='',c=TC,ink=C.tm)=>M('tk'+l+sub+c,()=>(S(37),notch(210,100,c))+T(0,sub?18:42,sub?112:118,l,ink)+(sub?T(0,68,42,sub,c==TC?C.pl:C.wh):''));
const mini=(c=TC)=>M('mt'+c,()=>(S(38),notch(20,14,c,''))+`<rect x="-9" y="-3" width="18" height="6" fill="${c==TC?C.tm:C.wh}"/>`);
const chair=c=>M('ch'+c,()=>{S(31);return cr(-24,-24,48,50,c,2,'')+cr(-24,16,48,10,c==C.mt?'#6fbfa9':C.td,1,'')});
const rider=(c,k,m='happy')=>M('rd'+c+k%3+m,()=>{S(61+k%3);return cr(-19,4,38,21,c,2,'')+blob(0,-6,17,SK[k%3],'')+`<circle cx="-6" cy="-7" r="2.6" fill="${C.pl}"/><circle cx="6" cy="-7" r="2.6" fill="${C.pl}"/>`+mouth(m,-2,.34)});
const XY=i=>{const c=i%10;return[540+(c-4.5)*56+(c<3?-26:c>6?26:0),694+Math.floor(i/10)*56]};
const hull=()=>M('hull',()=>{S(35);let p=[[212,1310]];for(let i=0;i<=14;i++){const a=Math.PI*(1-i/14);p.push([540+Math.cos(a)*328,700-Math.sin(a)*192+jt(2)])}p.push([868,1310],[660,1600],[420,1600]);return poly([[240,850],[100,985],[100,1120],[240,1060]],C.p2)+poly([[840,850],[980,985],[980,1120],[840,1060]],C.p2)+poly(p,C.pl)+poly([[470,560],[532,548],[532,524],[492,532]],C.mt,'')+poly([[610,560],[548,548],[548,524],[588,532]],C.mt,'')});
// f(i) gives [what sits there: '' | 'tick' | a shirt color, width while turning over, seat color]
const seats=(t,f,a=-9,o={})=>hull()+[...Array(100).keys()].map(i=>{const[x,y]=XY(i),k=back(P(t,a+(Math.floor(i/10)+i%10*.4)*.07,.25));if(k<=0)return'';const[w,q=1,c=C.mt,m]=f(i);return G(chair(c)+(w?G(w=='tick'?mini():rider(w,i*7,m||'happy'),0,0,q,0,1):''),x,y,k*(c==C.tm?1.12+.07*Math.sin(t*7):1))}).join('');
const clip=b=>`<clipPath id="rm"><rect x="128" y="488" width="824" height="776"/></clipPath><g clip-path="url(#rm)">${b}</g>`;
const bubble=(w,h,dir=-1,c=C.pl)=>M('bub'+w+h+dir,()=>{S(44);return poly([[dir*w*.3,h/2-20],[dir*w*.12,h/2-20],[dir*w*.52,h/2+66]],c)+cr(-w/2,-h/2,w,h,c,7)});
const board=(w,h)=>M('bd'+w+h,()=>{S(70);return cr(-w/2,-h/2,w,h,C.pl,6)});
const cross=(r=60,w=26)=>`<path d="M${-r} ${-r}L${r} ${r}M${r} ${-r}L${-r} ${r}" stroke="${C.tm}" stroke-width="${w}" stroke-linecap="round" filter="url(#s2)"/>`;
const grip=()=>M('grip',()=>{S(80);const k='#c98d5e';let b=cr(-190,-2400,380,2000,C.p2,6)+cr(-215,-425,430,130,C.wh,6)+T(0,-334,96,'airline',C.tm)+cr(-150,-310,300,190,k,8);for(let i=0;i<4;i++)b+=cr(-152+i*78,-150,68,104,k,6,'s2');return b});
const clock=a=>M('clk',()=>{S(88);const d=(r,c,f)=>poly([...Array(24).keys()].map(i=>[Math.sin(i*.2618)*r+jt(2.5),Math.cos(i*.2618)*r+jt(2.5)]),c,f);let b=d(104,C.pl)+d(87,C.wh,'');for(let i=0;i<12;i++)b+=`<circle cx="${68*Math.sin(i*.5236)}" cy="${68*Math.cos(i*.5236)}" r="5" fill="${C.p2}"/>`;return b})+G(`<path d="M0 0V-58" stroke="${C.pl}" stroke-width="11" stroke-linecap="round"/>`,0,0,1,a)+G(`<path d="M0 0V-38" stroke="${C.tm}" stroke-width="13" stroke-linecap="round"/>`,0,0,1,a/12+60)+blob(0,0,10,C.pl,'');
const jet=(c,n)=>M('jet'+c+n,()=>{S(82);const w=n*40;let b=poly([[-w-90,-190],[-w,-190],[-w+80,-50],[-w-40,-40]],c)+cr(-w*.45,50,16,96,C.p2,2,'')+cr(w*.62,50,16,96,C.p2,2,'')+blob(-w*.45+8,150,30,C.pl,'')+blob(w*.62+8,150,30,C.pl,'')+poly([[-w-70,-60],[w-20,-72],[w+70,-36],[w+110,14],[w+50,58],[-w+20,66],[-w-80,0]],C.p2)+poly([[-60,14],[70,14],[-110,150],[-190,150]],c);for(let i=0;i<n-1;i++)b+=cr(-w+56+i*76*(n*2/(n*2)),-40,40,38,C.mt,3,'');return b+cr(w+14,-40,48,34,C.mt,3,'')});
const suitcase=c=>M('case'+c,()=>{S(89);return cr(-20,-92,40,30,C.pl,2,'')+cr(-38,-72,76,72,c,4,'s2')+cr(-38,-44,76,10,C.pl,1,'')});
const stackCoin=(i,x,y,r=30)=>G(coin(i,r),x,y);
// the hook: two people, one seat, the same seat number
const hook=()=>M('hook',()=>{S(24);const p=(x,c,k,r)=>G(guy(c,k,'o'),x,-112,1.6,r);let b=cr(-300,-150,70,150,C.pl,5)+cr(230,-150,70,150,C.pl,5)+cr(-250,-740,500,640,C.mt,8)+cr(-200,-806,400,116,'#6fbfa9',7);
 b+=p(-128,C.tm,0,-5)+p(128,C.p2,1,5);S(25);b+=cr(-300,-215,600,130,C.mt,7)+cr(-345,-330,80,250,'#6fbfa9',5)+cr(265,-330,80,250,'#6fbfa9',5);
 return b+G(ticket('12A','SEAT'),-158,-300,.78,-7)+G(ticket('12A','SEAT'),158,-300,.78,7)});
const front=d=>{S(40);let b=poly(flat(d,zig()),C.p2);S(41);const X=d<0?[96,240,384]:[566,710,854];
 for(let r=0;r<2;r++)X.forEach(x=>b+=`<g filter="url(#s2)"><rect x="${x}" y="${500+r*190}" width="104" height="146" rx="46" fill="${C.wh}"/></g><rect x="${x+15}" y="${515+r*190}" width="74" height="116" rx="34" fill="${r?C.mt:C.pl}"/>`);
 b+=cr(d<0?62:546,900,470,52,C.tm,4,'s2');return b+(d<0?cr(392,985,142,275,C.mt,4,'s2')+cr(500,1110,14,64,C.pl,2,''):cr(547,985,142,275,C.mt,4,'s2')+cr(566,1110,14,64,C.pl,2,''))};
const F0=s('plane')-1,F1=e('empty')+.22,F2=e('full')+.24,F3=e('twice')+.25,F4=e('many')+.2,F5=e('offer')+.2,F6=e('math')+.25,F8=e('law')+.25,F9=e('lost')+.15,F10=e('rare')+.2,F10b=W('now',.51),F11=e('now')+.24,F11b=W('ban',.46),F12=e('ban')+.35,F13=e('so')+.17;
const SOLD=W('miss',.06),SIT=W('miss',.42),GONE=W('miss',.62),TAKE=W('empty',.7);
function plane1(t){// 100 seats, one $200 ticket becomes 100 tickets, 95 people sit down, and it leaves with 5 empty seats
 const up=P(t,TAKE,e('empty')-TAKE+.12),sh=t>W('empty',.15)?Math.sin(t*40)*2.5:0;
 let b=seats(t,i=>{const no=EM.includes(i),land=SOLD+.2+(i%10*.5+Math.floor(i/10))*.045,f=no?GONE+EM.indexOf(i)*.1:SIT+i*.007;if(t<land)return[''];if(t<f+.18)return['tick',t<f?1:flip(t,f)];return no?['',1,C.tm]:[SH[i%4],flip(t,f)]},F0+.45);
 const tk=on(t,W('plane',.62),SOLD);
 if(t>=SOLD&&t<SOLD+1.3)for(let i=0;i<100;i++){const a=(i%10*.5+Math.floor(i/10))*.045,q=P(t,SOLD+a-.05,.25);if(q>0&&q<1){const[x,y]=XY(i);b+=G(mini(),lp(540,x,q),lp(930,y,q)-Math.sin(q*3.14)*60,lp(2.4,1,q),(1-q)*40)}}
 b+=tag('100 seats',540,615,on(t,W('plane',.3),SOLD+.55),330,74,C.wh,C.tm)+tag('all sold',540,615,on(t,SOLD+.75,GONE-.1),300,74,C.mt,C.pl)+tag('5 empty seats',540,615,on(t,GONE+.35),420,70,C.tm,C.wh);
 b+=G(ticket('$200','1 SEAT'),540,930,tk*1.35,-4+Math.sin(t*4)*1.5);
 return clip(G(b,sh,-1150*up*up))}
function wanters(t){// people with money, left standing there
 return[0,1,2,3,4].map(i=>{const a=W('empty',.36)+i*.08,k=on(t,a,F1-.25),x=220+i*160,l=i<2?-1:1,q=out(P(t,a,.55)),sad=t>TAKE+.35,w=q<1;return k>0?G(person([C.tm,C.p2,C.wh,C.tm,C.p2][i],i,sad?'sad':'happy')+(sad?'':G(cr(-22,-13,44,26,C.mt,2,'')+blob(0,0,8,C.gd,''),34,-92-6*Math.sin(t*14+i),1,-14)),lp(x+l*420,x,q),1352+(i%2)*14-(w||!sad?Math.abs(Math.sin(t*13+i))*18:0),1.75*k,w?Math.sin(t*15)*7:0):''}).join('')}
const LX=i=>[374+(i%10-4.5)*43,786+(Math.floor(i/10)-4.5)*47],DR=j=>W('extra',.26)+j*.17,MISS=j=>W('full',.08)+j*.13,MOR=W('full',.46),HOP=j=>W('full',.6)+j*.06,FULL=W('full',.72);
function sell(t){// 105 tickets for 100 seats. 5 holders don't come, and the 5 extra tickets fill the holes
 const m=io(P(t,MOR,.45)),kc=back(P(t,F1+.05,.35))*(1-io(P(t,MOR+.12,.2))),n=t>DR(2)+.2?'105 tickets':'100 tickets';let b='';
 b+=G(board(480,530),374,786,kc);if(m>0)b+=G(G(hull(),-540,-900),lp(374,540,m),lp(815,900,m),lp(.74,1,m)*back(P(t,MOR,.14)));
 for(let i=0;i<100;i++){const j=EM.indexOf(i),k=back(P(t,F1+.25+(i%10+Math.floor(i/10))*.03,.2));if(k<=0)continue;const[x0,y0]=LX(i),[x1,y1]=XY(i),x=lp(x0,x1,m),y=lp(y0,y1,m);if(m>.02)b+=G(chair(C.mt),x,y,m);
  const f=FULL+i*.004,show=t>=f+.18;if(j<0)b+=G(show?rider(SH[i%4],i*7):mini(),x,y,show||t>=f?k*flip(t,f):k,0,k);
  else{const q=t-MISS(j);if(q<.0)b+=G(mini(),x,y,k);else if(q<.18)b+=G(mini(),x,y,1+q*6,q*90);else if(q<1)b+=G(mini(),x+(j-2)*60*q,y+900*(q-.18)**2*2-90*q,2,q*300)}}
 b+=tag(n,374,1112,on(t,F1+.45,W('full',.24))*(1+.12*Math.sin(P(t,DR(2)+.2,.3)*Math.PI)),380,70,C.wh,C.tm);
 for(let j=0;j<5;j++){const a=P(t,DR(j),.26);if(a<=0)continue;const y0=570+j*104,h=P(t,HOP(j),.3),[x1,y1]=XY(EM[j]),hop=Math.sin(P(t,W('extra',.66)+j*.07,.25)*Math.PI)*16,f=FULL+.1+j*.04;
  if(h<1)b+=G(ticket('$200','',C.tm,C.wh),lp(778,x1,h),lp(lp(420,y0,a*a)-hop,y1,h)-Math.sin(h*Math.PI)*80,lp(.5,.1,h),(j%2?2:-2)+h*20);else b+=G(t<f+.18?mini(C.tm):rider(C.tm,j),x1,y1,flip(t,f),0,1)}
 b+=[0,1,2,3,4].map(j=>fly(t,W('extra',.66)+j*.07,2,.09,.4,[830,570+j*104],[800,1130],30,26)).join('')+tag('+$1,000',778,1130,on(t,W('extra',.74),MOR-.05),300,74,C.pl,C.gd);
 b+=tag('5 don’t come',374,1112,on(t,W('full',.24)+.25,MOR),400,66,C.tm,C.wh)+tag('all 100 full',540,615,on(t,FULL+.2),400,70,C.mt,C.pl);return clip(b)}
const T1=W('twice',.2),LOCK=W('twice',.52),B1=W('twice',.64),T2=W('twice',.76);
const lock=()=>M('lock',()=>{S(47);return`<path d="M-30 -20V-52a30 30 0 0 1 60 0V-20" stroke="${C.wh}" stroke-width="16" fill="none"/>`+cr(-48,-26,96,78,C.tm,4,'s2')+blob(0,10,12,C.pl,'')});
const bigSeat=(c=C.mt)=>M('bs'+c,()=>{S(26);const d=c==C.mt?'#6fbfa9':C.td;return cr(-110,-60,34,64,C.pl,3,'')+cr(76,-60,34,64,C.pl,3,'')+cr(-116,-440,232,390,c,6)+cr(-88,-476,176,64,d,5,'s2')}),seatLap=()=>M('lap',()=>{S(27);return cr(-132,-128,264,82,C.mt,5)+cr(-158,-190,44,148,'#6fbfa9',4,'s2')+cr(114,-190,44,148,'#6fbfa9',4,'s2')});
function twice(t){// the one who missed it paid, and the one who sits there paid too
 const w=P(t,B1,.55),sit=io(P(t,B1+.5,.25));
 let b=G(board(700,250),540,630,back(P(t,F2+.05,.35)))+(t>F2+.3?T(540,578,58,'the airline’s money',C.wh):'')+G(bigSeat(),600,GY,1.05);
 b+=G(guy(C.b3,2,'sad'),250,GY,1.02,Math.sin(t*2)*1.2)+(t<T1?G(ticket('$200'),318,1105,.42,-6):'')+tag('1 of those 5',292,832,on(t,F2+.35),290,48,C.wh,C.tm);
 if(w>0)b+=G(guy(C.tm,1,'happy'),lp(1080,600,out(w)),lp(GY,GY-92,sit)-(w<1?Math.abs(Math.sin(t*15))*16:0),.98*Math.min(1,w*5),w<1?Math.sin(t*15)*5:0);
 b+=G(seatLap(),600,GY,1.05)+tag('1 seat',600,1206,on(t,W('twice',.9)),190,54,C.wh,C.pl);
 b+=fly(t,T1,6,.08,.5,[280,1080],[365,680],120,30)+fly(t,T2,6,.07,.42,[600,960],[715,680],60,30);
 b+=tag('$200',365,680,on(t,T1+.6)*(1+.1*Math.sin(P(t,LOCK+.2,.25)*Math.PI)),240,96,C.gd,C.pl)+tag('$200',715,680,on(t,T2+.42),240,96,C.gd,C.pl)+(t>T2+.3?T(540,712,92,'+',C.wh):'');
 const l=P(t,LOCK,.22);if(l>0)b+=G(lock(),208,lp(480,690,l*l),.72,-8);return clip(b)}
const TWO=W('many',.4);
const many=t=>seats(t,i=>{const f=F3+.55+i*.011;return t<f?['']:[EM.includes(i)?C.tm:SH[i%4],Math.min(1,P(t,f,.15)+.1)]},F3-.6)+tag('102 people',540,548,on(t,W('many',.28)),360,70,C.wh,C.tm)+tag('100 seats',540,628,on(t,W('many',.7)),330,58,C.mt,C.pl);
const manyOver=t=>[0,1].map(i=>{const a=TWO+i*.18,q=out(P(t,a,.6)),k=on(t,a,F4-.25),x=i?800:280;return k>0?G(guy(i?C.b3:C.tm,i*2,q<1?'happy':'o')+G(ticket('$200'),i?-58:58,-150,.34,i?8:-8),lp(i?1300:-220,x,q),GY+86-(q<1?Math.abs(Math.sin(t*14))*18:0),.98*k,q<1?Math.sin(t*14)*5:Math.sin(t*5+i)*2):''}).join('');
const O2=W('offer',.06),NO=W('offer',.33),O3=W('offer',.6),YES=W('offer',.82),VOL=[2,4],CW=[C.tm,C.b3,C.p2,C.b2,C.mt,C.gd];
function gate(t){// the airline asks, then raises the offer until two people say yes
 const f2=t>O2+.18,f3=t>O3+.18,q=flip(t,O2)*flip(t,O3),bk=back(P(t,s('ask')+.1,.35)),h=1+.12*Math.sin(P(t,O3+.2,.35)*Math.PI);
 let b=G(guy(C.pl,0,t>NO&&t<O3?'flat':'happy',C.tm),262,GY-120,1.12,Math.sin(t*3)*1.2)+M('desk',()=>{S(9);return cr(138,GY-240,250,250,C.tm,6)+cr(122,GY-262,282,44,C.td,5)+T(263,GY-160,54,'GATE',C.wh)});
 b+=G(bubble(500,290)+(f2?T(0,62,176,f3?'$300':'$200',C.gd):T(0,-14,84,'Who will',C.wh)+T(0,78,84,'wait?',C.gd)),672,680,bk*q*h,0,bk*h);
 return b+G(clock((t-F4)*360),800,975,on(t,W('ask',.62),O2+.1))+tag('later flight',600,975,on(t,W('ask',.7),O2+.1),250,48,C.wh,C.tm)}
const gateOver=t=>[0,1,2,3,4,5].map(i=>{const v=VOL.includes(i),yes=v&&t>YES+i*.05,no=t>NO&&t<O3+.1,k=on(t,F4+.25+i*.06,F5-.25),x=155+i*154;if(k<=0)return'';
 return G(guy(CW[i],i,yes?'happy':no?'sad':t>O3+.2?'flat':'happy'),x+(no?Math.sin(t*26+i)*7:0),GY+92-(yes?Math.abs(Math.sin(t*11+i))*34:0),.66*k,no?Math.sin(t*26+i)*4:0)+tag('no',x,1250,v&&t>O3?0:on(t,NO+.05+i*.04,O3-.05),90,50,C.wh,C.tm)+(v?tag('yes!',x,1050,on(t,YES+.05+i*.05,F5-.25),130,58,C.mt,C.pl):'')}).join('');
const CX=i=>176+i*72,AH=W('math',.78);
function math(t){// 6 coins out, 10 coins in, 4 left
 let b='';const p6=W('math',.03),tk=W('math',.36);
 [0,1].forEach(j=>b+=G(guy(CW[VOL[j]],VOL[j],'happy'),CX(1+j*3),GY,.74,Math.sin(t*3+j)*1.5));b+=G(guy(C.pl,0,t>AH?'happy':'flat',C.tm),838,GY,.74,t>AH?Math.sin(t*9)*3:0);
 for(let i=0;i<6;i++){const q=P(t,p6+i*.09,.35);if(q>0)b+=stackCoin(i,lp(838,CX(i),q),lp(1000,930,q)-Math.sin(q*3.14)*120,33)}
 b+=tag('costs $600',782,922,on(t,W('math',.17)),270,54,C.tm,C.wh);
 for(let j=0;j<5;j++){const a=back(P(t,F5+.2+j*.06,.3)),h=Math.sin(P(t,tk+j*.1,.3)*Math.PI);b+=G(ticket('$200','',C.tm,C.wh),CX(j*2)+36,662-h*26,a*.33,j%2?2:-2)}
 for(let i=0;i<10;i++){const q=P(t,W('math',.46)+i*.05,.25);if(q<=0)continue;const d=i<6?io(P(t,AH+i*.03,.35)):0,hp=i>5?Math.abs(Math.sin(P(t,AH+.4,1.1)*9.42))*20:0;b+=stackCoin(i+3,CX(i),lp(lp(662,752,q),862,d)-hp,33)}
 return b+tag('$1,000 more',540,556,on(t,W('math',.56)),420,72,C.mt,C.pl)+tag('$400 left',756,826,on(t,AH+.4),290,66,C.pl,C.gd)}
const GR=W('force',.5),LIFT=W('force',.72),PUT=s('law')-.1,VX=W('law',.64),HIT=W('law',.09);
function forced(t){// nobody steps up, so a hand picks one. By law that one is owed up to 8 coins. A volunteer took 3
 let b='';const put=io(P(t,PUT,.55)),up=io(P(t,LIFT,.4)),px=lp(540,250,put),py=GY-150*up*(1-put),off=PUT+.1;
 [0,1,3,4].forEach(i=>{const k=on(t,F6+.1+i*.05,off);b+=G(guy([C.p2,C.gd,0,C.mt,C.b3][i],i,t>GR+.2?'o':'flat'),210+i*165,GY,.95*k)+tag('no',210+i*165,850,on(t,W('force',.06)+i*.08,off-.1),110,58,C.wh,C.tm)});
 b+=G(guy(C.tm,1,t>GR+.25&&t<s('law')+.4?'o':'flat'),px,py,.98*back(P(t,F6+.1,.35)),up*(1-put)*Math.sin(t*12)*5)+tag('no',540,850,on(t,W('force',.06)+.16,GR+.1),110,58,C.wh,C.tm);
 const down=out(P(t,GR,.3)),away=io(P(t,PUT+.55,.4));if(down>0&&away<1)b+=G(grip(),px,lp(300,py-330,down)-900*away,.62);
 const gk=on(t,PUT+.3,VX-.35);b+=gavel(t,s('law')+.15,HIT,662,GY,.92*gk);b+=stamp('THE LAW',on(t,HIT,VX-.35,.22),752,596,-4,366,76);
 b+=tag('forced',250,835,on(t,s('law')+.55),220,56,C.wh,C.tm);
 for(let i=0;i<8;i++){const q=P(t,W('law',.27)+i*.09,.25);if(q>0)b+=stackCoin(i,440,lp(560,1222-i*57,q*q),34)}
 b+=tag('up to $800',372,738,on(t,W('law',.4)),370,72,C.pl,C.gd)+G(ticket('$200'),300,600,.62*on(t,W('law',.47)),-4);
 b+=G(guy(CW[2],2,'happy'),850,GY,.98*back(P(t,VX,.35)),Math.sin(t*3)*1.5)+tag('volunteer',800,835,on(t,VX+.15),280,54,C.mt,C.pl);
 for(let i=0;i<3;i++){const q=P(t,VX+.35+i*.12,.25);if(q>0)b+=stackCoin(i,675,lp(700,1222-i*57,q*q),34)}
 return clip(b)+tag('$300',675,1020,on(t,VX+.75),190,68,C.pl,C.gd)}
const Z0=W('lost',.58),Z1=Z0+2.1;
const waiting=t=>G(calendar('year','2025'),330,690,1.02*back(P(t,F8+.15,.35)),-3)+G(clock((t-F8)*300),730,700,1.55*back(P(t,F8+.3,.35)))+[0,1,2,3].map(i=>G(guy([C.b3,C.p2,C.mt,C.gd][i],i,'sad'),230+i*208,GY,.92*back(P(t,F8+.2+i*.08,.35)),Math.sin(t*1.8+i)*2)+G(suitcase([C.tm,C.gd,C.p2,C.tm][i]),310+i*200,GY,back(P(t,F8+.3+i*.08,.3)))).join('');
// 200 across and 180 down is 36,000 people. One of them is tomato
const RC=108,RR=78,mob=()=>M('mob',()=>{const B=['','',''],H=['','',''];for(let r=0;r<180;r++)for(let c=0;c<200;c++){if(c==RC&&r==RR)continue;const i=r*200+c;B[Math.floor(rnd(i)*3)]+=`M${c*80+40} ${r*100+50}v36`;H[Math.floor(rnd(i+7)*3)]+=`M${c*80+40} ${r*100+30}h0`}return B.map((d,i)=>`<path d="${d}" stroke="${[C.pl,C.p2,C.b3][i]}" stroke-width="54"/>`).join('')+H.map((d,i)=>`<path d="${d}" stroke="${SK[i]}" stroke-width="42" stroke-linecap="round"/>`).join('')});
function oneIn(t){const q=io(P(t,Z0+.35,Z1-Z0-.35)),k=Math.exp(lp(Math.log(4),Math.log(.06),q)),u=(1/k-.25)/(1/.06-.25),px=RC*80+40,py=RR*100+50,wx=lp(px,8000,u),wy=lp(py,9000,u),ox=540-wx*k,oy=706-wy*k,rx=ox+px*k,ry=oy+py*k,z=Math.max(k,.17);
 const eyes=k>.7?[-2,-1,0,1,2].flatMap(a=>[-2,-1,0,1,2].map(b=>a||b?G(`<circle cx="-7" cy="-20" r="3" fill="${C.pl}"/><circle cx="7" cy="-20" r="3" fill="${C.pl}"/>`+mouth('happy',-13,.45),rx+a*80*k,ry+b*100*k,k):'')).join(''):'';
 return M('sheet36',()=>{S(66);return cr(34,146,1012,1120,C.wh,6)})+`<clipPath id="mb"><rect x="50" y="160" width="980" height="1092"/></clipPath><g clip-path="url(#mb)">${G(mob(),ox,oy,k)}${eyes}${q>.6?G(`<circle r="66" fill="${C.wh}" stroke="${C.tm}" stroke-width="9"/>`,rx,ry,back(P(q,.6,.4))):''}${G((S(64),cr(-27,4,54,42,C.tm,3,''))+`<circle cy="-20" r="21" fill="${SK[2]}"/><circle cx="-7" cy="-20" r="3" fill="${C.pl}"/><circle cx="7" cy="-20" r="3" fill="${C.pl}"/>`+mouth('sad',-13,.45),rx,ry+(q>.6?2:0),q>.6?Math.max(z,.17+.95*back(P(q,.6,.4))):z)}</g>`+tag('1',rx,ry-124,on(t,Z1-.3),90,84,C.tm,C.wh)+tag('in about 36,000',540,1120,on(t,Z1-.1),560,84,C.pl,C.gd)}
const SW=W('rare',.22);
const rare=t=>clip(G(jet(C.tm,8),lp(540,1700,P(t,SW,.55)**2),850,1.02,-1)+G(jet(C.mt,4),lp(-400,540,out(P(t,SW+.3,.6))),900,1))+tag('smaller plane',540,610,on(t,SW+.85),430,66,C.wh,C.tm);
const rareOver=t=>[0,1,2,3,4,5].map(i=>{const k=on(t,F9+.2+i*.04,F10-.25);return k>0?G(person([C.p2,C.gd,C.mt,C.tm,C.b2,C.wh][i],i,t>SW+.6?'sad':'happy'),180+i*144,1350+(i%2)*14,1.75*k,Math.sin(t*3+i)*2):''}).join('');
const mark=(k,b)=>G(b,0,0,k),row=(id,y,k,l,ink=C.wh)=>k<=0?'':G(M('row'+id,()=>{S(120+id);return cr(-250,-98,500,196,C.pl,6)})+T(l.length>13?82:66,18,l.length>13?43:50,l,ink),672,y,k);
function delta(t){const a=W('now',.06),b1=W('now',.23),c=W('now',.355);
 let b=G(guy(C.p2,0,'happy',C.tm),262,GY,1.25,Math.sin(t*3)*1.2)+G(office('Delta',C.p2,1,1),-900,0,.01)+tag('Delta',262,730,on(t,F10+.2),260,84,C.tm,C.wh)+tag('2025',262,615,on(t,F10+.3),160,52,C.wh,C.pl);
 b+=row(1,610,on(t,a),'extra tickets')+(t>a+.2?[0,1,2].map(i=>G(ticket('+1','',C.tm,C.wh),500,570+i*38,.24*back(P(t,a+.2+i*.1,.2)),i%2?5:-5)).join(''):'');
 b+=row(2,840,on(t,b1),'paid volunteers')+G(person(C.mt,2),486,890,back(P(t,b1+.15,.25))*1.05)+[0,1,2].map(i=>stackCoin(i,548,884-i*28,back(P(t,b1+.3+i*.1,.2))*17)).join('');
 return b+row(3,1070,on(t,c),'forced: 0',C.gd)+G(clip2(G(grip(),0,0,.2)),492,1052,on(t,c+.1))+G(person(C.tm,1,'happy'),492,1152,.8*on(t,c+.1))+G(cross(46,18),492,1076,on(t,c+.35))}
const clip2=b=>`<clipPath id="hn"><rect x="-60" y="-68" width="120" height="90"/></clipPath><g clip-path="url(#hn)">${b}</g>`;
function american(t){const x=W('now',.87),l=t<x?1:0;
 return G(guy(C.b3,2,'happy',C.pl),270,GY,1.25,Math.sin(t*3)*1.2)+tag('American',290,735,on(t,F10b+.1),310,68,C.wh,C.pl)+tag('late 2026',290,640,on(t,F10b+.2),230,50,C.tm,C.wh)+G(bubble(460,560,-1,C.mt),700,800,back(P(t,W('now',.73),.35)))+(t>W('now',.755)?`<clipPath id="ab"><rect x="478" y="528" width="444" height="545"/></clipPath><g clip-path="url(#ab)">${G(guy(C.tm,1,l?'o':'happy'),700,1082-l*36,.8,l*Math.sin(t*12)*4)+G(grip(),700,807-l*36-560*io(P(t,x+.35,.5)),.56)}</g>`:'')+(t>x?G(cross(120,44),700,790,on(t,x,x+.5,.2)):'')}
const picket=i=>M('pk',()=>{S(48);return cr(-9,-20,18,330,'#c98d5e',3,'s2')+cr(-122,-190,244,190,C.wh,5)+G(ticket('+1','',C.tm,C.wh),0,-95,.46,-5)+`<path d="M-78 -160L78 -30M78 -160L-78 -30" stroke="${C.pl}" stroke-width="20" stroke-linecap="round"/>`});
const protest=t=>[0,1,2].map(i=>{const x=240+i*250,b=Math.abs(Math.sin(t*6+i*1.1))*22;return G(picket(),x+62,GY-425-b,1.06,(i-1)*4+Math.sin(t*6+i)*4)+G(guy([C.p2,C.b3,C.mt][i],i,'flat'),x-14,GY-b*.6,1.12)}).join('');
function expert(t){const d=W('ban',.78);
 return G(guy(C.p2,1,'flat','',1)+`<circle cx="-19" cy="-310" r="19" fill="none" stroke="${C.wh}" stroke-width="6"/><circle cx="19" cy="-310" r="19" fill="none" stroke="${C.wh}" stroke-width="6"/>`,235,GY,1.12)+tag('some experts',262,790,on(t,F11b+.15),280,44,C.wh,C.pl)+M('rack',()=>{S(71);return cr(425,505,500,720,C.pl,7)})+[0,1,2,3,4,5,6,7].map(i=>{const c=i%2,r=i>>1,k=back(P(t,F11b+.3+i*.05,.25)),n=[1,2,4,7].indexOf(i),q=n<0?0:Math.max(0,t-d-n*.13);return q>.9?'':G(ticket('cheap'),560+c*230,600+r*176-160*q+1900*q*q,k*.5,(i%3-1)*3+q*(n%2?90:-90))}).join('')}
const R1=W('so',.56),R2=W('so',.76);
const again=t=>clip(seats(t,i=>{const j=EM.indexOf(i),f=R1+(i%10)*.03+Math.floor(i/10)*.03;if(j<0)return t<f+.18?['tick',flip(t,f)]:[SH[i%4],flip(t,f)];return t<R1+j*.06?['tick']:t<R2+j*.08+.3?['',1,C.tm]:[C.tm,1]},F12-.6)+tag('100 seats',540,615,on(t,F12+.3,R1),330,74,C.wh,C.tm)+tag('5 don’t come',540,615,on(t,R1+.2,R2+.35),400,66,C.wh,C.tm)+tag('all 100 full',540,615,on(t,R2+.6),400,70,C.mt,C.pl));
const againOver=t=>[0,1,2,3,4].map(j=>{const a=W('so',.2)+j*.08,k=on(t,a,1e9),h=P(t,R2+j*.08,.3),[x,y]=XY(EM[j]);return k>0&&h<1&&t<F13?G(ticket('extra','',C.tm,C.wh),lp(172+j*184,x,h),lp(1322,y,h)-Math.sin(h*3.14)*120,lp(.42,.1,h)*k,(j%2?3:-3)):''}).join('');
function ends(t){// the comparison: 6 coins to people who wait, 10 coins lost to empty seats
 const c0=W('cheaper',.12),c1=W('cheaper',.58),col=(x,n,a)=>M('col'+n,()=>{S(72+n);return cr(-52,-n*60-18,104,n*60+24,C.pl,5)}).replace(/^/,`<g transform="translate(${x} ${GY})">`)+'</g>'+[...Array(n).keys()].map(i=>{const q=P(t,a+i*.07,.22);return q>0?stackCoin(i,x,lp(520,1222-i*60,q*q),33):''}).join('');
 return[0,1].map(j=>G(guy(CW[VOL[j]],VOL[j],'happy'),196+j*130,GY,.86*on(t,F13+.15+j*.1),Math.sin(t*4+j)*2)).join('')+col(460,6,c0)+tag('paid to wait',290,840,on(t,c0+.25),300,54,C.mt,C.pl)+col(610,10,c1)+[0,1,2,3,4].map(j=>G(bigSeat(C.tm),[748,884,748,884,816][j],[GY,GY,GY-196,GY-196,GY-392][j],.37*on(t,W('cheaper',.5)+j*.07))).join('')+tag('empty seats',762,585,on(t,c1+.3),300,54,C.tm,C.wh)}
film({sign:'AIRLINE',signW:620,cut:[C.wh,C.tm,C.gd],front,room:()=>roomBox(C.pl,C.mt),hook,hookY:1262,
 body:t=>{const x=(a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.22,()=>f(t)):'';
  return x(F0,F1,plane1)+x(F1,F2,sell)+x(F2,F3,twice)+x(F3,F4,many)+x(F4,F5,gate)+x(F5,F6,math)+x(F6,F8,forced)+x(F8,F9-.0,waiting)+x(F9,F10,rare)+x(F10,F10b,delta)+x(F10b,F11,american)+x(F11,F11b,protest)+x(F11b,F12,expert)+x(F12,F13,again)+x(F13,1e4,ends)},
 over:t=>(t>F8&&t<Z0+.2?tag('almost 25,000 forced to wait',540,1330,on(t,W('lost',.24),Z0-.1),700,58,C.tm,C.wh):'')+(t>s('empty')&&t<F1+.2?wanters(t):'')+(t>F3&&t<F4+.2?manyOver(t):'')+(t>F4&&t<F5+.2?gateOver(t):'')+(t>F9&&t<F10+.2?rareOver(t):'')+(t>F12&&t<F13+.1?againOver(t):''),
 lift:(t,top)=>top+(t>Z0-.05&&t<F9+.1?set(t,Z0,F9-.22,()=>oneIn(t)):''),
 foot:[[0],[s('plane')-.1,'A made-up example.'],[s('twice')-.1,'On Delta and American, if you don’t cancel first,','your ticket usually loses its value.'],[s('many')-.1,'A made-up example.'],[s('ask')-.1,'A U.S. rule since 1978.'],[s('offer')-.1,'A made-up example. Often paid in vouchers, not cash.'],[s('math')-.1,'A made-up example. 5 extra tickets at $200, minus 2 payments of $300.','Leaves out the cost of seats on a later flight.'],[s('force')-.1],[s('law')-.1,'U.S. flights: 2 to 4 times the one-way price, up to $2,150. Nothing if','you’re under an hour late, or if a smaller plane is the reason.'],[s('lost')-.1,'U.S. airlines. Our math, out of 891 million times','someone boarded a plane.'],[s('rare')-.1,'Other reasons include a switch to a smaller plane.'],[s('now')-.1,'Delta: 2025, with its partner airlines. American: its own promise.','Its published rules still allow it.'],[s('ban')-.1,'From a U.S. government report, December 2019.'],[s('so')-.1]]});

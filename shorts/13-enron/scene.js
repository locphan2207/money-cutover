// Red paper is debt, everywhere. A mint SALE sticker over a red LOAN is the trick. It goes on in "trick" and comes off in "loan".
const BR='#c98d5e',EC=C.p2;
const x=(t,a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.25,f):'';
const F=id=>e(L[L.findIndex(l=>l.id==id)-1].id)+.28;
const ENR=(X,k,h=380,ky=k,r=0)=>G(office('Enron',EC,330,h),X,GY,k,r,ky);
const line=(d,c=C.pl,w=8)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const play=(k=1,c=C.wh)=>`<path d="M${-18*k} ${-24*k}L${26*k} 0L${-18*k} ${24*k}Z" fill="${c}"/>`;
const bolt=()=>M('bolt',()=>{S(20);return poly([[14,-62],[-34,10],[-4,8],[-16,62],[36,-14],[6,-12]],C.gd,'s2')});
const flame=()=>M('flame',()=>{S(21);return poly([[0,-66],[16,-30],[34,-34],[40,14],[22,46],[-22,46],[-40,14],[-32,-20],[-14,-8]],C.tm,'s2')+poly([[0,-14],[18,20],[8,42],[-10,42],[-18,18]],C.gd,'')});
// what Enron's money was spent on. Each stands on 0,0 and is about 270 wide
const plant=()=>M('plant',()=>{S(30);const tw=X=>poly([[X-58,0],[X-36,-150],[X-46,-250],[X+46,-250],[X+36,-150],[X+58,0]],C.b2);return tw(-74)+tw(36)+cr(-130,-118,262,120,C.tm,5)+G(bolt(),92,-160,.9)+T(0,-44,41,'power plant',C.wh)});
const water=()=>M('water',()=>{S(31);return line('M-70 0L-46 -150M70 0L46 -150M-60 -60L52 -110M60 -60L-52 -110',C.pl,13)+poly([[-104,-136],[-112,-262],[0,-322],[112,-262],[104,-136]],C.mt)+poly([[0,-300],[22,-258],[14,-238],[-14,-238],[-22,-258]],C.wh,'')+cr(-118,-222,236,70,C.wh,4,'s2')+T(0,-172,46,'water',C.pl)});
const pipe=()=>M('pipe',()=>{S(32);let b=cr(-90,-90,26,92,C.pl,3,'')+cr(64,-90,26,92,C.pl,3,'')+cr(-130,-168,262,86,C.b3,4)+cr(34,-262,76,130,C.b3,4,'')+cr(24,-280,96,32,C.pl,3,'s2');for(const X of[-124,100])b+=cr(X,-178,24,106,C.pl,3,'s2');return b+T(-8,-111,44,'pipeline',C.wh)});
const bank=()=>M('bank',()=>{S(33);let b=cr(-150,-250,300,250,C.mt,5);for(let i=0;i<4;i++)b+=cr(-134+i*78,-214,34,200,C.wh,3,'s2');return b+cr(-40,-96,80,96,C.pl,3,'')+poly([[-182,-244],[0,-372],[182,-244]],C.mt)+cr(-172,-262,344,30,C.wh,4,'s2')+T(0,-276,58,'BANK',C.pl)});
const house=(lit)=>M('house'+lit,()=>{S(34);return cr(-150,-250,300,252,C.b2,5)+poly([[-190,-240],[0,-400],[190,-240]],C.tm)+cr(-122,-222,244,164,C.pl,4,'s2')+cr(-106,-206,212,132,lit?C.mt:'#4a2a5c',3,'')+(lit?G(play(1.5),0,-140):'')+cr(-40,-58,80,14,C.pl,2,'')});
const loan=()=>M('loan',()=>{S(35);return cr(-150,-105,300,210,C.tm,6)+T(0,34,98,'LOAN',C.wh)+cr(-104,62,208,12,C.td,2,'')});
const sale=()=>M('sale',()=>{S(36);return cr(-140,-78,280,156,C.mt,7)+T(0,36,100,'SALE',C.pl)});
// a loan with the sticker slapped on at "on", and peeling off again at "off"
const trickPaper=(t,on1,off=1e9)=>{const a=P(t,on1,.22),u=t-off;return loan()+(a<=0?'':u<=0?G(sale(),(1-a)*-60,(1-a)*-330+2,lp(1.7,1.04,a*a),lp(-26,-4,a)):u<1.1?G(sale(),-40*u+(rnd(4))*20,-120*u+1300*u*u,1.04,-4-u*70):'')};
const debtPile=(n,h,at,w=190)=>[...Array(n)].map((_,i)=>{const q=at(i);return q<=0?'':G(M('slab'+i%6+w+h,()=>{S(230+i%6);return cr(-w/2+jt(6),-h,w,h+2,i%2?C.td:C.tm,3,i%2?'':'s2')}),0,-i*h-(1-Math.min(1,q))*260,Math.min(1,q*3))}).join('');
// another company: a small building with eyes, on legs
const comp=(c,i,m,dir)=>M('comp'+c+m+dir,()=>{S(240+i);const y=-150;return cr(-46,-34,26,36,C.pl,2,'')+cr(20,-34,26,36,C.pl,2,'')+cr(-82,-226,164,196,c,5)+cr(-94,-252,188,38,C.wh,4,'s2')+[-34,34].map(X=>`<circle cx="${X}" cy="${y}" r="25" fill="${C.wh}"/><circle cx="${X+dir*10}" cy="${y+2}" r="11" fill="${C.pl}"/>`).join('')+G(mouth(m,0,.9),0,-96)});
const dollar=()=>M('fifty',()=>{S(37);return cr(-98,-54,196,108,C.mt,4,'s2')+cr(-84,-41,168,82,'#7cc7b1',3,'')+T(0,24,66,'$50',C.pl)});
const bike=()=>M('bike',()=>{S(38);const w=X=>`<circle cx="${X}" cy="-72" r="64" fill="none" stroke="${C.pl}" stroke-width="15" filter="url(#s2)"/>`+blob(X,-72,13,C.pl,'');return w(-112)+w(112)+`<g filter="url(#s2)">${line('M-112 -72L-52 -180H70L-6 -72H-112M-62 -200L-6 -72M112 -72L62 -214',C.p2,17)}</g>`+cr(-98,-222,72,22,C.pl,4,'s2')+line('M62 -214L36 -228M62 -214L98 -226',C.pl,13)});
const bubble=(l,w,h,z,X,Y,k,px,c=C.pl,ink=C.wh)=>k<=0?'':G(M('bub'+l,()=>{S(39);return poly([[px-34,h/2-10],[px+30,h/2-10],[px-22,h/2+58]],c,'')+cr(-w/2,-h/2,w,h,c,6)+T(0,z*.36,z,l,ink)}),X,Y,k);
const card=(w,h,c=C.pl)=>M('cd'+w+h+c,()=>{S(70);return cr(-w/2,-h/2,w,h,c,7)});
const burst=(t,a,n,X,Y,sp=300,r=26)=>{let b='';for(let i=0;i<n;i++){const u=t-a-i*.045;if(u<=0||u>1.6)continue;const y=Y-430*u+1250*u*u;if(y<GY-r)b+=G(coin(i,r),X+(rnd(i+X)-.5)*sp*2*u,y,Math.min(1,u*8),u*300)}return b};
const smoke=(t,X,y)=>[0,1,2].map(i=>{const q=(t*.5+i/3)%1;return G(M('smk',()=>{S(33);return blob(0,0,34,C.b2,'')}),X+q*30,y-q*90,(.4+q*.8)*Math.min(1,(1-q)*4))}).join('');

const front=d=>{S(40);let b=poly(flat(d,zig()),C.p2);S(41);for(let r=0;r<3;r++)for(let c=0;c<2;c++){const X=(d<0?108:610)+c*184,y=510+r*176;b+=cr(X,y,148,134,C.pl,5,'s2')+((r+c)%2?cr(X+14,y+14,120,106,C.mt,4,'')+G(bolt(),X+74,y+68,.72):cr(X+14,y+14,120,106,C.b2,4,'')+G(flame(),X+74,y+76,.82))}
 return b+(d<0?cr(388,1040,146,220,C.pl,4,'s2')+cr(500,1130,14,60,C.gd,2,''):cr(547,1040,146,220,C.pl,4,'s2')+cr(566,1130,14,60,C.gd,2,''))};
// the hook: a fat money bag that turns round and is empty, torn and full of debt
const bagShape=()=>poly([[-170,-560],[-250,-470],[-335,-300],[-350,-120],[-290,-10],[-120,4],[130,2],[300,-14],[352,-130],[330,-310],[246,-476],[170,-560]],BR);
const neck=()=>poly([[-170,-556],[-232,-650],[-120,-628],[0,-652],[120,-626],[230,-652],[170,-556]],BR);
const bag=(b)=>M('bag'+b,()=>{S(23);let g=b?'':[...Array(16)].map((_,i)=>G(coin(i,50),-170+(i%6)*68+(i>5?30:0)+(i>10?30:0),-640-Math.floor(i/6)*46)).join('');
 g+=neck()+bagShape()+cr(-196,-584,392,46,C.tm,5,'s2');
 if(!b)return g+cr(-262,-392,524,200,C.wh,6,'s2')+T(0,-246,150,'Enron',C.pl)+[...Array(3)].map((_,i)=>G(coin(i,38),-96+i*96,-110)).join('');
 return g+poly([[-190,-400],[-90,-450],[10,-420],[120,-456],[210,-380],[180,-250],[226,-130],[90,-70],[-40,-100],[-160,-60],[-222,-190],[-176,-290]],C.pl,'')
  +G(loan().replace('LOAN','DEBT'),-70,-300,.92,-14)+G(loan().replace('LOAN','DEBT'),66,-172,.92,9)});

const FN=F('need'),FT=F('trick'),FR=F('friend'),FM=F('movie'),FC=F('count'),FG=F('guilty'),FA=F('again'),FL=F('late'),FB=F('broke'),FI=F('court'),F4=F('four'),F2=F('twice'),FO=F('bosses'),FS=F('so');
const TK=W('trick',.62),SL=W('count',.68),PL=W('loan',.84),FLOP=W('guilty',.12),FALL=W('four',.7),COV=W('so',.76);

function who(t){// buys and sells energy, then pays for big projects
 const m=W('who',.52),bs=P(t,m-.1,.3),lose=s('plants')+.25;let b='';
 for(let i=0;i<5;i++){const q=P(t,s('who')+.45+i*.5,1.1),tok=i%2?bolt():flame();if(q>0&&q<1&&t<m+.3){b+=G(tok,lp(185,400,q),930+Math.sin(q*3.1)*-30,1.7*Math.min(1,q*5));}
  const r=P(t,s('who')+1.2+i*.5,1.1);if(r>0&&r<1&&t<m+.3)b+=G(tok,lp(680,895,r),930+Math.sin(r*3.1)*-30,1.7*Math.min(1,(1-r)*5))}
 const kk=lp(1.05,1.2,io(bs));b+=ENR(540,kk,480)+tag('buys',222,1080,on(t,W('who',.15),m-.1),150,64,C.mt,C.pl)+tag('sells',858,1080,on(t,W('who',.24),m-.1),150,64,C.mt,C.pl);
 const PX=[262,818,540],A=[.76,.66,.86].map(f=>W('who',f)-.15);
 if(t>m)for(let i=0;i<3;i++)b+=fly(t,W('who',.56)+i*.1,9,.17,.6,[540,900],[PX[i],1030],70,30);
 [plant,water,pipe].forEach((f,i)=>{const k=on(t,A[i]),bad=i<2?back(P(t,lose+i*.2,.35)):0;if(i==0&&k>.9&&bad<.5)b+=smoke(t,190,985)+smoke(t+.4,300,985);b+=G(f(),PX[i],GY+(i==2?0:0),k*1.06,(i?1:-1)*3*bad,k*1.06*(1-.16*bad))});
 for(let i=0;i<2;i++)b+=burst(t,lose+i*.2,20,PX[i],960)+tag('lost money',PX[i]+(i?-14:14),790,on(t,lose+.1+i*.2),250,50,C.tm,C.wh);
 return b}
// companies that trade with Enron. They see the pile, leave, and come back once it is called something else
const CX=[660,815,970],CP=[C.mt,C.b2,BR];
function companies(t){const a=W('need',.3),lv=W('need',.68),bk=TK+.15,sad=t>W('need',.52);if(t<a||t>FR)return'';
 return CX.map((X,i)=>{const o=io(P(t,lv+(2-i)*.18,1.7)),r=out(P(t,bk+i*.07,.55)),far=o*(1-r),dx=far*lp(700,560,i/2),mv=(o>0&&o<1)||(r>0&&r<1),hop=mv?Math.abs(Math.sin(t*13+i))*30:0;if(far>=1)return'';
  return G(comp(CP[i],i,t>bk?'happy':sad?(o>0?'sad':'o'):'happy',o>0&&t<bk?1:-1),X+dx,1296+(i%2)*22-hop,.86*on(t,a+i*.1,FR-.3),mv?Math.sin(t*13+i)*6:0)}).join('')+tag('other companies',815,985,on(t,a+.35,lv+.05),370,48,C.wh,C.pl)}
function need(t){// loans bring in money, and leave a pile of debt
 const z=W('need',.06),g=W('need',.38),k=on(t,FN+.1,W('need',.27));
 let b=ENR(270,.85,480)+G(bank(),790,GY,k*1.05)+fly(t,z,8,.13,.6,[790,960],[330,900],210,30);
 b+=G(debtPile(12,44,i=>P(t,i<4?z+.35+i*.22:g+(i-4)*.13,  .25),150),492,GY,1)+tag('debt',492,lp(1010,GY-12*44-60,io(P(t,g,1.1))),on(t,z+.9),160,72,C.wh,C.tm);
 return b}
function trick(t){return ENR(262,.9,480)+G(trickPaper(t,TK),650,690+(t>TK+.2?Math.sin(Math.PI*P(t,TK+.2,.2))*14:0),1.62*back(P(t,FT+.12,.35)),Math.sin(t*3)*1.5)}
function friend(t){// the friend lends you $50, and you say it's for the bike
 const g=W('friend',.2),say=W('friend',.52),sold=W('friend',.8),rich=W('look',.12),owe=W('look',.56),bad=t>owe+.1;
 const q=io(P(t,g,.7)),k=on(t,FR+.3);
 let b=G(guy(C.p2,0,bad?'sad':'happy'),255,GY,1.2)+G(guy(C.tm,1,bad?'flat':'happy'),835,GY,1.2)+G(bike(),548,GY,1.12);
 b+=tag('you',255,1130,on(t,FR+.35),130,60,C.wh,C.pl)+tag('friend',835,1130,on(t,FR+.45),190,60,C.wh,C.pl);
 b+=G(dollar(),lp(765,300,q),1035-Math.sin(q*Math.PI)*70+(q>=1?-10:0),k*lp(1,.8,q),Math.sin(t*4)*3);
 b+=bubble('He bought my bike!',620,120,62,445,640,on(t,say,e('friend')+.05),-170);
 const fl=owe+.05,red=t>fl+.18;b+=G(M('tg'+red,()=>{S(46);return cr(-112,-54,224,108,red?C.tm:C.mt,5,'s2')+T(0,24,68,red?'LOAN':'SOLD',red?C.wh:C.pl)}),548,930,on(t,sold)*flip(t,fl),-5,on(t,sold));
 b+=tag('+$50',285,640,on(t,rich),270,100,C.mt,C.pl)+tag('owe $50',700,640,on(t,owe),400,100,C.tm,C.wh);return b}
const listeners=t=>[0,1,2,3,4,5,6].map(i=>{const k=on(t,W('friend',.48)+i*.05,FM-.35),m=t>W('look',.56)+.3?'o':'happy';return k<=0?'':G(person(CC[(i*2+1)%5],i,m),180+i*120,1346+(i%2)*18-Math.abs(Math.sin(t*6+i))*8,1.12*k)}).join('');
function movie(t){// a plan: movies go down a wire from Enron to a home
 const lit=t>W('movie',.28)+1.35,y0=640;let b='';const p=q=>[lp(292,800,q),lp(850,870,q)-Math.sin(q*Math.PI)*250];
 let d='M292 850';for(let i=1;i<=16;i++)d+='L'+p(i/16).map(v=>v.toFixed(0)).join(' ');b+=line(d,C.pl,10);
 b+=ENR(292,.92)+G(house(lit?1:0),790,GY,.98);
 for(let i=0;i<3;i++){const q=P(t,W('movie',.28)+i*.82,1.4);if(q>0&&q<1){const[X,Y]=p(q);b+=G(M('tape',()=>{S(48);return cr(-150,-88,300,176,C.b3,5)+cr(-134,-72,268,86,C.pl,4,'')+G(play(1.05,C.wh),0,-29)+T(0,64,48,'Blockbuster',C.wh)}),X,Y-6,Math.min(1,q*6,(1-q)*6)*.98,Math.sin(t*5+i)*3)}}
 return b+G(sheet('plan','PLAN',['','',''],0,0,1,-3),546,1108,.56*on(t,FM+.25))}
// money it hopes to make: only dashed outlines of coins
const ghost=()=>M('ghost',()=>`<circle r="26" fill="none" stroke="${C.g2}" stroke-width="6" stroke-dasharray="10 9"/>`+T(0,13,36,'$',C.g2));
function bankDeal(t){// a share of hoped-for money for real money, counted as earnings, with a secret promise underneath
 const h=W('count',.1),sl=W('count',.17),q=io(P(t,W('count',.25),.7)),gone=SL-.3,k=on(t,h,gone),n=W('loan',.27),nq=io(P(t,W('loan',.4),.7)),pr=on(t,s('loan')+.05);let b=ENR(272,.92)+G(bank(),808,GY,.98);
 if(k>0){const g=(c0,n)=>[...Array(n*3)].map((_,i)=>G(ghost(),(i%n-(n-1)/2)*78,(Math.floor(i/n)-1)*70,1.12)).join('');
  b+=G(card(258,240,'#fbd3da')+g(0,3),372,628,k)+G(card(180,240,'#fbd3db')+g(3,2),lp(591,808,q),lp(628,690,q)-Math.sin(q*Math.PI)*40,k,q*4)+tag('hopes to make',372,790,k,300,48,C.wh,C.pl);
  if(t>sl&&q<.05)b+=line(`M502 510V${lp(510,752,P(t,sl,.3))}`,C.tm,8)}
 b+=fly(t,W('count',.46),12,.09,.6,[790,1090],[300,1090],110,32);
 const pk=on(t,SL-.1);b+=G(trickPaper(t,SL+.2,PL),540,610,1.02*pk,Math.sin(t*3)*1.2)+tag('earned $111 million',540,776,on(t,W('count',.78),PL-.05),500,58,C.mt,C.pl)+tag('owed',540,776,on(t,PL+.1),200,70,C.tm,C.wh);
 const nk=on(t,n);if(nk>0)b+=G(M('prom',()=>{S(49);return cr(-142,-84,284,168,C.b2,5,'s2')+T(0,-14,48,'you won’t',C.pl)+T(0,44,48,'lose money',C.pl)}),lp(272,808,nq),1100-Math.sin(nq*Math.PI)*20,nk,lp(-4,3,nq))+tag('secret',lp(272,808,nq)+50,1200-Math.sin(nq*Math.PI)*20,nk,150,46,C.pl,C.gd);
 return b+G(guy(C.pl,1,'flat'),540,GY,pr*1.02)+tag('prosecutors',540,1212,pr,240,46,C.wh,C.pl)}
function guilty(t){const m=W('guilty',.24),st=W('guilty',.56),fk=W('guilty',.82);let b='';
 b+=G(house(0),770,GY,1.05*on(t,FG+.1,m))+G(sheet('plan','PLAN',['','',''],0,0,1,0,cl((t-FLOP)/.8)),400,820,1.25*on(t,FG+.1,m+.5));
 if(t>m){b+=G(guy(C.mt,2,'sad'),268,GY,1.22*on(t,m+.1))+tag('Enron manager',310,765,on(t,m+.25),330,50,C.wh,C.pl);
  const bk=on(t,m+.2);b+=G(M('book',()=>{S(50);return cr(-262,-330,524,334,C.pl,5)+poly([[-244,-316],[-120,-330],[0,-306],[0,-20],[-120,-40],[-244,-22]],C.wh,'s2')+poly([[244,-316],[120,-330],[0,-306],[0,-20],[120,-40],[244,-22]],C.wh,'s2')+cr(-4,-306,8,288,C.b2,1,'')}),688,GY,bk);
  for(let i=0;i<6;i++){const X=688+(i<3?-122:122),y=GY-262+(i%3)*84,a=fk+i*.06,fake=t>a+.18&&i!=4;b+=G(M('ent'+fake,()=>{S(51);return cr(-84,-29,168,58,fake?C.tm:C.mt,3,'')+T(0,18,48,fake?'fake':'+$',fake?C.wh:C.pl)}),X,y,bk*(i==4?1:flip(t,a)),0,bk)}
  b+=stamp('PLEADED GUILTY',back(P(t,st,.22)),540,610,-3,760,88)}
 return b}
const A3=[540,704,866];
function again(t){// loan after loan, each one hidden behind a company Enron helped set up
 const cs=W('again',.3),hd=W('again',.6);let b='';
 A3.forEach((X,i)=>{const kc=on(t,cs+i*.12);if(kc>0)b+=line(`M330 ${GY-440}Q${lp(330,X,.55)} ${GY-600} ${X} ${GY-320*kc}`,C.pl,7)});
 for(let i=0;i<6;i++){const a=s('again')+.05+i*.2,k=back(P(t,a,.3));if(k<=0)continue;const X=A3[i%3],r=Math.floor(i/3),q=io(P(t,hd+i*.09,.55)),bo=out(P(t,a,.4));b+=G(trickPaper(t,a+.2),lp(lp(330,X,bo),X+(r?20:-18),q),lp(lp(760,560+r*140,bo),GY-256,q),lp(.5,.42,q)*k,lp((i%2?5:-5),r?14:-13,q))}
 b+=A3.map((X,i)=>G(office('company',[C.mt,C.b2,C.gd][i]==C.gd?C.b3:[C.mt,C.b2][i],126,262),X,GY,on(t,cs+i*.12))).join('')+ENR(272,.88,480);
 return b}
const onlookers=t=>[0,1,2,3,4,5,6].map(i=>{const q=out(P(t,W('again',.68)+i*.05,.7));return q<=0?'':G(person(CC[(i*2)%5],i),lp(-120,120+i*78,q),1350+(i%2)*20-Math.abs(Math.sin(t*(q<1?14:5)+i))*(q<1?16:7),1.15*(1-io(P(t,FL-.35,.3))))}).join('');
function late(t){// some of its numbers were wrong
 let b=G(calendar('2001','NOV'),262,652,.72*on(t,FL+.25),-3)+ENR(262,.8);
 b+=G(M('nums',()=>{S(53);return cr(-250,-700,500,702,C.pl,7)+T(0,-606,64,'Enron’s numbers'.slice(0,7),C.gd)+T(0,-546,54,'numbers',C.wh)}),675,GY,on(t,FL+.15));
 for(let i=0;i<5;i++){const bad=[1,2,4].includes(i),a=W('late',.66)+i*.1,w=bad&&t>a+.18;b+=G(M('nr'+w+i,()=>{S(54+i);return cr(-210,-40,420,80,w?C.tm:C.mt,4,'s2')+cr(-184,-11,130+i%3*20,20,w?C.wh:C.pl,2,'')+(w?T(110,20,52,'wrong',C.wh):line('M122 0l18 18l38 -38',C.pl,12))}),675,GY-466+i*98,on(t,FL+.25+i*.06),0,on(t,FL+.25+i*.06)*(bad?flip(t,a):1))}
 return b}
function broke(t){const f=W('broke',.33),g=W('broke',.62),q=P(t,f,1.0),z=q*q;let b='';
 if(t<g+.3){const k=1-io(P(t,g-.05,.3));b+=G(ENR(0,1.15,480).replace(`translate(0.0 ${GY}.0)`,'translate(0 0)'),540,GY,k,-7*Math.sin(Math.PI*Math.min(1,q*1.5))*(1-q)-3*z,k*lp(1,.5,z))+stamp('BANKRUPT',back(P(t,W('broke',.49),.22))*k,540,670,-4,640,110)}
 else b+='';
 if(t>g){let p='';for(let i=0;i<40;i++){const r=3-Math.floor(i/10),c=i%10,a=g+.05+rnd(i)*.25+(3-r)*.1,u=out(P(t,a,.55));if(u<=0)continue;const X=lp(540,164+c*83.5,u),Y=lp(GY-40,GY-4-r*132,u);p+=G(M('wk'+i%15,()=>person(CC[i%5],i,'sad')+cr(-25,-52,50,34,BR,3,'s2')),X,Y-Math.abs(Math.sin(t*5+i))*5,1.02*Math.min(1,u*3))}
  b+=p+tag('about 4,000 workers',540,575,on(t,W('broke',.7)),640,72,C.tm,C.wh)+tag('each one here is 100',540,662,on(t,W('broke',.8)),430,42,C.wh,C.pl)}
 return b}
const leavers=t=>[0,1,2,3,4,5,6,7].map(i=>{const a=FB-.15,go=P(t,s('broke')+.5+(i%4)*.12,2.3),d=i<4?-1:1,X=180+i*103+d*go*go*760,mv=go>0;if(go>=1)return'';return G(person(CC[(i*2)%5],i,mv?'sad':'o'),X,1344+(i%2)*20-Math.abs(Math.sin(t*(mv?14:5)+i))*(mv?16:6),1.2*back(P(t,a+i*.02,.25)),mv?Math.sin(t*14+i)*6:0)}).join('');
const lensG=()=>M('lens',()=>{S(57);return `<g filter="url(#s2)">${line('M44 44L104 104',C.pl,26)}<circle r="58" fill="${C.mt}" opacity=".45"/><circle r="58" fill="none" stroke="${C.pl}" stroke-width="17"/></g>`});
function court(t){// six kinds of tricks come out of Enron's numbers
 const cx1=672,tm1=[.38,.62,.67,.72,.77,.82].map(f=>W('court',f));let b=G(M('brd',()=>{S(55);let g=cr(-262,-740,524,742,C.pl,7)+T(0,-650,66,'Enron’s',C.gd)+T(0,-588,54,'numbers',C.wh);for(let i=0;i<7;i++)g+=cr(-215,-548+i*76,430,62,'#4a2a5c',3,'');return g}),cx1,GY,1);
 const row=i=>GY-517+i*76;
 b+=G(M('real',()=>{S(56);return cr(-212,-29,424,58,C.mt,3,'s2')+line('M-20 0l16 16l34 -34',C.pl,11)}),cx1,row(6),back(P(t,FI+.3,.3)));
 b+=G(guy(C.mt,1,'flat'),245,GY,1.2)+tag('investigator',255,1212,on(t,FI+.35),270,46,C.wh,C.pl);
 const lk=on(t,s('court')+.3),li=at3(t,tm1.map((a,i)=>[a-.25,i]))[1];let ly=GY-190;const lm=P(t,W('court',.2),.5);ly=lp(GY-190,row(0),io(lm));for(let i=1;i<6;i++)ly=lp(ly,row(i),io(P(t,tm1[i]-.2,.2)));
 let fall='';for(let i=0;i<6;i++){const a=tm1[i],red=t>a-.12,u=t-a-.12,k=back(P(t,FI+.3+i*.04,.3));if(u>1.2)continue;const X=u>0?cx1-250*u:cx1,Y=u>0?row(i)-420*u+1500*u*u:row(i);if(Y>GY-20)continue;const g=G(M('st'+red+(i>0),()=>{S(58);return cr(-212,-29,424,58,red?C.tm:C.mt,3,'s2')+(red?T(0,18,48,i?'trick':'fake sales',C.wh):line('M-20 0l16 16l34 -34',C.pl,11))}),X,Y,k,u>0?-u*140:0,k*flip(t,a-.3));if(u>0)fall+=g;else b+=g}
 return b+G(lensG(),lp(330,450,io(lm)),ly,1.05*lk,Math.sin(t*4)*4)+fall}
function four(t){// 100 coins, and 96 of them were tricks
 const keep=[44,45,54,55];
 return G(card(600,600),540,810,1,-1)+pile(t,F4+.15,100,10,54,24,(i)=>{const u=t-FALL-rnd(i+2)*.75;let X=540,Y=810,k=1;if(!keep.includes(i)&&u>0){X+=(rnd(i+7)-.5)*620*u;Y+=-260*u+1600*u*u;if(Y+(Math.floor(i/10)-4.5)*54>GY-14)k=0}return[X,Y,k]})
 +tag('$100 of profit',540,1172,on(t,W('four',.1),FALL+.05),480,84,C.wh,C.tm)+tag('$4 left',540,1172,on(t,W('four',.84)),330,104,C.tm,C.wh)}
function twice(t){// to scale: 26 pixels for every $1 billion
 const U=26,h=[10.2*U,22.1*U],a=[F2+.1,W('twice',.14)],d=[.35,.8];let b='';
 [300,765].forEach((X,i)=>{const H=h[i],hh=H*io(P(t,a[i],d[i]));b+=`<clipPath id="tw${i}"><rect x="${X-190}" y="${GY-hh}" width="380" height="${hh+4}"/></clipPath><g clip-path="url(#tw${i})">${M('twp'+i,()=>{let g='';for(let j=0;j*U<H;j++){S(600+j+i*40);g+=cr(X-150+jt(5),GY-Math.min(H,(j+1)*U),300,Math.min(U,H-j*U)+2,j%2?C.td:C.tm,2,'')}return g})}</g>`+tag(i?'$22.1 billion':'$10.2 billion',X,GY-hh-52,on(t,a[i]+d[i]*.6),300,54,C.wh,C.tm)+tag(i?'owed':'showed',X,GY-hh-138,on(t,a[i]+.1),220,76,C.pl,C.gd)});return b}
const boss=(k,m)=>M('boss'+k+m,()=>{S(63);return guy(C.pl,k,m)+poly([[-22,-262],[22,-262],[0,-214]],C.wh,'')+poly([[-8,-252],[8,-252],[12,-180],[0,-164],[-12,-180]],C.tm,'')});
const news=()=>M('news',()=>{S(64);return cr(-100,-70,200,140,C.wh,4,'s2')+T(0,-22,38,'BAD NEWS',C.pl)+cr(-84,0,76,54,C.pl,2,'')+cr(6,2,76,10,C.b2,1,'')+cr(6,22,76,10,C.b2,1,'')+cr(6,42,60,10,C.b2,1,'')});
function trial(t){// the bosses' story, then the jury's answer
 const f=W('bosses',.72),j=e('bosses')+.02,v=W('jury',.62),k=on(t,FO+.3,j),X=[400,680];let b='';
 if(k>0){const q=io(P(t,f,.4));let g=M('bub',()=>{S(65);return poly([[-150,140],[-60,140],[-125,196]],C.b2,'')+poly([[60,140],[150,140],[125,196]],C.b2,'')+cr(-392,-185,784,335,C.b2,7)});
  g+=G(office('Enron',EC,220,235),-200+130*q,140-95*q,.95,-84*q)+(q<.2?G(`<path d="M0 34C-60 -6 -44 -50 -14 -46C-4 -44 0 -34 0 -28C0 -34 4 -44 14 -46C44 -50 60 -6 0 34Z" fill="${C.tm}"/>`,10,-70,back(P(t,s('bosses')+.35,.3))*(1.15+.1*Math.sin(t*9))):'');
  g+=G(tag('healthy',0,0,1,190,50,C.mt,C.pl),190,-70,on(t,s('bosses')+.4,W('bosses',.36)));
  [0,1,2,3].forEach(i=>{const u=P(t,W('bosses',.34)+i*.24,.42);if(u>0)g+=G(news(),lp(430,[75,110,280,285][i],out(u)),lp(-60,[60,-85,65,-90][i],u),Math.min(1,u*3)*1.05,[-8,6,-4,9][i]+(1-u)*60)});b+=G(g,540,682,k)}
 const jk=on(t,j+.2);if(jk>0)b+=G([...Array(12)].map((_,i)=>G(person(CC[(i*3)%5],i,'flat'),-352+i*64,-60-Math.abs(Math.sin(t*4+i))*4,1.02)).join('')+M('bench',()=>{S(66);return cr(-405,-72,810,104,BR,6)+T(0,2,66,'jury',C.wh)}),540,745,jk);
 b+=X.map((X1,i)=>G(boss(i?2:0,t>v?'sad':t>j?'flat':'happy'),X1,GY,1.04)).join('')+tag('Enron’s top bosses',540,1222,on(t,FO+.3,v-.1),400,48,C.wh,C.pl);
 return b+X.map((X1,i)=>stamp('GUILTY',back(P(t,v+i*.16,.22)),X1,1100,i?4:-5,250,58)).join('')}
function so(t){// from the outside: rich. The tall red pile is behind a screen
 const n=12,lk=W('so',.36),sl=W('so',.52),mv=io(P(t,W('so',.64),.5)),c=io(P(t,COV,.4));let b='';
 b+=G(debtPile(24,24,i=>P(t,FS+.15+i*.015,.25),180),830,GY,1)+tag('debt',830,GY-24*24-56,on(t,FS+.5,COV),160,72,C.wh,C.tm)+ENR(540,.98,400);
 let hp='';for(let i=0;i<33;i++){const r=Math.floor(i/9)*2+(i%9>4?1:0),q9=i%9,cc=q9>4?q9-5:q9,X=262+(q9>4?(cc-1.5):(cc-2))*50,a=i<15?FS+.2+i*.04:W('so',.64)+.4+(i-15)*.03,u=P(t,a,.22);if(u>0)hp+=G(coin(i,30),X,GY-28-r*44-(1-u)*160,Math.min(1,u*3))}
 b+=hp;const pk=on(t,lk)*(1-P(t,W('so',.64)+.38,.15));if(pk>0)b+=G(trickPaper(t,sl),lp(500,250,mv),lp(650,960,mv)-Math.sin(mv*Math.PI)*90,lp(1.25,.45,mv)*pk,Math.sin(t*3)*2-mv*20);
 if(c>0)b+=G(M('screen',()=>{S(67);return cr(-112,-600,224,604,C.b2,6)+cr(-92,-580,184,564,C.b3,4,'')+[0,1,2].map(i=>G(coin(i,54),0,-480+i*180)).join('')}),830,GY,1,0,back(P(t,COV,.4)));
 return b}
const fans=t=>[0,1,2,3,4,5,6].map(i=>{const k=on(t,COV+.3+i*.05,s('close')+.1);return k<=0?'':G(person(CC[(i*2)%5],i),180+i*120,1346+(i%2)*18-Math.abs(Math.sin(t*6+i))*9,1.15*k)}).join('');
film({sign:'ENERGY',signW:580,front,room:()=>roomBox(C.pl,C.mt),cut:[C.wh,C.mt,C.tm],hookY:1250,
 hook:t=>{const a=W('hook',.58),q=t>a+.18,k=flip(t,a);let b='';if(q)for(let i=0;i<5;i++){const u=(t*1.3+i/5)%1;b+=G(coin(i,36),120+i*26*(i%2?1:-1)+u*30,-90+u*u*90,Math.min(1,u*6)*(1-u*u))}return `<g transform="scale(${k} 1)">${bag(q?1:0)}</g>`+b},
 body:t=>x(t,s('cut')+1,FN,()=>who(t))+x(t,FN,FT,()=>need(t))+x(t,FT,FR,()=>trick(t))+x(t,FR,FM,()=>friend(t))+x(t,FM,FC,()=>movie(t))+x(t,FC,FG,()=>bankDeal(t))+x(t,FG,FA,()=>guilty(t))+x(t,FA,FL,()=>again(t))+x(t,FL,FB,()=>late(t))+x(t,FB,FI,()=>broke(t))+x(t,FI,F4,()=>court(t))+x(t,F4,F2,()=>four(t))+x(t,F2,FO,()=>twice(t))+x(t,FO,FS,()=>trial(t))+x(t,FS,1e4,()=>so(t)),
 over:t=>companies(t)+(t>FR&&t<FM?listeners(t):'')+(t>FA&&t<FL?onlookers(t):'')+(t>FB&&t<FI?leavers(t):'')+(t>FS&&t<s('close')+1?fans(t):''),
 foot:[[0],[s('who')-.1,'About $15 billion from 1998 to 2000, on all its projects.'],[s('plants')-.1,'Such as a power plant in India and a water company.'],[s('need')-.1],[s('friend')-.1,'A made-up example.'],[s('movie')-.1,'A 20-year deal, signed in April 2000 and ended in March 2001.'],[s('count')-.1,'Counted in late 2000 and early 2001.','The bank paid about $115 million.'],[s('loan')-.1,'From the US charges, 2003.'],[s('guilty')-.1,'Guilty plea in 2009. Another manager was found not guilty.'],[s('again')-.1],[s('late')-.1,'Enron said so on November 8, 2001.'],[s('broke')-.1,'Filed for bankruptcy on December 2, 2001. Jobs cut the next day.'],[s('court')-.1,'The investigator listed six kinds of tricks, not only loans.'],[s('four')-.1,'The investigator’s figures for 2000: tricks made 96% of the','$979 million profit. The $4 is our math.'],[s('twice')-.1,'End of 2000: $10.2 billion shown, $22.1 billion owed.'],[s('bosses')-.1],[s('jury')-.1,'2006. One died before he was sentenced,','so his conviction was erased.'],[s('so')-.1]]});

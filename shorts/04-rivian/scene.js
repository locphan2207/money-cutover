// Two companies, each with what the other needs: Volkswagen has the money, Rivian has the software.
const VX=292,RX=800,VWB='#3f5fae';
const front=d=>{S(40);let b=poly(flat(d,zig()),C.pl);S(41);
 b+=d<0?cr(104,540,330,190,C.wh,6)+cr(124,560,290,150,C.b2,5,'s2')+G(truck(C.mt),269,702,.5):cr(646,540,330,190,C.wh,6)+cr(666,560,290,150,C.b2,5,'s2')+G(poly([[14,-62],[-34,10],[-4,8],[-16,62],[36,-14],[6,-12]],C.gd),811,634,1);
 for(let i=0;i<6;i++)b+=d<0?cr(182,800+i*76,351,68,i%2?C.mt:C.wh,4,'s2'):cr(547,800+i*76,351,68,i%2?C.mt:C.wh,4,'s2');return b};
// software, as a little chip. ok: 1 works, 0 broken
const chip=(ok=1)=>M('chip'+ok,()=>{S(20+ok);let b='';for(let i=0;i<4;i++)b+=cr(-96+i*52,-104,20,208,C.g2,2,'');b+=cr(-130,-80,260,160,ok?C.mt:'#b9a4ad',6)+T(0,-14,50,'software',C.pl);
 return b+(ok?`<path d="M-30 32l22 22l42 -42" stroke="${C.wh}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M-22 16l44 44m0 -44l-44 44" stroke="${C.tm}" stroke-width="15" stroke-linecap="round"/>`+poly([[34,-82],[52,-50],[40,-34],[62,-4],[54,-36],[70,-52],[52,-84]],C.wh,''))});
const plant=(l='')=>M('plant'+l,()=>{S(30);let b=cr(120,-420,52,170,C.p2,3,'s2')+cr(198,-390,52,150,C.p2,3,'s2');const p=[[-290,0],[-290,-210]];for(let i=0;i<4;i++)p.push([-290+i*145,-300],[-290+(i+1)*145,-210]);p.push([290,0]);b+=poly(p,C.tm);for(let i=0;i<4;i++)b+=poly([[-278+i*145,-226],[-278+i*145,-276],[-206+i*145,-228]],C.gd,'');
 return b+cr(-120,-128,240,130,C.pl,4,'')+(l?cr(-215,-206,430,74,C.wh,4,'s2')+T(0,-150,54,l,C.pl):'')});
const smoke=(t,x,y)=>[0,1,2].map(i=>{const q=(t*.5+i/3)%1;return G(M('smk',()=>{S(33);return blob(0,0,34,C.b2,'')}),x+q*46,y-q*120,(.4+q)*Math.min(1,(1-q)*4))}).join('');
const VW=(k=1,ky)=>G(office('Volkswagen',VWB,310,400),VX,GY,k,0,ky),RV=(k=1)=>G(office('Rivian',C.mt,220,230),RX,GY,k);
const shades=[C.mt,C.gd,C.p2,C.b2,C.tm];
const F1=s('own')-.35,F2=s('small')-.4,F3=s('day')-.35,F4=s('deal')-.35,F5=s('r2')-.35,F6=s('gap')-.12,FA=s('soft2')-.35,FB=s('still')-.4,F7=s('so')-.4,F8=s('big')-.08;
const x=(t,a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.25,f):'';
function newcar(t){// what the software runs
 const a=s('soft')+.35,go=out(P(t,s('cut')+1.2,.8)),dx=lp(900,0,go);
 const lab=(l,f,x0,y0,x1,y1)=>{const k=on(t,W('runs',f),F1-.1);return k>0?`<path d="M${x0} ${y0}L${lp(x0,x1,k)} ${lp(y0,y1,k)}" stroke="${C.p2}" stroke-width="7"/>`+G(blob(0,0,13,C.tm,''),x0,y0,k)+tag(l,x1,y1,k,200,60,C.p2,C.gd):''};
 return G(suv(C.gd),540+dx,GY,1.5)+G(chip(1),540,585,on(t,W('soft',.52))*1.15,Math.sin(t*3)*2)+(t>W('soft',.7)?`<path d="M540 690V${lp(690,915,P(t,W('soft',.7),.3))}" stroke="${C.p2}" stroke-width="9" stroke-dasharray="4 20" stroke-linecap="round"/>`:'')
 +lab('screen',.28,640,970,835,850)+lab('battery',.5,430,1170,262,850)+lab('updates',.84,540,925,545,790)}
function vwtry(t){// Volkswagen's own software breaks, money falls, cars wait
 const br=W('late',.16),ok=t<br+.18,lt=W('late',.62);let b=VW(1);
 const k=on(t,W('own',.55));b+=G(chip(ok?1:0),720,650,k*1.15*flip(t,br),t>br&&t<br+.8?Math.sin(t*34)*5:0,k*1.15);
 for(let i=0;i<34;i++){const u=t-W('late',.2)-i*.045;if(u<0||u>1.5)continue;const X=VX+(rnd(i)-.5)*60+(rnd(i+5)-.3)*380*u,Y=780-420*u+1300*u*u;if(Y<GY+10)b+=G(coin(i,28),X,Y,Math.min(1,u*8),u*300)}
 b+=tag('−$ billions',720,825,on(t,W('late',.3)),330,72,C.tm,C.wh);
 [0,1].forEach(i=>{const q=on(t,lt+i*.18);b+=G(suv([C.b2,C.gd][i]),660+i*120,GY-6+i*4,q*.68)});
 return b+tag('LATE',740,1040,on(t,W('late',.88)),210,84,C.wh,C.tm)}
function meet(t){// small company with working software, big company with money
 const n=s('needed'),w=W('needed',.32),c=W('needed',.7);let b=VW(on(t,F2+.05,s('needed')-.1),undefined);
 const mv=io(P(t,n-.1,.6)),rx=lp(RX,300,mv);
 b+=G(office('Rivian',C.mt,220,230),rx,GY,1)+G(chip(1),lp(790,300,mv),lp(790,800,mv),on(t,W('small',.62))*1.05,Math.sin(t*3)*2);
 b+=tag('big',VX,730,on(t,F2+.4,n-.2),130,56,C.wh,C.pl)+tag('much smaller',RX,915,on(t,W('small',.28),W('small',.58)),260,50,C.wh,C.pl);
 const kk=on(t,w);if(kk>0)b+=G(M('need',()=>{S(37);return `<g opacity="1">${blob(0,0,92,C.wh)}</g><circle r="74" fill="none" stroke="${C.g2}" stroke-width="7" stroke-dasharray="15 15"/>`+T(0,40,112,'$',C.g2)}),700,640,kk*(1+.04*Math.sin(t*6)))+tag('needs money',700,780,kk,300,60,C.tm,C.wh);
 for(let i=0;i<6;i++){const q=on(t,c+i*.09);b+=G(M('ghost',()=>`<g opacity=".32">${truck(C.b2)}</g>`),[590,825][i%2],GY-Math.floor(i/2)*125,q*.46)}
 return b}
// a factory that costs $100 a day. More cars, smaller share each
const T1=s('one'),T10=s('tencars'),TE=s('each');
function works(t){const sm=TE-.05,lossy=t>sm;let b='';
 const up=io(P(t,W('one',.02),.5));const fy=lp(GY,826,up),fk=lp(1.2,.72,up);
 b+=smoke(t,540+145*fk,fy-430*fk)+G(plant(lossy?'':'$100 a day'),540,fy,fk);
 if(lossy)b+=tag('Rivian',540,fy-125,on(t,sm+.05),220,66,C.wh,C.pl);
 // the 100 dollars leaves the factory and lands on the cars
 if(t>T1-.1&&t<T10){const k=on(t,W('one',.12),T10-.35),l=W('one',.62);b+=G(truck(C.mt),lp(1100,540,out(P(t,W('one',.12),.6))),GY,k*1.25)+tag('$100',540,lp(720,938,io(P(t,l,.35))),on(t,l-.2,T10-.35),250,104,C.gd,C.pl)}
 const n=lossy?4:10;if(t>T10-.1)for(let i=0;i<10;i++){const c=i%5,r=Math.floor(i/5),X=212+c*164,Y=r?GY-4:GY-196,stay=i<5&&i!=4&&0||[0,2,4].includes(i);const k=on(t,T10+.05+i*.06,stay?1e9:sm+i*.02),l=W('tencars',.58)+i*.05;if(k<=0)continue;
  const mx2=stay&&lossy?io(P(t,sm+.2,.4)):0,X2=lp(X,[250,540,830][i/2]||X,mx2),Y2=lp(Y,GY-4,mx2),z=lp(.33,.56,mx2);
  b+=G(truck(shades[i%5]),X2,Y2,k*z)+tag('$10',X2,Y2-96,on(t,l,sm)*k,86,50,C.gd,C.pl);
  if(stay&&lossy){const j=i/2;b+=tag('lost money',X2,Y2-160,on(t,W('each',.78)+j*.14),200,46,C.tm,C.wh);for(let m=0;m<5;m++){const u=t-W('each',.78)-j*.14-m*.09;if(u>0&&u<.8)b+=G(coin(m,20),X2+(rnd(m+j*7)-.5)*420*u,Y2-84-60*u+520*u*u,1-u*.6,u*300)}}}
 return b}
function trade(t){const a=s('swap'),m=W('swap',.02),g=W('swap',.72);let b=VW()+RV();
 b+=sheet('d','DEAL',['money','for','software'],560,640,on(t,s('deal')+.75,a-.15)*.7,Math.sin(t*3)*2)+tag('2024',556,940,on(t,W('deal',.3),a-.15),200,76,C.gd,C.pl);
 b+=fly(t,m,34,.085,.8,[VX+40,780],[RX,960],190,32)+tag('up to $5.8 billion',540,560,on(t,W('swap',.4)),540,82,C.gd,C.pl);
 const q=io(P(t,g,.9)),k=on(t,a+.1);return b+G(chip(1),lp(RX,VX,q),lp(905,700,q)-Math.sin(q*Math.PI)*-60,k*lp(.8,1.0,q),Math.sin(t*3)*2)}
function r2(t){const go=out(P(t,s('r2')+.75,.7)),best=s('best');let b='';
 const mv=io(P(t,best-.25,.6)),X=lp(lp(330,700,go),540,mv);
 if(t<best+.1)b=smoke(t,395,966)+G(plant('Rivian'),296,GY,.68*(1-mv))+(t<best-.3?fly(t,s('r2')+.05,9,.1,.6,[-60,600],[330,1000],120):'');
 const W0=W('best',.45);const pod=on(t,best+.1);
 if(pod>0)b+=G(M('pod',()=>{S(44);return cr(-390,-130,255,134,C.b2,4)+cr(-130,-250,260,254,C.tm,4)+cr(135,-95,255,99,C.b2,4)+T(0,-90,130,'1',C.wh)}),540,GY,1,0,pod)+G(truck(C.b3),277,GY-128,.5*on(t,best+.3))+G(M('van',()=>{S(45);return poly([[-230,-54],[-232,-250],[130,-254],[196,-150],[236,-130],[236,-50]],C.mt)+cr(-230,-76,466,28,C.p2,3,'')+poly([[96,-146],[96,-226],[130,-226],[180,-146]],C.pl,'')+hub(-146)+hub(142)}),803,GY-92,.5*on(t,best+.42));
 b+=G(suv(C.gd),X,GY-250*mv-Math.sin(mv*Math.PI)*110,go*lp(1.02,.72,mv))+tag('R2',X-20,GY-lp(300,470,mv),on(t,W('r2',.27)),150,lp(98,98,mv),C.pl,C.gd)+tag('costs less',540,620,on(t,W('r2',.45),best-.2),400,100,C.mt,C.pl);
 if(t>best)for(let i=0;i<40;i++){const q=t-W('best',.72)-rnd(i+3)*.35;if(q<0||q>2)continue;const Y=740-(420+rnd(i+90)*300)*q+640*q*q;if(Y<GY-6)b+=G(M('cf'+i%8,()=>{S(260+i%8);return cr(-13,-9,26,18,[C.tm,C.mt,C.gd,C.b2][i%4],3,'s2')}),540+(rnd(i+50)-.5)*820*Math.min(1,q*1.6),Y,1,rnd(i)*360+q*300)}
 return b}
const r2crowd=t=>[0,1,2,3,4,5,6,7].map(i=>G(person(CC[i%5],i),170+i*106,1318+(i%2)*26-Math.abs(Math.sin(t*6+i))*9,1.3*on(t,W('r2',.78)+i*.05,s('gap')-.5))).join('');
const bars=(n,at)=>[...Array(n)].map((_,i)=>{const q=i<4?0:i<7?1:i<9?2:3,c=i<4?i:i<7?i-4:i<9?i-7:0;return G(coin(i,30),-84+q*28+c*56,-28-q*48,at(i))}).join('');
function gap(t){// cars alone: they cost more to make than they bring in, by less than a year ago
 const a0=s('gap'),h=W('gap',.33),n=W('gap',.66);let a=lp(lp(0,17,back(P(t,h,.6))),7,io(P(t,n-.1,.7)))+Math.sin(t*3)*.4;
 const L=bars(9,i=>back(P(t,i<6?a0+.15+i*.05:n-.1+(i-6)*.12,.3))),Rr=G(M('cst',()=>{S(47);return cr(-112,-112,224,112,C.b2,4,'s2')+G(truck(C.p2),0,-14,.42)}),0,0,back(P(t,a0+.2,.35)));
 const short=on(t,h+.15),now=t>n+.18;
 return G(scales(a,L,Rr),540,GY,1.02)+tag('cars bring in',296,560,on(t,a0+.55),290,46,C.mt,C.pl)+tag('cost to make',784,560,on(t,a0+.3),280,46,C.b2,C.pl)
 +G(tag(now?'now':'a year ago',0,-92,1,now?150:260,54,C.wh,C.pl)+tag(now?'$80 million short':'$130 million short',0,0,1,now?500:560,66,C.tm,C.wh),540,1150,short*flip(t,n),0,short)}
function soft2(t){// software makes money, and 59 of every 100 dollars of its sales come from Volkswagen
 const a=s('soft2'),h=s('half')-.15,m=W('half',.6),up=io(P(t,h,.5));let b=G(chip(1),540,lp(830,590,up),on(t,FA+.15)*lp(1.75,.72,up),Math.sin(t*3)*2);
 b+=tag('+$256 million',540,1090,on(t,W('soft2',.5),h-.1),470,96,C.mt,C.pl);
 if(t<h)for(let i=0;i<16;i++){const u=t-W('soft2',.4)-i*.05;if(u<0||u>1.3)continue;const d=i%2?1:-1,X=540+d*(265+rnd(i)*110*u),Y=900-560*u+1150*u*u;if(Y<GY+10)b+=G(coin(i,30),X,Y,Math.min(1,u*8),u*300)}
 if(t>h){const q=io(P(t,m,.8));
  b+=G(M('vwp',()=>{S(52);return cr(-222,-262,444,524,VWB,6)}),362,968,on(t,m-.1))+G(M('oth',()=>{S(53);return cr(-172,-262,344,524,C.b2,6)}),766,968,on(t,m));
  b+=G(pile(t,h+.15,100,10,48,20,(i,c,w)=>{const v=i<59,j=v?i:i-59,C0=v?8:6,x1=v?362-540+(j%8-3.5)*50:766-540+(j%6-2.5)*50,y1=(v?-3.5:-3)*54+Math.floor(j/C0)*54+18,x0=(c-4.5)*48,y0=(w-4.5)*48;return[(x1-x0)*q,(y1-y0)*q-Math.sin(q*Math.PI)*50+26*(1-q),1]}),540,968);
  b+=tag('of every $100 in sales',540,710,on(t,h+.35,m-.1),560,54,C.wh,C.pl)+tag('Volkswagen $59',346,690,on(t,W('half',.84)),400,50,C.wh,VWB)+tag('others $41',772,690,on(t,W('half',.84)+.12),270,50,C.wh,C.pl)}
 return b}
function money(t){// everything together: the other costs tip it
 const z=s('still'),D=[.15,.185,.22].map(f=>W('still',f)),st=[.53,.62,.76].map(f=>W('still',f));let a=lp(-8,15,back(P(t,D[2]+.15,.6)))+Math.sin(t*3)*.5;
 const L=bars(9,i=>back(P(t,z-.2+i*.03,.3)));
 const bk=(l,i)=>M('bk'+l+i,()=>{S(48+i);return cr(-105,-72,210,72,[C.tm,C.mt,C.pl][i],4,'s2')+(l?T(0,-20,46,l,[C.wh,C.pl,C.gd][i]):'')});
 const Rr=G(M('mk',()=>{S(47);return cr(-105,-80,210,80,C.b2,4,'s2')+G(truck(C.p2),-28,-8,.26)+G(chip(1),66,-40,.24)}),0,0,back(P(t,z-.15,.35)))+['stores','staff','design'].map((l,i)=>{const q=P(t,D[i],.28);return q>0?G(bk(t>st[i]+.1?l:'',i),[3,-4,2][i],-80-i*74-(1-q*q)*700,1+.18*Math.sin(Math.PI*P(t,st[i],.35))):''}).join('');
 return G(scales(a,L,Rr),540,GY,1.02)+tag('money in',285,560,on(t,z),260,60,C.mt,C.pl)+tag('all costs',795,560,on(t,z+.2),260,60,C.tm,C.wh)}
function vwgets(t){const k=on(t,F7+.2),q=io(P(t,W('so',.45),.6));return VW()+G(suv(C.b2),710,GY,on(t,F7+.15)*.98)+G(chip(1),lp(VX,712,q),lp(690,900,q)-Math.sin(q*Math.PI)*170,k*lp(1.1,.72,q),Math.sin(t*3)*2)+(q>=1?[0,1,2,3,4,5].map(i=>G(poly([[-6,0],[6,0],[4,-44],[-4,-44]],C.gd,''),712+Math.cos(i*1.047)*150,900+Math.sin(i*1.047)*120,on(t,W('so',.45)+.6),i*60+90)).join(''):'')}
function grow(t){const k=lp(.72,1.12,io(P(t,W('big',.12),2)));return smoke(t,540+145*k,GY-430*k)+smoke(t+.7,540+224*k,GY-400*k)+G(plant('Rivian'),540,GY,k)+fly(t,s('big')-.1,20,.1,.7,[-80,640],[470,1010],150)}
const parade=t=>{let b='';const a=W('big',.35);for(let i=0;i<14;i++){const u=t-a-i*.42;if(u<0)continue;const X=540+(i%2?-1:1)*u*330;if(Math.abs(X-540)>1000)continue;b=G((i%3==1?truck:suv)(shades[(i*2)%5]),X,GY+[92,66][i%2],.62*Math.min(1,u*5))+b}return b};
film({sign:'CARS',signW:500,front,room:()=>roomBox(C.p2,C.td),hookY:1235,hook:t=>[0,1,2,3,4,5].map(i=>{const q=(t*1.1+i/6)%1;return G(coin(i,40),-190+(i%3)*75,lp(-560,-215,q*q),Math.min(1,q*8),q*200)}).join('')+M('bed',()=>[...Array(9)].map((_,i)=>G(coin(i,40),-410+i%5*72,-228-Math.floor(i/5)*44)).join(''))+G(truck(C.mt),0,0,1.95)+tag('Rivian',-180,-150,1,300,96,C.wh,C.pl)+tag('Volkswagen',0,-640,1,600,118,VWB,C.wh),
 cam:[[0,540,GY,1],[s('big')-.2,540,GY,1],[s('big')+1,540,1230,.72],[s('close')-.1,540,1230,.72],[s('close')+.6,540,GY,1],[99,540,GY,1]],
 body:t=>x(t,s('cut')+1,F1,()=>newcar(t))+x(t,F1,F2,()=>vwtry(t))+x(t,F2,F3,()=>meet(t))+x(t,F3,F4,()=>works(t))+x(t,F4,F5,()=>trade(t))+x(t,F5,F6,()=>r2(t))+x(t,F6,FA,()=>gap(t))+x(t,FA,FB,()=>soft2(t))+x(t,FB,F7,()=>money(t))+x(t,F7,F8,()=>vwgets(t))+x(t,F8,1e4,()=>grow(t)),
 over:t=>(t>s('r2')&&t<F6+.3?r2crowd(t):'')+(t>F8&&t<s('close')+.7?parade(t):''),
 ink:t=>t>s('big')+.3?C.wh:C.pl,
 foot:[[0],[s('own')-.1,'Volkswagen’s software company, Cariad.'],[s('small')-.1],[s('day')-.1,'A made-up example.'],[s('each')-.1,'Rivian, 2024, on average for each vehicle it delivered.'],[s('deal')-.1],[s('swap')-.1,'Paid in steps as Rivian meets goals. Part of it is a loan.'],[s('r2')-.1,'The starting price is lower than Rivian’s R1 models.'],[s('best')-.1,'Third quarter of 2026.'],[s('gap')-.1,'Third quarter of 2026, cars alone. The quarter before, it was $36 million.','A tariff refund and selling clean-air credits helped.'],[s('soft2')-.1,'Third quarter of 2026: software and services,','including repairs, before costs like stores, staff and design.'],[s('half')-.1,'Third quarter of 2026: 59% of software and services sales','came from Rivian’s joint venture with Volkswagen.'],[s('still')-.1,'Third quarter of 2026: a loss of $913 million overall.'],[s('so')-.1,'The first Volkswagen with it is due in 2027.'],[s('big')-.1]]});

// Mint is ASML's machine and its thin pen of light. Tomato is the old, thick pen.
// The city is always the same 8 towers. Each tower is one line, on the fingernail and on every chip.
// the hook and the answer are long lines: let their captions split into more pieces than usual
caption=eval('('+caption.toString().replace('n<=4','n<=6')+')');
const TH=[210,330,260,420,180,370,290,240],tx=i=>(i-3.5)*48,EI=[0,1,2,3,4,5,6,7],G4=[[0,4],[2,6],[1,5],[3,7]];
// one line of the city, q drawn, w wide, x wider while it is wet
const ln=(i,q,w,x,c)=>{if(q<=0)return'';x=Math.round(x/3)*3;return G(M('ln'+[i,w,x,c],()=>{S(60+i);return cr(-(w+x)/2,-TH[i]-x*.25,w+x,TH[i]+x*.45,c,x>9?4:w>20?2:.8,'')}),0,0,1,0,q)};
const city=(qf,w,wet,c=C.pl,mv)=>EI.map(i=>{const m=mv?mv(i):[0,0,0];return G(ln(i,qf(i),w,typeof wet=='function'?wet(i):wet,c),tx(i)+m[0],m[1],1,m[2])}).join('');
// draws the lines in ids one after another from a, d seconds each. Gives how much of line i is there, and where the pen is
const tr=(ids,t,a,d)=>{const u=cl((t-a)/(ids.length*d))*ids.length,j=Math.min(ids.length-1,Math.floor(u)),q=cl((u-j)/.8);return{of:i=>{const n=ids.indexOf(i);return n<0?0:n<j?1:n==j?q:0},i:ids[j],q,on:t>a&&u<ids.length}};
const pins=(r,c=C.b3)=>{let b='';for(let i=0;i<5;i++){const p=(i-2)*r*.38,w=r*.17,l=r*1.15;b+=cr(p-w/2,-l,w,2*l,c,1,'')+cr(-l,p-w/2,2*l,w,c,1,'')}return b};
const chipB=(r,c=C.pl)=>M('chipB'+r+c,()=>{S(20);return pins(r)+cr(-r,-r,2*r,2*r,c,r/40,'s2')});
const chip=(r,qf=()=>1,w=15,wet=0)=>chipB(r)+G(city(qf,w,wet,C.mt),0,r*.86,r/245);
const slot=(r)=>`<rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" fill="none" stroke="${C.pl}" stroke-width="6" stroke-dasharray="14 10"/>`;
// the two pens. The tip is at 0,0
const pen=(old,word='')=>M('pen'+old+word,()=>{S(old?22:23);return old?poly([[-24,0],[24,-4],[46,-92],[-46,-92]],C.pl,'s2')+cr(-66,-430,132,342,C.tm,5)+cr(-66,-130,132,40,C.td,3,'')+cr(-54,-470,108,44,C.td,4,'')+(word?G(T(0,28,84,word,C.wh),0,-285,1,-90):'')
 :poly([[-3,0],[3,0],[20,-92],[-20,-92]],C.pl,'s2')+cr(-31,-430,62,342,C.mt,4)+cr(-31,-124,62,32,'#7cc7b1',2,'')+cr(-24,-462,48,36,'#7cc7b1',3,'')});
// a machine, 430 wide and 540 tall, standing on 0,0. asml or the old pen. b: the line it is drawing now, or null
const mach=(asml,qf,b,wet=0,fire=1)=>{const w=asml?15:30,c=asml?C.mt:C.tm,d=asml?'#7cc7b1':C.td,k=80/245,bx=b?tx(b.i)*k:0,by=b?-108+80*.86-TH[b.i]*b.q*k:0,n=asml?5:17;
 return M('mach'+asml,()=>{S(asml?30:31);return cr(200,-430,44,230,d,4,'s2')+cr(-215,-520,430,505,c,5)+cr(-232,-542,464,46,d,4,'s2')+cr(-205,-24,410,24,C.pl,3,'')+cr(-160,-300,320,272,C.p2,4,'')+cr(-165,-475,330,118,C.wh,4,'s2')+T(0,asml?-383:-391,asml?100:78,asml?'ASML':'old pen',asml?C.pl:C.tm)+[0,1,2].map(i=>blob(-130+i*36,-328,11,[C.pl,C.wh,C.pl][i],'')).join('')})
 +G(chip(80,qf,w,wet),0,-108)+(b&&fire?poly([[bx-n,-258],[bx+n,-258],[bx+n*.8,by],[bx-n*.8,by]],asml?C.wh:'#ff9a7f',''):'')+G(M('noz'+asml,()=>{S(32);return poly(asml?[[-40,-300],[40,-300],[9,-250],[-9,-250]]:[[-46,-300],[46,-300],[24,-250],[-24,-250]],c,'s2')}),bx,0)};
const loop=(ids,t,a,d,rest=.5)=>tr(ids,t,a+Math.floor(Math.max(0,t-a)/(ids.length*d+rest))*(ids.length*d+rest),d);
const phone=(l,c)=>M('ph'+l+c,()=>{S(34);return cr(-100,-370,200,370,C.pl,5)+cr(-84,-352,168,330,c,3,'')+cr(-28,-352,56,14,C.pl,2,'')+T(0,-272,l.length>6?40:42,l,C.wh)});
const iph=(k=1,full=1)=>phone('iPhone',C.p2)+G(cr2(),0,-145)+(full>0?G(chip(50),0,-145,full):'');
const cr2=()=>M('cr2',()=>slot(52).replace(C.pl,C.wh));
const huw=(full=1)=>phone('Huawei',C.tm)+G(cr2(),0,-145)+(full>0?G(chipB(50)+G(city(()=>1,28,0,C.wh),0,43,50/245),0,-145,full):'');
const windmill=t=>M('wm',()=>{S(36);return poly([[-74,0],[-46,-190],[46,-190],[74,0]],C.wh)+poly([[-62,-186],[0,-250],[62,-186]],C.pl,'s2')+cr(-20,-64,40,64,C.pl,3,'')+cr(-14,-140,28,30,C.pl,2,'')})+G(M('sails',()=>{S(37);return[0,90,180,270].map(a=>G(cr(-6,-150,12,150,C.pl,1,'')+cr(2,-146,40,102,C.tm,3,'s2'),0,0,1,a)).join('')+blob(0,0,14,C.gd)}),0,-190,1,t*70);
const FN='#ffd9e2',finger=()=>M('fing',()=>{S(38);return poly([[-284,10],[-290,-470],[-262,-610],[-176,-706],[0,-748],[176,-706],[262,-610],[290,-470],[284,10]],SK[0])+poly([[-120,-62],[0,-50],[120,-62],[206,-96],[216,-300],[212,-520],[178,-618],[96,-672],[0,-686],[-96,-672],[-178,-618],[-212,-520],[-216,-300],[-206,-96]],FN,'s2')});
const guide=()=>M('guide',()=>EI.map(i=>{S(60+i);return cr(tx(i)-20,-TH[i],40,TH[i],'#f7bccb',2,'')}).join(''));
const NB=GY-112;// where the city stands on the fingernail
const bld=i=>M('bld'+i,()=>{S(70+i);let b=cr(-22,-TH[i],44,TH[i],[C.tm,C.p2,C.mt,C.tm,C.pl,C.mt,C.b3,C.p2][i],2,'s2');for(let y=20;y<TH[i]-24;y+=38)b+=cr(-14,-TH[i]+y,11,16,C.wh,1,'')+cr(4,-TH[i]+y,11,16,C.wh,1,'');return b+(i==3||i==5?cr(-3,-TH[i]-34,6,36,C.pl,1,''):'')});
const card=(l='turn')=>M('card'+l,()=>{S(40);return cr(-86,-42,172,40,C.tm,3,'s2')+T(0,-11,34,l,C.wh)});
const keys=(t,l,d=.35)=>l.reduce((v,[a,x])=>v+(x-v)*back(P(t,a,d)),0);
const near=(t,a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.25,f):'';
const tick=(ok)=>M('tick'+ok,()=>{S(41);return cr(-46,-46,92,92,ok?C.mt:C.tm,4,'s2')+(ok?`<path d="M-24 2l16 18l32 -38" stroke="${C.pl}" stroke-width="13" fill="none"/>`:`<path d="M-22 -22l44 44m0 -44l-44 44" stroke="${C.wh}" stroke-width="13"/>`)});
const front=d=>{S(42);let b=poly(flat(d,zig()),C.mt);S(43);
 for(const y of[600,850,1100])for(const x of d<0?[180,370]:[710,900])if(!(y>1000&&Math.abs(x-540)<200))b+=G(chipB(62,(x+y)%4?C.pl:C.p2)+G(city(()=>1,15,0,[C.wh,C.b2][(x+y)/10%2|0]),0,53,62/245),x,y);
 return b+(d<0?cr(404,960,132,300,C.tm,4,'s2')+cr(502,1090,14,66,C.gd,2,''):cr(545,960,132,300,C.tm,4,'s2')+cr(566,1090,14,66,C.gd,2,''))};
const F0=s('tiny')-.35,F1=s('draw')-.2,F2=s('nail')-.25,F3=s('pen')-.2,F4=s('price')-.2,F5=s('few')-.25,F6=s('four')-.15,F7=s('else')-.3,F8=s('tin')-.15,F9=s('years')-.2,F10=s('now')-.25,F11=s('china')-.25,F12=s('tsmc')-.15,F13=s('huawei')-.15,F14=s('behind')-.15,F15=s('so')-.4;
// 1. Apple pays TSMC, and the chip lands in the phone
function tiny(t){const c=W('tiny',.68),q=io(P(t,c,.6));
 return G(office('Apple',C.b3,250,330),262,GY)+G(office('TSMC',C.p2,250,420),816,GY,on(t,F0+.15))+G(iph(1,0),540,GY,on(t,F0+.3)*1.12)
 +fly(t,W('tiny',.09),13,.11,.8,[262,900],[816,830],190,32)+tag('Taiwan',816,700,on(t,W('tiny',.32)),240,66,C.tm,C.wh)
 +(t>c-.35?G(chip(56),lp(816,540,q),lp(1000,GY-145*1.12,q)-Math.sin(q*Math.PI)*170,on(t,c-.35)*lp(1.5,1,q),(1-q)*200*(t>c?1:0)):'')}
// 2. the chip, close up. Light draws the lower half
const RW=20,CL=24,row=j=>M('row'+j,()=>{let b='';for(let i=0;i<CL;i++){const h=rnd(j*31+i);b+=`<rect x="${(-276+i*23).toFixed(0)}" y="0" width="${h>.75?20:h>.4?15:9}" height="${h>.55?18:12}" fill="${[C.mt,C.wh,C.b2,C.mt][Math.floor(h*40)%4]}"/>`}return b});
function draw1(t){const k=lp(.3,1,io(P(t,F1+.1,.55))),n1=11,a=W('draw',.2),l=W('draw',.62),lq=cl((t-l)/(F2-.35-l)),jj=n1+lq*(RW-n1);let b=G(chipB(300),540,935,k);
 for(let j=0;j<RW;j++){const q=j<n1?back(P(t,a+j*.055,.2)):t>l&&j<jj?1:0;if(q>0)b+=G(row(j),540,935+(-278+j*28),k,0,k*q)}
 const y=935-268+jj*28;if(t>l-.05&&lq<1)b+=`<path d="M526 575L262 ${y}H818L554 575Z" fill="${C.wh}" fill-opacity=".5"/><rect x="262" y="${y-4}" width="556" height="9" fill="${C.wh}"/>`;
 return b+G(M('lamp',()=>{S(44);return cr(-70,-90,140,64,C.p2,4)+poly([[-50,-30],[50,-30],[22,6],[-22,6]],C.mt,'s2')}),540,570,on(t,W('draw',.52)))}
// 3. a city on a fingernail, with a thick pen and then a thin one
function nail(t){const b1=W('nail',.32),sh=io(P(t,W('nail',.6),.55)),cx=540,A=W('thick',.03),run=W('thick',.4),wp=W('thick',.63),wq=P(t,wp,.45),A2=W('thick',.78);
 let b=G(finger(),cx,GY)+(sh>=1?G(guide(),cx,NB):'');
 const gone=io(P(t,s('thick')-.25,.3));
 if(t>b1&&gone<1)b+=G(EI.map(i=>G(bld(i),tx(i),0,1,0,back(P(t,b1+i*.05,.3)))).join(''),cx,lp(GY,NB,sh),lp(2.1,1,sh),0,lp(1.62,1,sh)*(1-gone));
 const p1=tr(EI,t,A,.125),p2=tr(EI,t,A2,.13),wx=lp(cx-330,cx+330,wq);
 if(wq<1)b+=`<clipPath id="wp"><rect x="${wq>0?wx:0}" y="400" width="1080" height="900"/></clipPath><g clip-path="url(#wp)">${G(city(p1.of,30,i=>lp(6,42,io(P(t,run+rnd(i)*.15,.5)))),cx,NB)}${t>run+.2?EI.map(i=>G(M('drip'+i,()=>{S(80+i);return blob(0,0,17,C.pl,'')}),cx+tx(i)+(rnd(i+3)-.5)*30,NB+8,1,0,lp(.3,.8+rnd(i),P(t,run+.2,.6)))).join(''):''}</g>`;
 b+=G(city(p2.of,15,0),cx,NB);
 if(wq>0&&wq<1)b+=G(M('cloth',()=>{S(45);return cr(-75,-560,150,600,C.wh,9)+cr(-40,-520,18,520,C.b2,4,'')+cr(20,-520,18,520,C.b2,4,'')}),wx,NB,1,Math.sin(t*20)*3);
 const k1=on(t,s('thick')-.05,W('thick',.57))*.85,k2=on(t,W('thick',.7))*.85;
 if(k1>0)b+=G(pen(1),t<A?cx+tx(0):cx+tx(p1.i),NB-(t<A?90:TH[p1.i]*p1.q+(p1.on?0:50)),k1,20);
 if(k2>0)b+=G(pen(0),t<A2?cx+tx(0):cx+tx(p2.i),NB-(t<A2?70:TH[p2.i]*p2.q+(p2.on?0:40)),k2,20);
 return b+tag('your fingernail',cx,1226,on(t,W('nail',.66)),320,44,C.wh,C.pl)}
// 4. the pen turns into light, inside ASML's machine
function penS(t){const f=W('pen',.12),m=W('pen',.31),g=io(P(t,m,.45)),x=lp(540,655,g),k=1.15,cy=lp(1060,GY-108*k,g),r=lp(1,80*k/170,g);
 const L1=loop(EI,t,F3+.3,.16,.35),bx=540+tx(L1.i)*170/245,by=1060+170*.86-TH[L1.i]*L1.q*170/245;let b='';
 if(g<1){if(t>=f+.18)b+=poly([[bx-4,740],[bx+4,740],[bx+3,by],[bx-3,by]],'#4fae98','')+G(M('lp2',()=>{S(46);return cr(-62,-190,124,130,C.mt,5)+poly([[-54,-62],[54,-62],[9,0],[-9,0]],'#7cc7b1','s2')}),bx,745,flip(t,f)*(1-g),0,1-g);
  b=G(chip(170,L1.of),x,cy,r)+b;if(t<f+.18)b+=G(pen(0),bx,by,flip(t,f),0,1)}
 const L2=loop(EI,t,m+.5,.15,.4);
 if(t>m)b+=G(g<1?G(mach(1,()=>0,null),0,0)+G(chip(80,()=>0),0,-108):mach(1,L2.of,L2),655,GY,k*back(P(t,m,.45)));
 b+=G(windmill(t),236,GY,1.15*on(t,W('pen',.44)))+tag('Netherlands',262,825,on(t,W('pen',.49)),260,46,C.tm,C.wh);
 return b+tag('thinnest pen',655,560,on(t,W('pen',.83)),420,72,C.pl,C.gd)}
// 5. what it costs
function price(t){const a=W('price',.36),L1=loop(EI,t,F4+.4,.17,.4),hop=t>a?Math.abs(Math.sin((t-a)*7))*5:0;
 return G(office('TSMC',C.p2,290,440),278,GY)+G(mach(1,L1.of,L1),738,GY-hop,.96*on(t,F4+.15))+fly(t,W('price',.24),30,.11,.85,[425,1010],[600,1060],230,32)+tag('over $200 million',540,590,on(t,a),660,82)}
// 6. the same city, drawn in turns with the old pen
const T0=s('gaps')+.02,TD=W('gaps',.68),TT=[T0,TD,TD+.37,TD+.74],DD=[.62,.17,.17,.17],XO=W('turns',.57),XB=W('turns',.8);
function turnsS(t){const cx=650;let act=null;const R=G4.map((g,j)=>{const r=tr(g,t,TT[j],DD[j]);if(t>=TT[j])act=r;return r});
 const wet=i=>{const j=G4.findIndex(g=>g.includes(i)),r=R[j];return r.of(i)<=0?0:j==0?lp(26,0,io(P(t,W('gaps',.46),.55))):lp(26,0,io(P(t,TT[j]+.3,.3)))};
 const off=io(P(t,XO,.22))*(1-back(P(t,XB,.28)));
 let b=G(finger(),cx,GY)+G(guide(),cx,NB)+G(city(i=>R.reduce((v,r)=>v+r.of(i),0),30,wet,C.pl,i=>i==3||i==7?[off*29,off*-16,off*6]:[0,0,0]),cx,NB);
 G4.forEach((g,j)=>{const y=590+j*158,dn=t>TT[j]+.1,a=W('few',.7)+j*.13,p=W('turns',.17)+j*.17,bad=j==3&&off>.5;
  b+=tag('turn '+(j+1),242,y+(bad?Math.sin(t*30)*5:0),on(t,a)*(dn?1+.25*Math.sin(Math.PI*P(t,TT[j]+.1,.3)):1),200,62,dn?C.tm:C.wh,dn?C.wh:C.pl);
  for(let c=0;c<3;c++)b+=G(coin(c+j,27),242+(c-1)*56,y+70-(1-P(t,p+c*.06,.2))*70,Math.min(1,P(t,p+c*.06,.2)*3))});
 const pk=on(t,F5+.25,TT[3]+.5);
 if(pk>0){const hv=!act;b+=G(pen(1,'old'),cx+(hv?tx(0)+60:tx(act.i)),NB-(hv?150+Math.sin(t*5)*14:TH[act.i]*act.q+(act.on?0:60)),pk*.85,20)}
 const x=on(t,XO+.05,XB-.2),y=on(t,XB+.24);
 return b+tag('dry',cx,570,on(t,W('gaps',.55),TD+.1),170,64,C.mt,C.pl)+G(tick(0),cx,575,x*1.25)+G(tick(1),cx,575,y*1.25)}
// 7. three turns balance one, a fourth tips it. All slabs are the same height, and ASML's is three of them
function four(t){const a=[s('four')+.02,W('four',.06),W('four',.11),W('four',.67),W('four',.74)],m=W('four',.48),A=keys(t,[[a[0]+.18,-5],[a[1]+.18,-9],[a[2]+.18,-13],[m+.22,0],[a[3]+.2,-8],[a[4]+.2,-13]]);
 const dr=(x,f)=>{const q=P(t,x,.24);return q<=0?'':G(f,0,-(1-q*q)*170,Math.min(1,q*4))};
 const l=a.map((x,i)=>dr(x,G(card(),0,-i*35,1,0,.84))).join(''),r=dr(m,M('one',()=>{S(47);return cr(-86,-105,172,103,C.mt,4,'s2')+T(0,-36,50,'1 turn',C.pl)}));
 return G(scales(A,l,r),540,GY,1.06)+tag('old pen',272,548,on(t,F6+.3),290,74,C.tm,C.wh)+tag('ASML',808,548,on(t,W('four',.45)),240,80,C.mt,C.pl)+tag('cheaper',782,1130,on(t,W('four',.86)),300,76,C.pl,C.gd)}
// 8. nobody else on the shelf
function other(t){const L1=loop(EI,t,F7+.3,.15,.4);let b=[234,858].map((x,i)=>G(M('ghost',()=>`<rect x="-95" y="-340" width="190" height="335" fill="none" stroke="${C.b3}" stroke-width="8" stroke-dasharray="22 16"/>`)+T(0,-95,210,'?',C.tm),x,GY-150,on(t,s('else')+.1+i*.15),Math.sin(t*6+i)*3)).join('');
 b+=M('plin',()=>{S(48);return[234,540,858].map(x=>cr(x-(x==540?165:100),GY-(x==540?190:150),x==540?330:200,x==540?192:152,x==540?C.pl:C.p2,5)).join('')});
 return b+G(mach(1,L1.of,L1),540,GY-190,.84)+tag('for sale',540,GY-95,on(t,F7+.35),250,64,C.wh,C.tm)}
// 9. inside the machine: a laser hits drops of melted tin
const star=(r)=>M('star'+r,()=>{S(49);let p=[],q=[];for(let i=0;i<22;i++){const a=i/22*6.283,R=(i%2?.48:1)*r*(.85+rnd(sd++)*.3);p.push([Math.cos(a)*R,Math.sin(a)*R]);q.push([Math.cos(a)*R*.55,Math.sin(a)*R*.55])}return poly(p,C.mt,'')+poly(q,C.wh,'')});
function tin(t){const o=io(P(t,F8+.35,.45)),X=455,Y=925,las=W('tin',.34),dr=W('tin',.46),hit=W('tin',.56),fast=W('tin',.69),x0=t<fast?hit:fast,per=t<fast?.4:2/15,q=((t-x0)/per)%1;
 let b=M('inA',()=>{S(50);return cr(120,600,840,660,C.mt,6)+cr(160,680,760,572,C.p2,5,'')+cr(330,508,420,130,C.wh,5,'s2')+T(540,612,118,'ASML',C.pl)});
 const f0=t>s('tin')+.45&&t<las-.05,lit=f0||t>hit,n=f0?1:.72+.36*(1-q);
 const L1=loop(EI,t,t>hit?hit:s('tin')+.45,.17,.3);
 b+=G(chip(92,i=>lit?L1.of(i):0),810,Y);
 if(lit){const by=Y+92*.86-TH[L1.i]*L1.q*92/245,bx=810+tx(L1.i)*92/245;b+=poly([[X,Y-7],[X,Y+7],[bx,by+3],[bx,by-3]],C.mt,'')+G(star(105),X,Y,n,Math.floor(t*7.5)*25)}
 const lk=on(t,las);b+=G(M('las',()=>{S(51);return cr(-64,-56,128,112,C.tm,5)+cr(56,-22,54,44,C.td,3,'')+cr(-44,-32,60,18,C.wh,2,'')}),250,Y,lk);
 if(t>las+.3&&(t<dr||t<hit&&Math.floor(t*7.5)%3==0||t>hit&&q<.55))b+=`<path d="M362 ${Y}H${t<dr?700:X}" stroke="${C.tm}" stroke-width="15"/>`;
 b+=G(M('tank',()=>{S(52);return cr(-50,-10,100,66,C.wh,4,'')+poly([[-30,54],[30,54],[13,84],[-13,84]],C.b2,'')}),X,684,on(t,dr-.2));
 if(t>dr)for(let i=0;i<2;i++){const u=t<hit?((t-dr)/(hit-dr))*1:q;if(i==0)b+=G(M('tinb',()=>{S(53);return blob(0,0,21,C.wh,'')}),X,lp(775,Y,u),1,0,1.15)}
 const d=lp(1,.05,o);b+=d>.06?G(M('dl',()=>{S(54);return cr(0,-572,382,572,C.mt,5,'s2')+cr(335,-330,20,90,C.pl,2,'')}),160,1252,d,0,1)+G(M('dr',()=>{S(55);return cr(-382,-572,382,572,C.mt,5,'s2')+cr(-355,-330,20,90,C.pl,2,'')}),920,1252,d,0,1):'';
 return b+tag('light',628,845,on(t,s('tin')+.5,las-.1)+on(t,hit),140,54,C.mt,C.pl)+tag('laser',250,1030,on(t,las+.1),180,62,C.tm,C.wh)+tag('melted tin',275,735,on(t,dr),230,44,C.wh,C.pl)+tag('50,000 a second',540,1165,on(t,fast),640,88)}
// 10. almost 20 years of trying
function years(t){const a=s('years')+.1,w=W('years',.8),y=Math.round(lp(2001,2019,cl((t-a)/(w-a)))),fz=(t-a)/.42,q=fz%1,x=712,k=1,ok=t>w,L1=tr(EI,t,w,.075),old=cl((t-a)/(w-a));
 let b=G(mach(1,ok?L1.of:()=>0,ok?L1:{i:3,q:0},0,ok&&L1.on),x+(ok||t<a?0:Math.sin(t*38)*4),GY,k);
 if(t>a&&!ok)for(let i=0;i<4;i++)b+=G(M('puff'+i,()=>{S(56+i);return blob(0,0,40,i%2?C.b2:C.wh)}),x+[-70,60,-20,90][i]*(1+q*.6),GY-90-q*[190,150,220,110][i],Math.sin(q*Math.PI)*1.2);
 b+=G(guy(C.p2,0,ok?'happy':Math.floor(fz)%2?'sad':'flat'),262,GY,1.12);
 const hr=old>.72?C.wh:old>.38?'#ffb3c4':'';if(hr)b+=G(M('hair'+hr,()=>{S(57);return cr(-50,-368,100,31,hr,6,'s2')+(hr==C.wh?poly([[-46,-296],[-24,-286],[24,-286],[46,-296],[34,-248],[0,-232],[-34,-248]],hr,'s2'):'')}),262,GY,1.12)+(hr==C.wh?G(mouth(ok?'happy':'flat',-278,.8),262,GY,1.12):'');
 return b+G(M('yc',()=>{S(58);return cr(-170,-120,340,240,C.wh,5)+cr(-170,-120,340,62,C.tm,4,'s2')})+T(0,72,118,y,C.pl),302,625,on(t,F9+.2),Math.sin(t*22)*(ok?0:1.5))}
// 11. a line of chip makers, and only one shop
const QX=[498,592,686,780,874,960];
function now(t){const g=on(t,W('now',.63));
 let b=(g>0?G(M('lot',()=>`<path d="M-150 0V-400H150V0" fill="none" stroke="${C.b3}" stroke-width="9" stroke-dasharray="24 17"/><rect x="-175" y="-470" width="350" height="86" fill="none" stroke="${C.b3}" stroke-width="9" stroke-dasharray="24 17"/>`)+T(0,-205,210,'?',C.tm),755,GY,g):'');
 return b+G(office('ASML',C.mt,320,540),300,GY)+tag('chip makers',735,915,on(t,F10+.35,W('now',.4)),400,72,C.p2,C.wh)}
function queue(t){const k0=on(t,F10+.1,F11-.3);if(k0<=0)return'';let b='';const got=[W('now',.2),W('now',.42)];
 QX.forEach((x,i)=>{const h=i<2&&t>got[i]+.6,y=GY+52+(i%2)*14,m=h?'happy':t>W('now',.46)?'sad':'happy';b+=G(person(CC[[1,0,4,2,1,0][i]],i,m),x,y-Math.abs(Math.sin(t*5+i*1.3))*7*(h?0:1),k0*1.45);
  if(!h)b+=G(coin(i,30),x+4,y-215-Math.abs(Math.sin(t*5+i*1.3))*16,on(t,F10+.4+i*.07)*k0)});
 got.forEach((a,i)=>{const q=io(P(t,a,.6));if(t>a)b+=G(mach(1,()=>1,null),lp(300,QX[i]-(i?-6:6),q),lp(1180,GY-128+i*14,q)-Math.sin(q*Math.PI)*190,k0*lp(.1,.225,q))});return b}
// 12. the machine never gets to China
const cart=()=>M('cart',()=>{S(59);return cr(-128,-52,256,26,C.p2,3,'s2')+blob(-78,-22,24,C.pl)+blob(78,-22,24,C.pl)});
const gate=()=>M('gate',()=>{S(65);let b=cr(-36,-420,72,420,C.wh,4);for(let i=0;i<4;i++)b+=cr(-36,-410+i*104,72,52,C.tm,3,'');return b});
function china(t){const mv=io(P(t,W('china',.17),W('china',.42)-W('china',.17))),gt=W('china',.84),bk=io(P(t,gt+.35,.7)),x=lp(465,570,mv)-bk*70,bb=W('china',.44),nl=W('china',.7),q=P(t,gt,.22),turn=t>W('china',.64);
 let b=G(office('China',C.b3,190,430),836,GY)+G(guy(C.p2,2,t>bb?'o':'flat'),178,GY,.78,t>bb&&t<nl?Math.sin(t*14)*2:0)+G(guy(C.mt,0,t>gt?'flat':turn?'o':'happy'),302,GY,.78);
 b+=G(cart()+G(mach(1,()=>1,null),0,-50,.52),x,GY,.85);if(q>0)b+=G(gate(),708,GY-(1-q*q)*760+(t>gt+.2&&t<gt+.4?-8:0));
 b+=tag('U.S.',180,900,on(t,s('china')+.05),112,54,C.pl,C.wh)+tag('Netherlands',345,815,on(t,nl),250,46,C.tm,C.wh);
 const k=on(t,bb);return b+G(M('bub',()=>{S(66);return poly([[-300,-78],[298,-84],[304,74],[-110,78],[-196,150],[-190,78],[-302,72]],C.tm)+T(0,28,84,'security risk!',C.wh)}),398,625,k*.84,turn?Math.sin(t*12)*1.5:0)}
// 13. TSMC's chips reach Apple, but not Huawei
function tsmc(t){const st=W('tsmc',.19),wl=P(t,st,.2),us=on(t,s('tsmc')+.12);let b='';
 b+=G(iph(1,1),226,GY,1.08)+G(huw(0),872,GY,1.08*on(t,F12+.15));const hk=t<st+.15?1:1-P(t,st+.15,.4);
 if(hk>0)b+=G(chipB(50)+G(city(()=>1,28,0,C.wh),0,43,50/245),872,GY-157+(1-hk)*230*(1-hk),1.08*on(t,F12+.15),(1-hk)*70);
 b+=G(office('TSMC',C.p2,270,600),540,GY);
 for(let i=0;i<9;i++){const a=F12+.35+i*.62,q=P(t,a,.62);if(q>0&&q<1)b+=G(chip(40),lp(500,226,q),lp(1130,GY-157,q)-Math.sin(q*Math.PI)*50,Math.min(1,q*6,(1-q)*9))}
 for(let i=0;i<8;i++){const a=F12+.45+i*.62,q=P(t,a,a<st-.4?.62:.9);if(q<=0||q>=1)continue;if(a<st-.4)b+=G(chip(40),lp(580,872,q),lp(1130,GY-157,q)-Math.sin(q*Math.PI)*50,Math.min(1,q*6));else{const h=q<.45?q/.45:1,f=q<.45?0:(q-.45)/.55;b+=G(chip(40),lp(580,650,h)-f*26,lp(1130,1070,h)+f*f*150,Math.min(1,q*6,(1-q)*9),f*160)}}
 b+=G(M('uswall',()=>{S(67);return cr(-46,-420,92,420,C.tm,4)+G(T(0,38,108,'U.S.',C.wh),0,-210,1,-90)}),722,GY-(1-wl*wl)*380,us*.86);
 return b+tag('China',862,785,on(t,W('tsmc',.64)),180,60,C.wh,C.tm)}
// 14. the old pen, many turns, in China
function huawei(t){const a=F13+.35,per=.48,j=Math.floor((t-a)/per),n=Math.max(0,Math.min(8,j+1)),g=G4[((j%4)+4)%4],r=tr(g,t,a+j*per,per/2),d=W('huawei',.8);
 const qf=i=>{const m=G4.findIndex(g=>g.includes(i));if(j<0)return 0;return j>=4||m<j?1:m==j?r.of(i):0};
 let b=M('fac',()=>{S(68);return poly([[136,760],[136,640],[256,570],[256,640],[376,570],[376,640],[496,570],[496,640],[616,575],[616,1262],[136,1262]],C.b2)});
 b+=G(mach(0,qf,t>a?r:null,0,r.on),376,GY,.94)+tag('China',376,690,on(t,W('huawei',.36)),240,82,C.pl,C.gd);
 for(let i=0;i<n;i++){const q=P(t,a+i*per,.22);b+=G(card(),708+(rnd(i)-.5)*10,GY-i*43-(1-q*q)*330,.98)}
 const cq=io(P(t,d-.35,.5));return b+G(huw(cq>=1?1:0),868,GY,.9*on(t,F13+.25))+(cq>0&&cq<1?G(chipB(50),lp(376,868,cq),lp(1150,GY-130,cq)-Math.sin(cq*Math.PI)*260,.95):'')}
// 15. a race: 3 years between them
const runner=(l,c,t,go)=>{const a=go?Math.sin(t*22)*32:0;return[-1,1].map(d=>G(M('leg'+d,()=>{S(69);return cr(-11,0,22,74,C.pl,2,'')+cr(-11,62,42,16,C.pl,2,'')}),d*38,-78,1,a*d)).join('')+G(M('rn'+l,()=>{S(64);return pins(104)+cr(-104,-104,208,208,c,4)+T(0,62,54,l,C.wh)+[-1,1].map(d=>`<circle cx="${d*30}" cy="-40" r="11" fill="${C.wh}"/>`).join('')+`<path d="M-26 -12q26 22 52 0" stroke="${C.wh}" stroke-width="8" fill="none"/>`}),0,-182+(go?-Math.abs(Math.sin(t*11))*14:0))};
function behind(t){const a=s('behind')+.15,m=W('behind',.52),ax=lp(400,828,io(P(t,a,W('behind',.42)-a))),hx=lp(210,232,io(P(t,a,.5))),y=905;let b='';
 b+=G(runner('Apple',C.p2,t,t<W('behind',.42)&&t>a),ax,GY-2)+G(runner('Huawei',C.tm,t,t<m),hx,GY-2);
 const lk=P(t,W('behind',.42),.35);if(lk>0){b+=`<path d="M232 ${y}H${lp(232,828,lk)}" stroke="${C.pl}" stroke-width="10"/>`;for(let i=0;i<4;i++)b+=lk>=i/3?cr(232+i*198.6-6,y-30,12,60,C.pl,1,''):''}
 for(let i=0;i<3;i++)b+=tag('1 year',331+i*198.6,y,on(t,W('behind',.58)+i*.17),170,52,C.gd,C.pl);
 return b+G(M('firm',()=>{S(74);return cr(-300,-88,600,176,C.wh,6)+T(46,24,66,'research firm',C.pl)+`<circle cx="-222" cy="-10" r="36" fill="${C.mt}" stroke="${C.pl}" stroke-width="13"/><path d="M-196 18L-168 50" stroke="${C.pl}" stroke-width="18" stroke-linecap="round"/>`}),540,640,on(t,F14+.2),-1.5)}
// 16. the phones stand on ASML's machine. The old pen needs a pile of turns
function so(t){const a=W('so',.36),g=io(P(t,a-.1,.55)),k=lp(.92,.84,g),x=lp(540,318,g),top=GY-542*k,L1=loop(EI,t,F15+.4,.11,.35),r0=a+.45;
 let b=[-1,1,0].map((d,i)=>{const q=P(t,F15+.35+i*.2,.28);return q<=0?'':G(iph(),x+d*138*k,top+4-(1-q*q)*420,.72*k,d*5+Math.sin(t*4+d)*(1-g)*1.5)}).join('');
 b+=G(mach(1,L1.of,L1),x,GY,k*(1+.03*Math.sin(Math.PI*P(t,W('so',.26),.4))));
 const k2=on(t,a+.05),per=.52,j=Math.floor((t-r0)/per),r=tr(G4[((j%4)+4)%4],t,r0+j*per,per/2),qf=i=>{const m=G4.findIndex(g=>g.includes(i));return j<0?0:j>=4||m<j?1:m==j?r.of(i):0};
 if(k2>0){b+=G(mach(0,qf,j>=0?r:null,0,r.on),750,GY,.84*k2);for(let i=0;i<Math.min(6,j+1);i++){const q=P(t,r0+i*per,.22);b+=G(card(),750+(rnd(i)-.5)*12,GY-542*.84-i*42-(1-q*q)*200,1,(rnd(i+5)-.5)*3)}}
 return b}
const sides=t=>t<F15?'':tag('few turns',318,1318,on(t,W('so',.84),s('close')-.35),320,68,C.mt,C.pl)+tag('many turns',750,1318,on(t,W('so',.84)+.3,s('close')-.35),330,66,C.tm,C.wh);
film({sign:'CHIPS',signW:520,cut:[C.wh,C.gd,C.pl],front,room:()=>roomBox(C.pl,C.tm),hookY:1252,
 hook:t=>G(phone('iPhone',C.b3)+G(chip(50),0,-145),-140,-250,1.22,-13)+G(phone('iPhone',C.b2)+G(chip(50),0,-145),140,-250,1.22,13)+G(phone('iPhone',C.p2)+G(chip(50),0,-145),0,-245,1.48)+G(windmill(t),0,0,1.25),
 body:t=>near(t,F0-.6,F1,()=>tiny(t))+near(t,F1,F2,()=>draw1(t))+near(t,F2,F3,()=>nail(t))+near(t,F3,F4,()=>penS(t))+near(t,F4,F5,()=>price(t))+near(t,F5,F6,()=>turnsS(t))+near(t,F6,F7,()=>four(t))+near(t,F7,F8,()=>other(t))+near(t,F8,F9,()=>tin(t))+near(t,F9,F10,()=>years(t))+near(t,F10,F11,()=>now(t))+near(t,F11,F12,()=>china(t))+near(t,F12,F13,()=>tsmc(t))+near(t,F13,F14,()=>huawei(t))+near(t,F14,F15,()=>behind(t))+near(t,F15,1e4,()=>so(t)),
 over:t=>queue(t)+sides(t),
 foot:[[0],[s('nail')-.1,'A made-up example.'],[s('pen')-.1,'Extreme ultraviolet light (EUV), used in mass production.'],[s('price')-.1,'Our math for 2025: €11.6 billion in sales, from 48 machines.'],[s('few')-.1,'A made-up example. The real machines use light, not ink.'],[s('turns')-.1],[s('four')-.1,'A chip expert’s rule of thumb.'],[s('else')-.1],[s('years')-.1,'ASML began building its first test machine in 2001. The first phones','with these chips came out in 2019. Nikon and Canon tried too, but quit.'],[s('now')-.1,'ASML said in October 2026 it can’t fully meet demand in 2027 and 2028.'],[s('china')-.1,'None was ever sold to a customer in China. ASML can still sell China','some older machines.'],[s('tsmc')-.1,'U.S. rules, 2020. The U.S. said it was for national security.'],[s('huawei')-.1,'Based on outside experts. They say a company called SMIC makes them.','Huawei hasn’t confirmed it.'],[s('behind')-.1,'Bernstein, September 2026. It said the gap was about 4 years before.'],[s('so')-.1,'China is testing its own machine, but hasn’t shown working chips.']]});

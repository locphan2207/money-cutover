// Mint is Blockbuster, the plum tag with gold letters is always the late fee, and the tomato case with the star is always the same movie.
const star=(r,c=C.wh)=>poly([...Array(10).keys()].map(i=>{const a=(i*36-90)/57.3,q=i%2?r*.45:r;return[Math.cos(a)*q,Math.sin(a)*q]}),c,'');
// a movie case, 120 by 168, standing on 0,0. Kind 0 is "the" movie
const mov=(i=0)=>M('mov'+i%5,()=>{S(20+i%5);const k=i%5,c=[C.tm,C.p2,C.b2,C.mt,C.pl][k];return cr(-60,-168,120,168,c,3,'s2')+(k==0?G(star(44),0,-100):k==1?blob(0,-100,36,C.b2,''):k==2?poly([[-40,-62],[0,-138],[40,-62]],C.pl,''):k==3?poly([[-24,-138],[-24,-62],[38,-100]],C.pl,''):blob(-8,-104,34,C.mt,'')+blob(16,-86,20,C.wh,''))+cr(-60,-36,120,18,k==4||k==1?C.b2:C.pl,2,'')});
const lateTag=()=>M('ltag',()=>{S(31);return cr(-160,-52,320,104,C.pl,5,'s2')+T(0,23,66,'LATE FEE',C.gd)});
const cross=(q)=>q<=0?'':`<path d="M-150 -62L${lp(-150,150,cl(q*2))} ${lp(-62,62,cl(q*2))}${q>.5?`M150 -62L${lp(150,-150,q*2-1)} ${lp(-62,62,q*2-1)}`:''}" stroke="${C.tm}" stroke-width="24" stroke-linecap="round" filter="url(#s2)"/>`;
// shelves, 380 wide and 560 tall, 3 by 3. f(i) gives the case in each slot, or -1 for an empty one
const rack=()=>M('rack',()=>{S(35);let b=cr(-190,-560,380,560,'#c98d5e',5);for(let r=0;r<3;r++)b+=cr(-172,-540+r*180,344,160,C.pl,3,'');return b});
const slot=i=>[(i%3-1)*114,-384+Math.floor(i/3)*180];
const shelf=f=>{let b=rack();for(let i=0;i<9;i++){const k=f(i);if(k>=0)b+=G(mov(k),...slot(i),.84)}return b};
const desk=(w=400)=>M('desk'+w,()=>{S(36);let b=cr(-w/2,-196,w,200,C.p2,6);for(let i=0;i<4;i++)b+=cr(-w/2+18+i*(w-24)/4,-150,(w-24)/4-14,130,C.pl,4,'');return b+cr(-w/2-18,-216,w+36,42,C.pl,5)});
const me=m=>guy(C.p2,1,m),clerk=m=>guy(C.mt,0,m,C.tm,1);
const board=(w,h)=>M('bd'+w+h,()=>{S(70);return cr(-w/2,-h/2,w,h,C.pl,7)});
const mini=(c,i)=>M('mini'+c+i,()=>{S(110+i);let b=cr(-70,-190,140,190,c,4,'s2')+cr(-24,-70,48,72,c==C.p2?C.b2:C.pl,3,'');for(let k=0;k<5;k++)b+=cr(-78+k*31.5,-206,31,42,k%2?C.wh:C.tm,2,'');return b});
const bub=(l,d)=>M('bub'+l+d,()=>{S(120+l.length+d);const w=l.length*33+54;return poly([[d*20-24,30],[d*20+26,30],[d*62,104]],C.tm,'s2')+cr(-w/2,-52,w,104,C.tm,6,'s2')+T(0,21,60,l,C.wh)});
const env=()=>M('env',()=>{S(130);return cr(-75,-48,150,96,C.b2,4,'s2')+poly([[-73,-46],[73,-46],[0,18]],C.b3,'s2')+G(star(17,C.wh),0,-16)});
const disc=()=>M('disc',()=>{S(131);return blob(0,0,40,C.tm)+G(star(24,C.wh),0,0)+`<circle r="7" fill="${C.tm}"/>`});
const box=()=>M('mbox',()=>{S(132);return cr(-14,-170,28,172,'#c98d5e',3,'s2')+cr(-85,-290,170,130,C.pl,6)+cr(-62,-262,124,22,C.wh,2,'')+cr(74,-340,16,90,C.tm,2,'s2')+cr(74,-344,50,34,C.tm,3,'s2')});
const ball=()=>M('ball',()=>{S(133);return blob(0,0,66,C.pl)+T(0,16,46,'debt',C.wh)});
const links=(x0,y0,x1,y1)=>[0,1,2,3].map(i=>`<ellipse cx="${lp(x0,x1,(i+.5)/4)}" cy="${lp(y0,y1,(i+.5)/4)}" rx="15" ry="9" fill="none" stroke="${C.p2}" stroke-width="7" transform="rotate(${Math.atan2(y1-y0,x1-x0)*57.3+(i%2?20:-20)} ${lp(x0,x1,(i+.5)/4)} ${lp(y0,y1,(i+.5)/4)})"/>`).join('');
const cobweb=()=>M('cobweb',()=>{const R=[[-190,6],[-172,62],[-128,112],[-66,146],[-6,160]];let b='';R.forEach(p=>b+=`<path d="M0 0L${p[0]} ${p[1]}"/>`);[.3,.52,.74,.94].forEach(k=>b+=`<path d="M${R.map(p=>`${p[0]*k} ${p[1]*k}`).join('L')}"/>`);return`<g stroke="${C.p2}" stroke-width="4" fill="none" stroke-linecap="round">${b}</g>`});
const front=d=>{S(40);let b=poly(flat(d,zig()),C.mt);S(41);const x=d<0?96:662;b+=cr(x,500,322,390,C.wh,5,'s2')+cr(x+16,516,290,358,C.pl,4,'');
 for(let i=0;i<4;i++)b+=G(mov([1,2,2,1][i]+(i==3&&d>0?1:0)),x+90+(i%2)*142,686+Math.floor(i/2)*174,.86);
 return b+(d<0?cr(396,930,138,330,C.tm,4,'s2')+cr(502,1080,14,70,C.gd,2,''):cr(547,930,138,330,C.tm,4,'s2')+cr(566,1080,14,70,C.gd,2,''))};
// the hook: the movie, half out of its case, with the late fee stuck on it
const tape=()=>M('tape',()=>{S(24);return cr(-250,-900,500,420,C.pl,6)+cr(-190,-850,380,130,C.b2,4,'')+cr(-150,-820,300,16,C.wh,2,'')+cr(-150,-784,220,16,C.wh,2,'')+blob(-120,-625,66,C.wh)+blob(120,-625,66,C.wh)+blob(-120,-625,30,C.pl,'')+blob(120,-625,30,C.pl,'')});
const hook=()=>M('hookv',()=>{S(25);return tape()+cr(-285,-700,570,700,C.tm,8)+G(star(170),0,-440)+cr(-285,-108,570,64,C.pl,4,'')+G(cr(-250,-88,500,176,C.pl,7)+T(0,-8,82,'LATE FEE',C.gd)+T(0,68,76,'$ ?',C.wh),70,-215,1.08,-7)}),hookBig=()=>G(hook(),0,0,.86);
const X=(p,d=.2)=>e(p)+d; // a new scene starts just after the last word of the line before it
const F0=s('rent')-1,F1=X('late'),F2=X('total'),F3=X('without',.32),F4=X('hate'),F5=X('netflix'),F6=X('stop'),F7=X('gave'),F8=X('week'),F9=X('more',.3),F10=X('house'),F11=X('buy'),F12=X('owners'),F13=X('again',.3),F14=X('loan'),F15=X('bust',.35),F16=X('so');
const hop=(t,m)=>m?Math.abs(Math.sin(t*14))*22:0,arc=(q,a,b,h)=>[lp(a[0],b[0],q),lp(a[1],b[1],q)-Math.sin(q*Math.PI)*h];
const bump=(t,a,k=.12)=>1+k*Math.sin(P(t,a,.3)*Math.PI);
// 1. rent a movie, bring it back late, pay
const TK=W('rent',.45),BACK=W('late',.12),FEE=W('late',.62);
function rent(t){const d=at3(t,[[0,['due','FRI']],[W('late',.1),['late','SAT']],[W('late',.3),['late','SUN']]])[1];
 return G(shelf(i=>i==4?(t<TK?0:-1):[1,2,3,4,0,3,1,4,2][i]),330,GY)+G(clerk(t>FEE+.7?'happy':t>s('late')?'flat':'happy'),680,GY,1.08,Math.sin(t*3))+G(desk(400),730,GY)
 +G(calendar(...d),730,620,on(t,s('late')-.25)*.72*bump(t,W('late',.1))*bump(t,W('late',.3)),Math.sin(t*5)*2)+fly(t,W('rent',.72),2,.14,.5,[750,1050],[590,1040],36)+fly(t,FEE+.25,7,.1,.5,[750,1050],[590,1040],36)}
function renter(t){const a=s('rent')-.55,o=e('rent')-.05,q=out(P(t,a,.8)),r=io(P(t,o,.6)),b=io(P(t,BACK,.85)),x=lp(1230,860,q)+r*(1-b)*370,m=(t<a+.75&&t>a)||(r>0&&r<1)||(b>0&&b<1),y=GY+66-hop(t,m);
 const k=P(t,TK,.45),[hx,hy]=arc(k,[330,1078],[x-88,y-120],180);
 return G(me(t>FEE?'sad':t>BACK?'o':'happy'),x,y,1.12,m?Math.sin(t*14)*4:0)+(k>0?G(mov(0),k<1?hx:x-88,k<1?hy:y-105,lp(.84,1.1,k),m?Math.sin(t*14)*5:-4):'')+G(lateTag(),x-88,y-195,(t>FEE?lp(1.25,.78,P(t,FEE,.16)):0),-9)}
// 2. 100 coins are all the money, 16 of them are late fees
function hundred(t){const m=W('total',.42),g=P(t,m,.65);
 return G(board(480,480),358,790,1,-1)+G(board(236,236),790,806,back(P(t,m-.1,.4)),1)+pile(t,F1+.25,100,10,46,21,(i,c,w)=>{const x0=358+(c-4.5)*46,y0=790+(w-4.5)*46,l=c>5&&w>5,q=l?io(cl(g*1.3-rnd(i)*.3)):0;return[lp(x0,790+(c-7.5)*50,q)-(c-4.5)*46,lp(y0,806+(w-7.5)*50,q)-Math.sin(q*Math.PI)*90-(w-4.5)*46,lp(1,1.08,q)]})
 +G(lateTag(),790,612,on(t,m+.3)*.95,3)+tag('2000',358,1092,on(t,s('total')+.15),220,72,C.wh,C.pl)+tag('almost $800 million',540,1190,on(t,W('total',.68)),700,76,C.tm,C.wh)}
// 3. late fees hold the store up. 1 unit = $1 million: 76 lost with them, 796 of late fees under the floor
const OUT=W('without',.26),FALL=OUT+.42,CB=X('without',.08);
function pit(t){const g=io(P(t,F2+.3,.6))*(1-io(P(t,CB,.35)));if(g<=0)return'';const q=P(t,OUT,.4),u=P(t,FALL,.42),r=t>FALL+.42?Math.sin((t-FALL-.42)*30)*Math.exp(-(t-FALL-.42)*6)*6:0,y=GY+lp(76,872,u*u)*g;
 const st=M('stk',()=>{let b='';for(let i=0;i<20;i++){S(300+i);b+=cr(-125+jt(6),GY+76+i*39.8,250,41,i%2?C.gd:C.g2,4,i%3?'':'s2')}return b});
 return G(M('pitb',()=>{S(37);return cr(-205,GY-3,410,890,C.p2,5,'')+cr(-185,GY-4,370,876,C.pl,3,'')}),540,GY*(1-g),1,0,g)
 +(q<1?`<clipPath id="pitc"><rect x="355" y="${GY}" width="370" height="${872*g}"/></clipPath><g clip-path="url(#pitc)">${G(st+G(lateTag(),0,GY+440,.74,-90),540,q*q*1000)}</g>`:'')+(t<CB+.3?G(office('Blockbuster',C.mt,300,250),540,y,1-io(P(t,CB,.3)),r+(t>OUT&&t<FALL?Math.sin(t*40)*2:0)):'')}
// 4. everyone complains about the same thing
const BUB=[[300,552,1],[772,560,-1],[538,672,1],[288,800,1],[794,806,-1]];
const hate=t=>G(clerk(t>W('hate',.4)?'sad':'o'),540,GY,1.3,Math.sin(t*(t>W('hate',.4)?22:3))*1.4)+BUB.map(([x,y,d],i)=>G(bub('late fees!',d),x,y,on(t,W('hate',.08)+i*.36)*[.8,.78,.8,.76,.78][i],Math.sin(t*7+i*2)*3)).join('');
const angry=t=>[...Array(9).keys()].sort((a,b)=>a%2-b%2).map(i=>G(person([C.p2,C.gd,C.tm,C.b2,C.pl][i%5],i,'sad'),130+i*103,GY+48+(i%2)*46-Math.abs(Math.sin(t*9+i*1.7))*14,on(t,F3+.15+i*.05,F4-.25)*1.42,Math.sin(t*9+i)*4)).join('');
// 5. Netflix sends movies by mail
const M5=[W('netflix',.12),W('netflix',.3),W('netflix',.48)],NO=W('netflix',.72);
function mail(t){const got=t>M5[0]+1;let b=G(office('Netflix',C.tm,300,390),292,GY)+G(box(),590,GY,1.05*bump(t,M5[0]+.65,.08)*bump(t,M5[1]+.65,.08))+G(me(got?'happy':'flat'),826,GY,1.2,Math.sin(t*3)*1.5);
 M5.forEach((a,i)=>{const q=P(t,a,.7);if(q>0&&q<1){const[x,y]=arc(q,[310,960],[590,1010],250);b+=G(env(),x,y,lp(.7,1.1,Math.sin(q*Math.PI)),q*40-20)}});
 const d=P(t,M5[0]+.75,.4),[x,y]=arc(d,[600,1010],[735,1100],120);return b+(d>0?G(disc(),x,y,1.25*Math.min(1,d*3),d*360):'')+G(lateTag()+cross(P(t,NO+.15,.35)),560,625,on(t,NO-.15)*1.45,-3)}
// 6. ten stores, nine of them run by Blockbuster. Nine tags fall off
const DROP=i=>W('stop',.5)+i*.085;
function ten(t){let b=tag('2005',540,570,on(t,W('stop',.1)),300,120,C.tm,C.wh),z='';for(let i=0;i<10;i++){const x=204+(i%5)*168,y=i<5?890:1246;b+=G(mini(i==9?C.p2:C.mt,i),x,y,1.12*on(t,F5+.2+i*.04));const f=i<9?Math.max(0,t-DROP(i)):0,yy=y-125-190*f+1500*f*f;if(yy<1500)z+=G(lateTag(),x+(i%5-2)*60*f,yy,on(t,F5+.45+i*.04)*.475,-4+(i%2?1:-1)*f*170)}return b+z}
// 7. 1 coin = $10 million. 80, then 62, then 9
const L1=W('gave',.16),L2=W('gave',.62);
function less(t){const v=at3(t,[[0,['2000','$796 million']],[L1+.18,['2004','$622 million']],[L2+.18,['2005','$90 million']]])[1],q=flip(t,L1)*flip(t,L2),z=on(t,F6+.3);
 return G(tag(v[0],0,0,1,250,100,C.tm,C.wh),330,560,z*q,0,z)+G(lateTag(),690,560,on(t,F6+.35)*1.08,2)+G(board(600,478),540,868)+pile(t,F6+.2,80,10,54,24,(i,c,w)=>{let x=540,y=868,k=1;const a=i>=62?L1:i>=9?L2:0;if(a){const u=t-a-rnd(i+2)*.6;if(u>0){x+=(rnd(i+7)-.5)*500*u;y+=-300*u+1700*u*u;if(y+(w-3.5)*54>GY+30)k=0}}return[x,y,k]})
 +G(tag(v[1],0,0,1,520,84,C.wh,C.tm),540,1180,z*q,0,z)+tag('gave up over',540,850,on(t,W('gave',.7)),0,62,C.tm,C.wh)+tag('$500 million',540,945,on(t,W('gave',.78)),0,84,C.tm,C.wh)}
// 8. a free week, then you pay for the movie, or bring it back
const CH=W('week',.41),RT=W('week',.8);
function week(t){const c0=W('week',.25),n=t<W('week',.08)?0:Math.max(0,7-Math.max(0,Math.floor((t-c0)/.09))),free=t>=W('week',.08);const q=P(t,RT,.55),[x,y]=arc(q,[372,1130],[640,1042],120);
 return G(me(t>RT+.3?'flat':t>CH?'o':'happy'),290,GY,1.12,t>CH&&t<CH+.7?Math.sin(t*30)*2:0)+G(clerk('happy'),815,GY,1.05,Math.sin(t*3))+G(desk(380),752,GY)+G(mov(0),x,y,lp(1.1,.95,q),-4+q*364)
 +G(calendar(...(free?n?['days','+'+n]:['week','over']:['due','FRI'])),540,628,.7*on(t,F7+.2)*bump(t,W('week',.08)),Math.sin(t*4)*1.5)
 +fly(t,CH+.05,14,.13,.6,[400,1060],[730,1030],50)+fly(t,RT+.5,9,.09,.55,[720,1030],[370,1050],50)+tag('free week',530,808,on(t,W('week',.13),c0+.3),0,62,C.mt,C.pl)
 +G(tag(t>RT+.18?'$1.25 fee':'pay for the movie',0,0,1,360,60,C.tm,C.wh),595,808,on(t,CH)*flip(t,RT),0,on(t,CH))}
// 9. ten people rent, now eleven do
const more=t=>[335,745].map((x,k)=>G(shelf(i=>{const n=ORD.indexOf(k*9+i);return n>=0&&n<11&&t>PICK(n)?-1:(i*3+k*2+1)%5}),x,GY)).join('')+tag('10% more',540,590,on(t,PICK(10)-.05)*bump(t,PICK(10)+.3),420,104,C.tm,C.wh);
const ORD=[0,1,3,4,2,5,9,10,12,11,14],PICK=n=>n<10?F8+.4+n*.075:W('more',.62);
function renters(t){let b='';const q=io(P(t,PICK(10)-.1,.35));for(let n=0;n<11;n++){const x=lp(540+(n-4.5)*92,540+(n-5)*86,q),y=GY+58+(n%2)*34,k=on(t,n<10?F8+.05+n*.03:PICK(10)-.1,F9-.25),j=ORD[n],[sx,sy]=slot(j%9),r=P(t,PICK(n),.35),[cx,cy]=arc(r,[(j<9?335:745)+sx,GY+sy],[x,y-160],120);if(k<=0)continue;
  b+=G(person([C.p2,C.gd,C.tm,C.b2,C.pl][n%5],n),x,y-Math.abs(Math.sin(t*8+n))*9,1.3*k,Math.sin(t*8+n)*3)+(r>0?G(mov(((j%9)*3+(j<9?0:2)+1)%5),cx,cy-(r>=1?Math.abs(Math.sin(t*8+n))*9:0),lp(.84,.52,r)*k,Math.sin(t*6+n)*5):'')}return b}
// 10. the movie stays at your place, so the shelf is empty for the next person
const home=()=>M('home',()=>{S(142);return poly([[-248,-450],[0,-650],[248,-452]],C.pl)+cr(-215,-460,430,462,C.b2,5)+cr(-185,-430,370,432,C.wh,4,'')+cr(-150,-190,250,190,C.mt,6,'s2')});
const sofa=()=>M('sofa',()=>{S(143);return cr(-130,-74,215,76,'#7cc7b1',5,'s2')+cr(-172,-126,54,128,'#7cc7b1',5,'s2')+cr(74,-126,54,128,'#7cc7b1',5,'s2')});
function house(t){const D=['FRI','SAT','SUN','MON','TUE','WED'],a=W('house',.22),n=Math.max(0,Math.min(5,Math.floor((t-a)/.27)+1)),w=out(P(t,W('house',.42),.8)),nx=W('house',.66);
 return G(home()+G(me('happy'),-24,20,.86,Math.sin(t*2)*1.5)+sofa()+G(mov(0),-22,-66,.72)+G(calendar('out',t<a?D[0]:D[n]),112,-335,.44*(t>a&&n<5?1+.1*Math.abs(Math.sin((t-a)/.27*Math.PI)):1))+(w>0?`<clipPath id="cwb"><circle cx="0" cy="0" r="${200*w}"/></clipPath>`+G(`<g clip-path="url(#cwb)">${cobweb()}</g>`,58,-186,.8):''),350,GY)
 +G(shelf(()=>-1),778,GY,.92)+tag('all out',778,690,on(t,W('house',.6)),240,64,C.tm,C.wh)}
const nextOne=t=>{const a=W('house',.6),q=out(P(t,a,.7)),k=1-io(P(t,F10-.25,.28));return q<=0||k<=0?'':G(guy(C.gd,0,t>a+.75?'sad':'flat'),lp(1230,800,q),GY+62-hop(t,q<.97),1.05*k,q<.97?Math.sin(t*14)*4:0)};
// 11. coins buy new movies while the late fee stream stops
const BY=i=>W('buy',.22)+i*.13,CUT=W('buy',.7);
function buy(t){let spent=0;for(let i=0;i<9;i++)if(t>BY(i))spent+=3;let b=G(rack(),330,GY)+G(board(320,370),768,952)+pile(t,F10+.25,30,5,56,25,(i,c,w)=>[768,952,i>=30-spent?0:1]);
 b+=tag('rentals',668,570,on(t,F10+.3),180,46,C.mt,C.pl);const f=Math.max(0,t-CUT),y=670-200*f+1500*f*f;b+=G(lateTag(),836+f*60,y,y>GY+60?0:on(t,F10+.4)*.62,f*120);
 for(let k=0;k<5;k++)b+=fly(t,F10+.5+k*.62,1,.1,.5,[668,610],[715,830],-10,24)+(F10+.7+k*.4<CUT-.3?fly(t,F10+.6+k*.36,1,.1,.45,[850,710],[820,830],-10,24):'');
 for(let i=0;i<9;i++){const a=BY(i),[sx,sy]=slot(i);b+=fly(t,a,3,.05,.4,[700,960],[330+sx,GY+sy-70],120,22);const q=P(t,a+.3,.22);if(q>0)b+=G(mov([1,0,2,3,4,1,2,0,3][i]),330+sx,GY+sy-(1-q)*60,.84*back(q))}return b}
// 12. another owner puts the late fee back, because the shelf keeps emptying
const HANG=W('owners',.44),TKO=i=>W('owners',.04)+i*.12;
function owner(t){const sw=t>HANG?Math.sin((t-HANG)*9)*Math.exp(-(t-HANG)*1.6)*9:0;return G(guy(C.pl,2,t<W('owners',.12)?'flat':t>HANG&&t<W('owners',.62)?'flat':'sad','',1),272,GY,1.25,Math.sin(t*3))+tag('other owner',285,1215,on(t,F11+.3),300,52,C.p2,C.wh)
 +G(shelf(i=>t<TKO(i)?[0,2,1,3,0,2,4,1,3][i]:-1),735,GY,1.02)+[0,1,2,3,4,5,6,7,8].map(i=>{const[x,y]=slot(i);return tag('out',735+x*1.02,GY+y*1.02-62,on(t,W('owners',.76)+i*.07),84,42,C.b2,C.pl)}).join('')
 +tag('popular movies',728,632,on(t,W('owners',.7)),0,50,C.tm,C.wh)+(t>HANG-.3?G(`<path d="M-120 -52L0 -120L120 -52" stroke="${C.p2}" stroke-width="7" fill="none"/>`+lateTag(),322,680,lp(1.7,1.12,P(t,HANG-.12,.14))*(t>HANG-.12?1:0),sw):'')}
function takers(t){let b='';for(let i=0;i<9;i++){const x=600+(i%3)*135,o=TKO(8)+.35+(i%3)*.12,g=io(P(t,o,.8)),r=P(t,TKO(i),.35);if(i<3){const k=on(t,F11+.2+i*.06);if(g<1&&k>0)b+=G(person([C.gd,C.tm,C.b2][i],i),x+g*620,GY+66-hop(t,g>0),1.5*k,g>0?Math.sin(t*14)*6:0)}
  if(r>0&&g<1){const[sx,sy]=slot(i),n=Math.floor(i/3),[cx,cy]=arc(r,[735+sx*1.02,GY+sy*1.02],[x+g*620+(n-1)*34,GY-108-hop(t,g>0)],90);b+=G(mov([0,2,1,3,0,2,4,1,3][i]),cx,cy,lp(.85,.55,r),(n-1)*12)}}
 return b}
// 13. ten days, a dollar each
const DAY=i=>W('again',.42)+i*.17;
function daily(t){let n=1;for(let i=1;i<10;i++)if(t>DAY(i))n=i+1;const h=[0,1,2,3,4,5,6,7,8,9].filter(i=>t>DAY(i)+.45).length;
 let b=G(me(t>DAY(2)?'sad':'flat'),225,GY,1.15,Math.sin(t*3))+G(mov(0),312,1150,1.05,-4)+G(office('Blockbuster',C.mt,260,330),800,GY)+tag('2010',275,556,on(t,s('again')-.05),240,90,C.tm,C.wh)+G(calendar('day',n),500,772,on(t,W('again',.25))*.7*(t>DAY(0)&&n<10?1+.05*Math.abs(Math.sin((t-DAY(0))/.17*Math.PI)):1),Math.sin(t*5))+tag('$1 a day',735,558,on(t,DAY(0)),0,78,C.wh,C.tm);
 for(let i=0;i<10;i++){const q=P(t,DAY(i),.5);if(q>0&&q<1){const[x,y]=arc(q,[380,1070],[690,1030],60);b+=G(coin(i,38)+T(0,14,40,'$1',C.pl),x,y,Math.min(1,q*6))}else if(q>=1)b+=G(coin(i,27),688+(i%5)*56,848-Math.floor(i/5)*50,back(P(t,DAY(i)+.5,.2)))}return b}
// 14. money goes from the lenders to Blockbuster and straight on to the shareholders. The debt stays
const chained=(t,x,y=0)=>(y<-9?'':links(x-10,GY+8,x+58,GY+50))+G(ball(),x+118,GY+62+y,1.04);
const BR=W('loan',.46),SH=W('loan',.72);
function loan(t){const l=on(t,W('loan',.36)),h=on(t,SH-.15);return G(office('Blockbuster',C.mt,270,330),502,GY,1,t>s('loan')+.6&&t<s('loan')+1.1?Math.sin(t*40)*1:0)+G(calendar('year','2004'),775,630,on(t,W('loan',.26))*.68)
 +G(office('lenders',C.p2,180,250),226,GY,l)+tag('over $900 million',362,610,on(t,W('loan',.52),SH+.1),0,54,C.tm,C.wh)+fly(t,BR,19,.075,.6,[226,960],[480,930],170)+fly(t,SH,18,.085,.6,[530,930],[838,1050],170)
 +[0,1,2].map(i=>G(person([C.gd,C.b2,C.pl][i],i),768+i*72,GY-(t>SH+.6?Math.abs(Math.sin(t*9+i*2))*16:0),h*1.75)).join('')+tag('shareholders',806,975,h,0,42,C.pl,C.wh)}
const debt1=t=>{const a=W('loan',.12),q=P(t,a,.22),k=1-io(P(t,F14-.25,.25));return t<a||k<=0?'':G(chained(t,395,-(1-q*q)*520),0,0,1)};
// 15. customers walk to Netflix, then the store tips over
const GO=i=>W('bust',.27)+i*.12,FI=W('bust',.6),BK=W('bust',.9);
function bust(t){const r=back(P(t,BK,.35));return G(office('Blockbuster',C.mt,330,400),318,GY,1,-r*5,1-r*.12)+G(office('Netflix',C.tm,260,330),800,GY,bump(t,GO(5)+.5,.04))+tag('owes almost $1 billion',490,560,on(t,W('bust',.05),FI-.1),0,62,C.pl,C.gd)
 +G(calendar('SEPT','2010'),556,640,on(t,FI)*.72)+(t>BK-.12?G(M('bkr',()=>{S(145);return cr(-235,-64,470,128,C.tm,7)+T(0,28,80,'BANKRUPT',C.wh)}),352,1010,lp(1.5,.9,P(t,BK-.12,.15)),-8):'')}
function leavers(t){const k=1-io(P(t,F15-.25,.25));if(k<=0||t<F14)return'';let b=G(chained(t,350),0,0,1);if(k<1)b='';for(let i=0;i<9;i++){const q=io(P(t,GO(i),1.35)),x=lp(120+(i%5)*62+(i>4?25:0),640+(i%5)*66+(i>4?25:0),q),m=q>0&&q<1;b+=G(person([C.p2,C.gd,C.b2,C.pl,C.wh][i%5],i,q>.5?'happy':'sad'),x,GY+22+(i>4?44:0)-hop(t+i,m),1.25*on(t,F14+.2+i*.04)*k,m?Math.sin(t*14+i)*7:0)}return b}
// 16. the answer: a pile of money, and a movie back in its place
const HM=W('so',.3),SF=W('so',.7),NX=W('so',.86);
function worth(t){const q=P(t,SF,.45),[sx,sy]=slot(4),[x,y]=arc(q,[540,1240],[752+sx,GY+sy],420);return G(board(400,410),328,852,1,-1)+G(lateTag(),328,574,on(t,F15+.25)*1.12*bump(t,s('so')+.4),-2)+pile(t,HM,62,8,46,21,()=>[328,852,1])+tag('hundreds of millions',328,1112,on(t,W('so',.4)),0,44,C.wh,C.tm)+tag('of dollars a year',328,1182,on(t,W('so',.5)),0,44,C.wh,C.tm)
 +G(shelf(i=>i==4?-1:[1,2,3,4,0,3,1,4,2][i]),752,GY,1)+(q>0?G(mov(0),x,y,lp(1.1,.84,q)*bump(t,SF+.45,.2),(1-q)*-200):'')}
const taker=t=>{const q=out(P(t,NX-.25,.6)),k=1-io(P(t,F16-.25,.25));return q<=0||k<=0?'':G(guy(C.gd,0,'happy'),lp(1230,860,q),GY+66-hop(t,q<.97),.98*k)+tag('next person',800,GY+30,back(P(t,NX+.3,.3))*k,0,40,C.pl,C.wh)};
// 17. a tug of war over the late fee
function tug(t){const u=W('end',.62),x=-60*io(P(t,W('end',.12),.9))+120*io(P(t,u,.9))+Math.sin(t*11)*7,hand=(X,k)=>M('hand'+k,()=>{S(160+k);return blob(0,0,25,SK[k])}).replace(/^/,`<g transform="translate(${(X+x*.45).toFixed(1)} 1062)">`)+'</g>';
 return G(clerk(t>u?'o':'sad'),282+x*.45,GY,1.2,-10+Math.sin(t*11)*2)+[1,0].map(i=>G(guy([C.p2,C.gd][i],i+1,'sad'),742+i*92+x*.45,GY,1.1,9+Math.sin(t*11+i)*2)).join('')+`<path d="M${225+x*.45} 1062L${880+x*.45} 1062" stroke="#c98d5e" stroke-width="20" stroke-linecap="round" filter="url(#s2)"/>`+hand(262,0)+hand(330,0)+hand(728,1)+hand(792,1)+hand(858,2)
 +G(lateTag(),518+x*.8,1062,.76,Math.sin(t*11)*3)+tag('Blockbuster',318,670,on(t,F16+.35),0,62,C.mt,C.pl)+tag('customers',770,670,on(t,u-.1),0,62,C.tm,C.wh)}
const SC=[[F0,F1,rent],[F1,F2,hundred],[F2,F3,()=>[238,842].map((x,k)=>G(shelf(i=>(i*2+k+1)%5),x,GY,.58)).join('')],[F3,F4,hate],[F4,F5,mail],[F5,F6,ten],[F6,F7,less],[F7,F8,week],[F8,F9,more],[F9,F10,house],[F10,F11,buy],[F11,F12,owner],[F12,F13,daily],[F13,F14,loan],[F14,F15,bust],[F15,F16,worth],[F16,1e4,tug]];
const V=[[F0,F1,renter],[F2,F3,pit],[F3,F4,angry],[F8,F9,renters],[F9,F10,nextOne],[F11,F12,takers],[F13,F14,debt1],[F14,F15,leavers],[F15,F16,taker]];
film({sign:'VIDEOS',signW:600,front,cut:[C.pl,C.gd,C.wh],room:()=>roomBox(C.pl,C.p2),hook:hookBig,hookY:1262,
 cam:[[0,540,GY,1],[F2,540,GY,1],[F2+.75,540,640,.62],[CB,540,640,.62],[CB+.5,540,GY,1],[99,540,GY,1]],
 body:t=>SC.map(([a,b,f])=>t>a-.05&&t<b+.1?set(t,a,b-.25,()=>f(t)):'').join(''),
 over:t=>V.map(([a,b,f])=>t>a-.7&&t<b+.1?f(t):'').join(''),
 ui:t=>{const k=1-io(P(t,CB-.05,.2));return t<F2||k<=0?'':tag('lost $76 million',830,640+38*.62+6,on(t,F2+.75)*k,0,48,C.wh,C.pl)+(t>FALL+.4?G(M('arr',()=>{S(147);return cr(-9,-215,18,380,C.wh,2,'s2')+poly([[-34,150],[34,150],[0,212]],C.wh,'s2')}),686,945,k,0,k*out(P(t,FALL+.4,.3))):'')+tag('hundreds of',886,900,on(t,W('without',.62))*k,0,56,C.tm,C.wh)+tag('millions more',886,976,on(t,W('without',.68))*k,0,52,C.tm,C.wh)},
 ink:t=>t>F2+.4&&t<s('hate')-.1?C.wh:C.pl,
 foot:[[0],[s('total')-.1,'Blockbuster, 2000: about $16 of every $100 it took in, worldwide.','Money coming in, not profit.'],[s('without')-.1,'Our math, if nothing had replaced the late fees.','Even with them, it lost $76 million in 2000.'],[s('hate')-.1],[s('stop')-.1,'All the Blockbuster stores it ran itself in the U.S.,','and about half of those run by other owners.'],[s('gave')-.1,'Blockbuster: late fees were $622 million in 2004,','and $90 million in 2005. Money coming in, not profit.'],[s('week')-.1,'You had 30 days to return it. The fee was $1.25.','47 states said the “No Late Fees” ads misled people. It settled.'],[s('more')-.1,'April to June 2005: up 10% from a year earlier.','That includes games and online rentals.'],[s('house')-.1],[s('buy')-.1,'Blockbuster, 2005. It said its monthly pass','and its online service were reasons too.'],[s('owners')-.1,'Late 2005: stores in Arkansas first, then nearby states.'],[s('again')-.1,'For up to 10 days. Blockbuster called it','an “additional daily rate”, not a late fee.'],[s('loan')-.1,'Blockbuster, 2004. It paid its shareholders $906 million','as it split from Viacom, the company that owned most of it.'],[s('bust')-.1,'In loans. Its court filing listed $1.46 billion of debt in all.','Redbox’s movie rental machines took customers too.'],[s('so')-.1,'Blockbuster: $796 million in 2000, $622 million in 2004.','Money coming in, not profit.'],[s('end')-.1]]});

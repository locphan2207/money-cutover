const CT=1080,FR='#ffe6a3',BUN='#d98a4a',ME=440;
const burger=lab=>M('burger'+lab,()=>{S(15);const top=[];for(let i=0;i<=16;i++){const a=Math.PI*(1+i/16);top.push([Math.cos(a)*345,-390+Math.sin(a)*245+jt(5)])}
 let b=cr(-335,-125,670,125,BUN,7)+cr(-360,-215,720,98,C.pl,8);const ch=[[-350,-272],[350,-272]];for(let i=1;i<9;i++)ch.push([350-i*78,i%2?-172:-232]);b+=poly(ch,'#ffd98a','s2');
 const l=[[-370,-325],[370,-325]];for(let i=0;i<=12;i++)l.push([370-i*61.6,i%2?-226:-280]);b+=poly(l,C.mt)+cr(-345,-370,690,62,C.tm,6)+poly([...top,[345,-360],[-345,-360]],BUN);
 [[-160,-500],[-60,-570],[50,-520],[150,-560],[190,-455],[-20,-440],[-215,-425]].forEach(q=>b+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="19" ry="11" fill="${C.wh}" transform="rotate(-20 ${q[0]} ${q[1]})"/>`);
 return b+(lab?G(cr(-115,-72,230,144,C.pl,5)+T(0,44,120,lab,C.gd),0,-262,1,-4):'')});
const stick=i=>M('st'+i%5,()=>{S(400+i%5);return cr(-9,-60,18,120,i%2?FR:'#ffd98a',3,'s2')});
const fries=()=>M('fr',()=>{let b='';for(let i=0;i<9;i++)b+=G(stick(i),-52+i*13,-150-rnd(i+4)*42,1.1,(i-4)*4);S(24);return b+poly([[-72,-140],[-30,-122],[30,-122],[74,-142],[56,0],[-56,-2]],C.tm)+cr(-26,-88,52,46,C.wh,3,'s2')});
const counter=()=>M('ct',()=>{S(9);let b=cr(56,CT+20,968,184,C.tm,8);for(let i=0;i<8;i++)b+=cr(88+i*114,CT+66,84,106,C.td,4,'s2');return b+cr(34,CT-4,1012,48,C.td,6)});
const grip=()=>M('grip',()=>{S(80);const k='#c98d5e';let b=cr(-190,-1900,380,1500,C.p2,6)+cr(-215,-425,430,130,C.wh,6)+T(0,-335,74,'McDonald’s',C.tm)+cr(-150,-310,300,190,k,8);for(let i=0;i<4;i++)b+=cr(-152+i*78,-150,68,104,k,6,'s2');return b});
const hs=(c,i)=>M('h'+c+i%4,()=>{S(200+i%4);return cr(-17,-8,34,28,c,2,'')+poly([[-23,-6],[0,-25],[23,-6]],C.wh,'')+cr(-5,5,10,15,C.pl,1,'')});
function card(t){const a=back(P(t,s(2)-.35,.35))*(1-P(t,s(3)-.3,.3));if(a<=0)return'';let b=M('cd',()=>{S(70);return cr(-300,-312,600,624,C.pl,7)});
 for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),q=back(P(t,s(2)-.2+(c+r)*.022,.25));if(q<=0)continue;const f=P(t,W(2,.66)+i*.008,.22),turn=i<95&&f>.5;b+=G(hs(turn?C.mt:C.tm,i),(c-4.5)*55,(r-4.5)*57,q,0,q*(i<95?Math.max(.08,Math.abs(Math.cos(f*Math.PI))):1))}
 return G(b,540,800,a,-1.5)+tag('95 other owners',540,1180,back(P(t,W(2,.66)+.75,.3))*(1-P(t,s(3)-.3,.3)),640,76,C.wh,C.tm)}
const front=side=>{S(40);const L0=side<0;
 let b=poly(flat(side,zig()),C.td);S(41);
 const px=540+side*285;b+=cr(px-140,600,280,270,C.wh,6)+cr(px-116,624,232,222,C.p2,5,'s2')+(L0?G(burger(''),px,812,.27):G(fries(),px,826,.95));
 for(let i=0;i<6;i++){const x=L0?46+i*82:544+i*82;b+=poly([[x,404],[x+80,404],[x+80+jt(3),530],[x+40,552],[x+jt(3),530]],(i+(L0?0:1))%2?C.wh:C.tm,'s2')}
 return b+(L0?cr(390,930,143,330,C.mt,4,'s2')+cr(500,1080,14,70,C.pl,2,'s2'):cr(548,930,143,330,C.mt,4,'s2')+cr(566,1080,14,70,C.pl,2,'s2'))};
// cheap fries: burnt, limp and few
const badfries=()=>M('bad',()=>{let b='';for(let i=0;i<6;i++){S(410+i);b+=G(cr(-8,-46,16,92,i%2?'#8a5a3c':'#a8743f',4,'s2'),-46+i*18,-138-rnd(i+4)*22,1,[-34,-14,9,-8,22,40][i])}S(24);return b+poly([[-72,-140],[-30,-122],[30,-122],[74,-142],[56,0],[-56,-2]],C.wh)+cr(-52,-98,104,50,C.b2,3,'')+T(0,-60,38,'cheap',C.pl)});
const board=()=>M('board',()=>{S(81);return cr(-270,-56,540,112,C.tm,6)+T(0,30,88,'McDonald’s',C.gd)});
const menu=i=>M('menu'+i,()=>{S(6+i);return cr(-92,-88,184,176,C.pl,5,'s2')+(i==0?G(burger(''),0,66,.2):i==1?G(fries(),0,74,.74):cr(-32,-32,64,102,C.wh,3,'s2')+cr(-40,-46,80,20,C.tm,3,'s2')+cr(4,-74,8,36,C.mt,1,''))});
const arrow=c=>M('arr'+c,()=>{S(82);return poly([[-26,0],[-22,-120],[-66,-116],[0,-206],[66,-118],[22,-120],[26,2]],c)});
const cross=()=>`<path d="M-60 -60L60 60M60 -60L-60 60" stroke="${C.tm}" stroke-width="30" stroke-linecap="round" filter="url(#s2)"/>`;
const shopMini=()=>M('mini',()=>{S(83);let b=cr(-120,-150,240,150,C.td,4)+cr(-34,-76,68,76,C.mt,3,'s2')+cr(-100,-88,50,46,C.gd,3,'')+cr(50,-88,50,46,C.gd,3,'');for(let i=0;i<6;i++)b+=poly([[-126+i*42,-168],[-126+(i+1)*42,-168],[-126+(i+1)*42,-126],[-105+i*42,-112],[-126+i*42,-126]],i%2?C.wh:C.tm,'');return b+cr(-104,-226,208,60,C.tm,4,'s2')+T(0,-184,40,'BURGERS',C.wh)});
const F0=s('you')-.3,END=s('same')-.15,F9=s('worth')-.25,SW=W('cheap',.7),G2=W('blame',.55),RIP=W('end',.78),UP=W('losing',.5),DN=s('couple')-.3,RP2=W('couple',.17);
const lift=t=>io(P(t,UP,1))*(1-io(P(t,DN,.65))),H=(t,x)=>{const l=lift(t);return l>0?G(x,0,-640*l,1,Math.sin(t*2.4)*1.2*l):x};
// 100 little restaurants. f(i,col,row) gives the color
const town=(t,a,f,k=1)=>{let b=M('tc',()=>{S(70);return cr(-300,-312,600,624,C.pl,7)});for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),q=back(P(t,a+(c+r)*.02,.25));if(q<=0)continue;const[col,w=1]=f(i,c,r);b+=G(hs(col,i),(c-4.5)*55,(r-4.5)*57,q,0,q*w)}return G(b,540,790,k,-1.5)};
const town0=t=>town(t,s('most')-.25,i=>{const f=P(t,W('n95',.12)+i*.009,.22);return i<95?[f>.5?C.mt:C.tm,Math.max(.08,Math.abs(Math.cos(f*Math.PI)))]:[C.tm]})+tag('95 other owners',540,1165,on(t,W('n95',.5)),560,76,C.wh,C.tm);
function inside(t){// the restaurant you run
 const bad=t>SW+.18&&t<END-.6&&t<DN,two=t>DN,shake=t>W('blame',.12)&&t<G2?Math.sin(t*30)*4:0,fall=t>W('losing',.2)&&t<DN?P(t,W('losing',.2),.7):0,mood=t>W('end',.75)?'sad':t>W('bad',.4)&&t<s('rules')?'o':t>s('rules')?'o':'happy';
 let b=H(t,[0,1,2].map(i=>G(menu(i),270+i*270,705,on(t,W('name',.7)+i*.1))).join('')+(fall<1?G(board(),540+shake,545+fall*fall*900,back(P(t,W('name',.3),.35)),fall*40):''));
 if(!two)b+=t<UP?G(guy(C.p2,0,mood,C.tm,1),ME,GY-76,1,Math.sin(t*3)*1.2):'';else b+=H(t,G(guy(C.mt,1,t>W('fail',.3)?'sad':'happy',C.tm,1),390,GY-76,1,Math.sin(t*3)*1.2)+G(guy(C.b3,2,t>W('fail',.3)?'sad':'happy',C.tm,1),515,GY-76,1,Math.sin(t*3+1)*1.2));
 return b+H(t,G(burger(''),230,CT,.25)+G(bad?badfries():fries(),690,CT,1.12*flip(t,SW),0,1.12)+counter())}
const COL=[C.tm,C.gd,C.wh,C.mt,C.p2];
function people(t){let b='';const lv=W('blame',.5);
 if(t>s('cheap')-.1&&t<G2+1.2)b+=[0,1,2,3].map(i=>{const k=on(t,W('bad',.05)+i*.09,1e9),o=P(t,lv+rnd(i)*.3,.9),x0=190+i*235;return k>0&&o<1?G(guy(COL[i],i,t>W('bad',.4)?'sad':'happy')+G(badfries(),70,-128,.62,8),x0+(i<2?-1:1)*io(o)*760,GY+78-(o>0?Math.abs(Math.sin(t*14))*18:0),.7*k,o>0?Math.sin(t*14)*5:0):''}).join('');
 // the inspector
 const a=io(P(t,W('rules',.55),.8)),z=io(P(t,s('end')-.1,.7));if(a>0&&z<1)b+=G(guy(C.pl,2,'flat','#5b2a78')+G(M('clip',()=>{S(84);return cr(-46,-64,92,124,'#8a5a3c',4,'s2')+cr(-36,-50,72,100,C.wh,3,'')+cr(-18,-74,36,20,C.gd,2,'')+`<path d="M-20 -18l30 30m0 -30l-30 30" stroke="${C.tm}" stroke-width="9" stroke-linecap="round"/>`}),-66,-150,1,-8),lp(1500,850,a)+z*700,GY+70-(a<1||z>0?Math.abs(Math.sin(t*13))*14:0),1.02);
 // you, after the building has gone
 const w=P(t,UP+1.45,.85);if(t>=UP&&w<1)b+=G(guy(C.p2,0,'sad',C.tm,1),ME+w*w*1400,lp(GY-76,GY+10,Math.min(1,P(t,UP+.1,.25)**2))-(w>0?Math.abs(Math.sin(t*13))*16:0),1,Math.sin(t*4)*1.5);
 return b}
function hand(t){const k=back(P(t,W('rent',.45),.45))*(1-io(P(t,s('cheap')-.45,.35)))+back(P(t,s('rules')-.1,.45))*(1-io(P(t,END-.35,.35)));return k>0?G(grip(),540,350-(1-k)*1200):''}
function sky(t){const sway=Math.sin(t*2.6)*2,off=END-.35;let b='';
 b+=fly(t,W('pay',.15),9,.16,.8,[ME,900],[540,-80],60,34);
 const c=on(t,s('n13')-.1,s('cheap')-.5);if(c>0){const m=W('n13',.42);b+=G(M('cc',()=>{S(85);return cr(-290,-290,580,580,C.pl,7)}),540,810,c,-1)+(t>s('n13')+.1&&c>.5?pile(t,s('n13')+.05,100,10,52,23,(i,cc,r)=>{const q=i<13?P(t,m+i*.09,.75):0;return[540+q*(0-(cc-4.5)*52),810-q*q*900,q>=1?0:1]}):'')+tag('you sell $100',540,1150,on(t,s('n13')+.5,s('cheap')-.5),420,70,C.wh,C.pl)+tag('$13',815,190,on(t,m+.7,s('cheap')-.5),220,120,C.gd,C.pl)}
 b+=sheet(1,'RULES',['same fries','same burger','same soda'],40,90,on(t,W('rules',.2),s('losing')),-5+sway)+sheet(2,'DEAL',['','','',''],1050,90,back(P(t,W('end',.35),.3)),5-sway,P(t,RIP,.9));
 b+=sheet(3,'DEAL',['','','',''],1050,90,back(P(t,s('couple')-.1,.3)),5-sway,P(t,RP2,.9));
 const c0=W('couple',.4),n=Math.floor(lp(0,26,P(t,W('couple',.62),e('couple')-W('couple',.62))));b+=G(calendar('Florida',1971+n),40,90,on(t,c0,off),-4+sway);
 let x4=0;for(let i=0;i<4;i++)if(t>W('fail',.3+i*.17))x4=i+1;b+=G(checklist('INSPECTION',x4),1050,90,on(t,s('fail')-.25,off),4-sway);return b}
function blame(t){const a=on(t,s('notyou')-.05,s('blame')-.05),b=on(t,s('blame')+.05,G2-.05);return(a>0?G(arrow(C.gd),200+Math.sin(t*8)*8,960,a,90)+G(cross(),285,960,on(t,W('notyou',.45),s('blame')-.05)):'')+(b>0?G(arrow(C.gd),540,850+Math.sin(t*9)*10,b*1.15):'')}
const gloom=t=>town(t,G2-.05,(i,c,r)=>{const d=Math.hypot(c-4,r-5),f=P(t,G2+.45+d*.17,.24);return[f>.5?'#8a4f7d':C.tm,Math.max(.08,Math.abs(Math.cos(f*Math.PI)))]},on(t,G2-.1,s('rules')-.4))+[0,1,2,3,4].map(i=>G(guy([C.mt,C.p2,C.gd,C.wh,C.b3][i],i,'sad',C.tm,1),190+i*175,GY+78,.66*on(t,s('hurts')+i*.1,s('rules')-.4),Math.sin(t*3+i)*1.5)).join('');
const x=(t,a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.25,f):'';
const same=t=>{let b=M('tc2',()=>{S(70);return cr(-330,-330,660,660,C.pl,7)});for(let i=0;i<25;i++){const c=i%5,w=Math.floor(i/5),q=back(P(t,s('same')+.15+(c+w)*.09,.28));if(q>0)b+=G(fries(),(c-2)*122,(w-2)*126+55,q*.54)}return G(b,540,850,1,-1.5)};
const weigh=t=>{const a=lp(-9,13,back(P(t,W('worth',.5),.7)));return G(scales(a+Math.sin(t*3)*.5,[0,1,2,3,4].map(i=>G(coin(i,30),-60+(i%3)*58+(i>2?30:0),-26-Math.floor(i/3)*46)).join(''),G(shopMini(),0,0,.92*back(P(t,W('worth',.38),.35)))),540,GY,1.02)+tag('save a little',300,560,on(t,W('worth',.12)),320,56,C.mt,C.pl)+tag('lose it all',780,560,on(t,W('worth',.6)),300,56,C.tm,C.wh)};
film({sign:'BURGERS',signW:660,cut:[C.pl,C.gd,C.wh],front,room:t=>H(t,roomBox(C.pl,C.mt)),hook:()=>G(burger(''),0,0,1.2),lift:H,
 cam:[[0,540,GY,1],[s('rent')+.1,540,GY,1],[s('rent')+.8,540,GY,.66],[s('cheap')-.5,540,GY,.66],[s('cheap')+.2,540,GY,1],[s('rules')-.45,540,GY,1],[s('rules')+.25,540,GY,.66],[END-.25,540,GY,.66],[END+.45,540,GY,1],[99,540,GY,1]],
 body:t=>x(t,s('most')-1,F0,()=>town0(t))+x(t,F0,END,()=>inside(t))+x(t,END,F9,()=>same(t))+x(t,F9,1e4,()=>weigh(t)),
 over:t=>{let b='';const l=lift(t);if(l>0)b+=G(M('lot',()=>{S(50);return poly([[-470,8],[-300,2],[0,6],[290,2],[474,10],[440,58],[180,66],[-200,60],[-446,54]],C.pl,'')}),540,GY,1,0,Math.min(1,l*3));
  if(t>F0-.1&&t<END+.3)b+=H(t,hand(t))+tag('you',ME,770,on(t,s('you')+.25,W('name',.6)),170,70,C.wh,C.pl)+blame(t)+people(t)+sky(t);if(t>G2-.15&&t<s('rules'))b+=gloom(t);return b},
 ink:t=>t>s('rent')+.45&&t<s('cheap')-.15||t>s('rules')-.1&&t<END+.1?C.wh:C.pl,
 foot:[[0,'McDonald’s, end of 2025, worldwide.','About 95% are run by other owners.'],[s('you')-.1,'This is McDonald’s standard deal.','Some owners have a different one.'],[s('n13')-.1,'2025, worldwide average, our math: rent and royalties','divided by sales at restaurants other owners run.'],[s('cheap')-.1,'A made-up example.'],[s('rules')-.1],[s('end')-.1,'Ending a deal like this is rare.'],[s('couple')-.1,'Court case: McDonald’s v. Robertson, 1998. This is rare.','The owners said the inspections were an excuse.'],[s('same')-.1]]});

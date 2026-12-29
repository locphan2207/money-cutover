const CT=1080,TC='#f7a3b8'; // counter top, ticket color
const bucket=lab=>M('bk'+lab,()=>{S(20);let b=poly([[-96,-232],[98,-236],[72,0],[-74,-2]],C.wh);for(let i=-1;i<=1;i++)b+=poly([[i*62-15,-232],[i*62+13,-234],[i*47+10,-2],[i*47-11,-2]],C.tm,'s2');
 for(let i=0;i<19;i++)b+=G(pop(23,i),-90+(i%7)*30+(i>13?16:0),-236-Math.floor(i/7)*25+rnd(i)*10);S(23);return b+cr(-56,-160,112,66,C.pl,4,'s2')+T(0,-110,50,lab,C.gd)});
const front=d=>{S(40);let b=poly(flat(d,zig()),C.p2);S(41);
 if(d<0)b+=cr(120,520,300,330,C.mt,6)+cr(145,545,250,280,C.pl,5,'s2')+poly([[235,620],[235,750],[335,685]],C.gd,'s2');else b+=cr(660,520,300,330,C.mt,6)+cr(685,545,250,280,C.pl,5,'s2')+blob(810,685,72,C.wh)+[0,72,144,216,288].map(a=>`<circle cx="${810+38*Math.cos(a/57.3)}" cy="${685+38*Math.sin(a/57.3)}" r="13" fill="${C.pl}"/>`).join('');
 return b+(d<0?cr(390,930,143,330,C.tm,4,'s2')+cr(500,1080,14,70,C.gd,2,'s2'):cr(548,930,143,330,C.tm,4,'s2')+cr(566,1080,14,70,C.gd,2,'s2'))};
// one ticket, 600 wide and 230 tall, centred on 0,0. It tears where $6 of the $10 ends
const X6=60,tearEdge=()=>{S(77);const z=[];for(let i=0;i<=8;i++)z.push([X6+(i%2?15:-15)+jt(3),-115+i*28.75]);return z};
const part=h=>M('part'+h,()=>{const z=tearEdge();S(78);return h?poly([...z,[298,117],[300,34],[276,0],[300,-34],[302,-114]],TC):poly([[-300,-114],...z,[-302,116],[-300,34],[-276,0],[-300,-34]],TC)});
const small=p=>M('tk'+p,()=>{S(30);return poly([[-150,-168],[150,-166],[151,-108],[130,-84],[150,-58],[150,0],[-150,2],[-151,-58],[-130,-84],[-150,-110]],TC)+T(0,-74,86,p,C.tm)+T(0,-28,28,'ADMIT ONE',C.pl)});
const bill=(l,ok)=>M('bill'+l+ok,()=>{S(80+l.length);return cr(-95,-110,190,220,C.wh,5,'s2')+cr(-95,-110,190,64,C.pl,4,'')+T(0,-64,44,l,C.gd)+[0,1,2].map(i=>`<rect x="-66" y="${-20+i*34}" width="${[130,100,80][i]}" height="12" fill="${C.b2}"/>`).join('')+(ok?G(cr(-62,-34,124,68,C.mt,4,'s2')+T(0,17,46,'paid',C.pl),0,40,1,-9):'')});
const counter=()=>M('ct',()=>{S(9);let b=cr(56,CT+20,968,180,C.tm,8);for(let i=0;i<8;i++)b+=cr(88+i*114,CT+66,84,106,C.td,4,'s2');return b+cr(34,CT-4,1012,48,C.td,6)});
const seat=()=>M('seat',()=>{S(290);return cr(-84,-330,168,334,C.td,7)+cr(-68,-312,136,300,C.tm,5,'s2')});
const lab=(l,w)=>M('lb'+l,()=>{S(33);return cr(-w/2,-40,w,80,C.wh,4,'s2')+T(0,22,60,l,C.tm)});
const F1=s('raise')-.35,F2=s('same')-.4,UP=[0,1,2,3,4].map(i=>W('raise',.45)+i*.17),DN=W('instead',.3),BK=W('instead',.62),B=['staff','rent','lights'];
function split(t){// the $10 ticket is torn between the studio and the theater
 const cutT=W('studio',.35),q=P(t,cutT,.25),g=io(P(t,cutT+.25,.6)),st=on(t,s('studio')-.1,s('bills')-.35),mood=t>s('need')?'o':t>s('bills')+.6?'sad':'happy';
 let b=G(office('movie studio',C.p2,330,350),345,GY,st)+G(guy(C.mt,0,mood,C.tm,1),790,GY,1.15*back(P(t,cutT,.35)),Math.sin(t*3)*1.2);
 const a=back(P(t,s('ten')-.3,.4)),off=1-io(P(t,s('bills')-.35,.3)),nud=Math.sin(P(t,s('notall')+.5,.6)*Math.PI*4)*3*(1-q);
 const need=t>s('need')?Math.sin(t*34)*5*(1-P(t,s('need'),.8)):0;
 if(off>0)b+=G(part(0)+(q<1?'':T(-110,38,120,'$6',C.tm)),lp(540,345+96,g)-q*14,lp(700,650,g),a*lp(1,.86,g)*off,nud-g*5);
 b+=G(part(1)+(q<1?'':T(182,34,104,'$4',C.tm)),lp(540,790-150,g)+q*14+need,lp(700,650,g),a*lp(1,.86,g),nud+g*4);
 if(q<1)b+=G(T(0,48,150,'$10',C.tm),540,700,a*(1-q),nud);
 B.forEach((l,i)=>{const u=P(t,W('bills',.42+i*.2),.28);if(u>0)b+=G(bill(l,0),[230,430,250][i]+(i==2?100:0),lp(-150,[830,900,1110][i],u*u),1.15,[-5,4,-2][i]+(t>s('need')?Math.sin(t*20+i)*1.5:0))});return b}
function shop(t){// raise the ticket and people leave. Raise the popcorn instead and they come back
 let n=10;UP.forEach(u=>{if(t>=u+.08)n++});if(t>DN+.18)n=10;let k=1;UP.forEach(u=>k+=.22*Math.sin(P(t,u,.26)*Math.PI));
 let b=G(guy(C.pl,0,t>s('fewer')+.4&&t<DN+.5?'sad':'happy',C.tm,1),540,CT+96,1.05,Math.sin(t*2)*1.2);
 b+=(z=>G(small('$'+n),300,CT,z*flip(t,DN),0,z))(k*lp(1.1,1.3,(n-10)/5));
 const p=P(t,BK,.3);if(p>0)b+=G(bucket('$10'),800,lp(100,CT,p*p),1.22+.1*Math.sin(P(t,BK+.3,.25)*Math.PI));
 const c=on(t,s('two')-.05,F2-.05),mv=io(P(t,W('two',.62),.45));
 if(c>0)b+=G(M('cd',()=>{S(70);return cr(-400,-125,800,250,C.pl,7)}),540,640,c)+(c>.95?G(pile(t,s('two')+.1,10,10,72,32,i=>[i<2?-14*mv:20*mv,-34,1]),540,640)+tag('$2 to make',290,712,on(t,W('two',.72),F2-.05),236,42,C.tm,C.wh)+tag('$8 left',640,712,on(t,W('two',.72)+.3,F2-.05),260,50,C.mt,C.pl):'');
 return b+counter()}
const CR=[...Array(10).keys()].sort((a,c)=>a%2-c%2);
function street(t){const lv=s('fewer')+.15,bk=DN+.2;return CR.map(i=>{const go=![3,6].includes(i),k=on(t,F1+.2+i*.04,F2-.1);if(k<=0)return'';
  const a=go?P(t,lv+rnd(i+3)*.35,1):0,c=go?P(t,bk+rnd(i+7)*.2,.65):0,q=io(a)*(1-io(c)),mv=(a>0&&a<1)||(c>0&&c<1);
  return G(person([C.p2,C.mt,C.gd,C.tm,C.wh][i%5],i,t>UP[2]&&t<DN+.3?'sad':'happy'),150+i*86+(i<5?-1:1)*q*760,1318+(i%2)*44-(mv?Math.abs(Math.sin(t*15+i))*20:0),k*1.25,mv?Math.sin(t*15+i)*8:0)}).join('')}
const T15=W('fifteen',.12),TB=W('why',.62),CH=W('cheap',.18),PAY=W('extra',.4);
function seats(t){// everyone pays $10. Popcorn pays the bills
 const hi=t>T15+.2&&t<TB+.18,cheap=t>CH+.18&&t<W('why',.2)+.18,paid=(t>PAY+1.1&&t<W('cheap',.5))||t>T15+1.2,sh=t>W('cheap',.5)&&t<T15+1.2?Math.sin(t*22)*2.5:0;
 let b=B.map((l,i)=>G(bill(l,paid?1:0),300+i*240,630,1,[-3,2,-2][i]+sh)).join('');
 [0,1,2,3,4].forEach(i=>{const x=196+i*172;b+=G(seat(),x,GY)+G(guy([C.p2,C.mt,C.gd,C.pl,C.b2][i],i,hi?'sad':'happy'),x,GY+34,.82,Math.sin(t*2.5+i)*1.5);
  b+=G(G(lab(hi?'$15':'$10',150),0,0,flip(t,T15+i*.05)*flip(t,TB+i*.05),0,1),x,1190,on(t,s('same')+.25+i*.2,1e9,.3));});
 [1,3].forEach(i=>b+=G(G(bucket(cheap?'$3':'$10'),0,0,flip(t,CH)*flip(t,W('why',.2)),0,1),196+i*172+80,1140,on(t,s('extra')-.15)*(cheap?.62:.8)*(1+.06*Math.sin(t*5+i)*(t<CH?1:0)),6));
 [1,3].forEach(i=>b+=fly(t,PAY+i*.06,7,.12,.75,[258+i*172,960],[300+(i-1)*240,630],120,28));
 [0,1,2,3,4].forEach(i=>b+=fly(t,T15+.35+i*.08,4,.12,.7,[196+i*172,1150],[300+(i%3)*240,630],90,26));
 return b}
film({sign:'MOVIES',signW:640,cut:[C.wh,C.mt,C.gd],front,room:()=>roomBox(C.pl,C.p2),hook:()=>G(bucket('$10'),0,0,2.15),
 body:t=>(t<F1+.1?set(t,s('ten')-1,F1-.25,()=>split(t)):'')+(t>F1-.1&&t<F2+.1?set(t,F1,F2-.25,()=>shop(t)):'')+(t>F2-.1?set(t,F2,1e9,()=>seats(t)):''),
 over:t=>{let b=t>F1&&t<F2+.3?street(t):'';const bt=e('why')+.1;if(t>bt)for(let i=0;i<44;i++){const q=t-bt-rnd(i+3)*.45;if(q<0)continue;const X=(i%2?430:775)+(rnd(i+50)-.5)*900*q,Y=960-(650+rnd(i+90)*520)*q+950*q*q;if(Y<1990)b+=G(pop(26+rnd(i)*16,i),X,Y,1,rnd(i)*360+q*200)}return b},
 foot:[[0,'The $10 is an example. The split is what Cinemark paid out','of its ticket sales in 2025, for movies and advertising.'],[s('raise')-.1,'These prices are examples.'],[s('two')-.05,'The $10 is an example. Based on Cinemark in 2025: supplies','for all its snacks, before staff and rent.'],[s('same')-.1,'Prices are examples. The idea is from a study of one cinema','chain in Spain: pricier snacks help keep tickets cheaper.']]});

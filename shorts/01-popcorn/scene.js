const CT=1080; // counter top
const bucket=(lab)=>{S(20);let b=poly([[-96,-232],[98,-236],[72,0],[-74,-2]],C.wh);for(let i=-1;i<=1;i++)b+=poly([[i*62-15,-232],[i*62+13,-234],[i*47+10,-2],[i*47-11,-2]],C.tm,'s2');
 for(let i=0;i<19;i++)b+=G(pop(23,i),-90+(i%7)*30+(i>13?16:0),-236-Math.floor(i/7)*25+rnd(i)*10);S(23);return b+cr(-50,-160,100,66,C.pl,4,'s2')+T(0,-110,50,lab,C.gd)};
const facade=(side)=>{// halves of a paper sheet, cut along x=540
 S(40);let z=[];for(let i=0;i<=16;i++)z.push([540+(i%2?9:-7)+jt(3),400+i*53.5]);
 const L0=side<0;let b=L0?poly([[52,404],[300,396],...z,[300,1262],[46,1256],[58,820]],C.p2):poly([...z,[800,1258],[1034,1262],[1024,830],[1030,398],[780,406]],C.p2);
 S(41);if(L0)b+=cr(120,520,300,330,C.mt,6)+cr(145,545,250,280,C.pl,5,'s2')+poly([[235,620],[235,750],[335,685]],C.gd,'s2');else b+=cr(660,520,300,330,C.mt,6)+cr(685,545,250,280,C.pl,5,'s2')+blob(810,685,72,C.wh)+[0,72,144,216,288].map(a=>`<circle cx="${810+38*Math.cos(a/57.3)}" cy="${685+38*Math.sin(a/57.3)}" r="13" fill="${C.pl}"/>`).join('');
 b+=L0?cr(390,930,143,330,C.tm,4,'s2')+cr(500,1080,14,70,C.gd,2,'s2'):cr(548,930,143,330,C.tm,4,'s2')+cr(566,1080,14,70,C.gd,2,'s2');return b};
const scissors=(op)=>[-1,1].map(d=>`<g transform="rotate(${d*op})">${poly([[-9*d,0],[13*d,-20],[4*d,-190],[-7*d,-150]],C.wh)}${poly([[-6*d,-8],[10*d,-8],[-26*d,90],[-44*d,80]],C.mt,'s2')}<circle cx="${-46*d}" cy="118" r="38" fill="none" stroke="${C.mt}" stroke-width="20" filter="url(#s2)"/></g>`).join('')+`<circle r="9" fill="${C.gd}"/>`;
const truck=(lab,t)=>{S(60);return cr(120,-62,330,26,C.pl,3)+poly([[0,-36],[4,-110],[52,-176],[122,-174],[120,-36]],C.mt)+poly([[24,-112],[62,-156],[106,-154],[104,-108]],C.wh,'s2')+T(62,-76,lab.length>4?26:32,lab,C.pl)+[70,370].map((c,i)=>G(blob(0,0,34,C.pl)+blob(0,0,13,C.gd),c,-30,1,-t*260)).join('')};
const TW=300,cut=TW*.568;
const zig=(x,dir)=>{let z=[];for(let i=0;i<=8;i++)z.push([x+(i%2?9:-6),i*21]);return dir?z.reverse():z};
const notchR=(x)=>[[x,0],[x+1,58],[x-18,70],[x-22,84],[x-17,99],[x,110],[x-1,168]],notchL=(x)=>[[x,168],[x+1,110],[x+18,98],[x+22,84],[x+18,70],[x,58],[x+1,0]];
const TC='#f7a3b8';
function stack(x,n,t0,t){let b='';for(let i=0;i<Math.ceil(n);i++){const p=out(P(t,t0+i*.09,.28));if(p<=0)continue;S(80+i+x);const k=Math.min(1,n-i);b+=cr(x-50+jt(6),CT-i*34-34*k-(1-p)*320,100,34*k-1,i%2?C.gd:C.g2,2.5,'s2')}return b}
let STATIC;const stat=()=>{if(STATIC)return STATIC;S(1);let b=hill(620,C.b2,60,0)+hill(1130,C.b3,30,2);STATIC=b;return b};
let ROOM;const room=()=>{if(ROOM)return ROOM;S(5);return ROOM=cr(62,404,956,850,C.pl,9)+cr(108,452,864,790,C.p2,8)+cr(150,496,780,700,C.mt,8)+cr(188,534,704,620,C.wh,7)+cr(300,566,480,220,C.pl,5,'s2')+cr(318,582,444,188,C.p2,4,'s2')+poly([[508,622],[508,730],[596,677]],C.gd,'s2')};
let CNT;const counter=()=>{if(CNT)return CNT;S(9);let b=cr(56,CT+20,968,180,C.tm,8);for(let i=0;i<8;i++)b+=cr(88+i*114,CT+66,84,106,C.td,4,'s2');return CNT=b+cr(34,CT-4,1012,48,C.td,6)};
function vendor(t){S(15);const w=t>W(5,.75)&&t<e(5)+.8?Math.sin(t*10)*4:Math.sin(t*2)*1.5;return G(cr(-50,-128,100,140,C.pl,5)+blob(0,-168,42,'#c98d5e')+G(cr(-40,-34,80,42,C.tm,4,'s2'),0,-200,1,t>FL?-10:0)+`<circle cx="-14" cy="-168" r="5" fill="${C.pl}"/><circle cx="14" cy="-168" r="5" fill="${C.pl}"/><path d="M-14 -150q14 12 28 0" stroke="${C.pl}" stroke-width="5" fill="none" stroke-linecap="round"/>`,570,CT,1,w)}
const cam=t=>{const z=(a,b,k)=>io(P(t,a,.7))*(1-io(P(t,b,.7)))*k;return 1+z(s(4)+.5,s(5)-.1,.16)};
const W=(i,f)=>lp(s(i),e(i),f),FL=W(7,.86); // the sign flips to OPEN
window.draw=t=>{t=Math.floor(t*15+.001)/15;let b=room(),front='';
 // ticket
 const t0=s(2)+.45,d=back(P(t,t0,.4)),tear=io(P(t,s(3)+.35,.4)),go=io(P(t,s(3)+1.15,.7)),dr=io(P(t,s(3)+2.1,1.2)),ty=lp(300,CT-168,d),sl=0;
 b+=vendor(t);
 if(d>0){if(tear<=0)b+=G(poly([...notchL(0).reverse().map(q=>q),...[[0,0]].slice(1),...notchR(TW).slice().reverse()].slice(0),TC)+T(TW/2,94,86,'$10',C.tm)+T(TW/2,138,28,'ADMIT ONE',C.pl),205,ty);
  else{b+=G(poly([...zig(cut,0),...notchR(TW).slice().reverse()],TC)+T((cut+TW)/2-6,102,52,'$4',C.pl),205+tear*16-io(P(t,s(4)-.3,.4))*175,ty);
   const px=lp(205-tear*34,215,go)-dr*1000,py=lp(ty,1370-62-168,go)-Math.sin(go*Math.PI)*70;const pc=G(poly([...notchL(0).reverse(),...zig(cut,1)],TC)+T(cut/2+6,104,58,'$6',C.tm),px,py,1,-tear*6*(1-go));if(go>0)front+=pc;else b+=pc}}
 // bucket on counter
 const b0=W(5,.8),bd=back(P(t,b0,.4)),sc=P(t,W(6,.42),.3);
 if(bd>0)b+=G(bucket(sc>0?'$8':'$10'),712,lp(200,CT,bd),1,t>b0+.4&&t<b0+.7?Math.sin(t*30)*2:0);
 // coins + labels
 const c1=s(4)-.1;b+=stack(425,4.32,c1,t)+tag('$4',425,CT-4.32*34-46,back(P(t,c1+.5,.3)),100,56);
 const c2=W(6,.7);b+=stack(862,8.04,c2,t)+tag('$8',862,CT-8.04*34-46,back(P(t,c2+.85,.3)),100,56);
 // costs
 // the bills: they wait on the screen until the snack money pays them
 ['staff','rent','lights'].forEach((w,i)=>{const k=back(P(t,W(4,[.62,.76,.9][i]),.28)),pd=P(t,s(7)+1.0+i*.45,.3),x=[392,540,688][i];
  if(k>0)b+=tag(w,x,676,k*(1+.3*Math.sin(pd*Math.PI)),142,48,pd>.4?C.mt:C.tm,pd>.4?C.pl:C.wh);
  for(let n=0;n<4;n++){const q=P(t,s(7)+.45+i*.45+n*.07,.5);if(q>0&&q<1){S(300+n);b+=G(blob(0,0,24,C.g2)+blob(0,0,17,C.gd,''),lp(n?862:425,x,q),lp(n?CT-230:CT-130,676,q)-Math.sin(q*Math.PI)*120)}}});
 b+=counter();
 // food scoop & trucks
 const g2=io(P(t,W(6,.42)+.1,.65)),d2=io(P(t,W(6,.42)+1.0,1.2));
 if(sc>0){S(70);front+=G(poly([[-50,-62],[52,-64],[40,0],[-40,0]],C.wh)+poly([[-10,-62],[10,-62],[8,0],[-8,0]],C.tm,'s2')+[0,1,2,3].map(i=>G(pop(17,i+40),-38+i*25,-68)).join('')+T(0,-16,42,'$2',C.pl),lp(712,330,g2)-d2*1000,lp(CT-60,1370-62,g2)-Math.sin(g2*Math.PI)*260)}
 const tx1=lp(-560,60,out(P(t,s(3)-.4,.8)))-dr*1000,tx2=lp(-560,95,out(P(t,s(6)-.2,.8)))-d2*1000;let tr='';
 if(t>s(3)-.4&&t<s(4)+.6)tr+=G(truck('STUDIO',t*(dr>0?2:1)),tx1,1370);if(t>s(6)-.2&&t<s(7)+1)tr+=G(truck('FOOD',t),tx2,1370);
 b+=tr+front;
 // facade opens at line 1, closes at line 8
 const op=io(P(t,e(1)+.05,.85)),cz=io(P(t,s(8)+.15,.8)),o=op*(1-cz);
 if(o<1){b+=G(facade(-1),-o*760,o*60,1,-o*14)+G(facade(1),o*760,o*60,1,o*14)}
 const ct=P(t,s(1)+.1,e(1)-s(1)+.05);
 if(t<e(1)+.12&&ct>0){const yy=lp(1330,470,ct);b+=`<path d="M540 ${yy-150}V1262" stroke="${C.wh}" stroke-width="7" stroke-dasharray="${ct<=0?18:0} 14"/>`+G(scissors(9+13*Math.abs(Math.sin(t*13))),540,yy,1.15)}
 // sign
 const f=P(t,FL,.4),sy=Math.max(.04,Math.abs(Math.cos(f*Math.PI)));
 // popcorn burst
 const bt=FL+.4;if(t>bt)for(let i=0;i<44;i++){const q=t-bt-rnd(i+3)*.45;if(q<0)continue;const X=540+(rnd(i+50)-.5)*1150*q,Yy=390-(650+rnd(i+90)*520)*q+950*q*q;if(Yy<1990)b+=G(pop(26+rnd(i)*16,i),X,Yy,1,rnd(i)*360+q*200)}
 S(3);b+=G(cr(-320,-76,640,152,C.tm,8)+T(0,42,122,f<.5?'MOVIES':'OPEN',C.wh),540,350,1,-1.5,sy);
 // hook bucket
 const hb=P(t,s(1)-.1,.45);if(hb<1)b+=G(bucket('$10'),540,lp(1250,2500,hb*hb)-Math.sin(hb*Math.PI)*200,2.15*(1+.03*Math.sin(t*9)),Math.sin(t*7)*2.5);
 // end label
 b+=nameCard(t,s(8)+.95);
 const k=cam(t);return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" font-family="Bagel Fat One">${DEFS}<rect width="1080" height="1920" fill="${C.bg}"/><g transform="translate(560 1080) scale(${k}) translate(-560 -1080)">${stat()}${b}</g><rect width="1080" height="1920" fill="url(#grp)"/>${caption(t)}${t>s(3)&&t<s(8)?`<text x="540" y="1526" font-family="NP" font-weight="600" font-size="27" text-anchor="middle" fill="${C.pl}">Based on Cinemark, 2025, rounded. Movie cost includes ads for it.</text><text x="540" y="1558" font-family="NP" font-weight="600" font-size="27" text-anchor="middle" fill="${C.pl}">Snack cost is supplies only.</text>`:''}</svg>`};

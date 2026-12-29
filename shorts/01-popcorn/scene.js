const CT=1080; // counter top
const bucket=(lab)=>{S(20);let b=poly([[-96,-232],[98,-236],[72,0],[-74,-2]],C.wh);for(let i=-1;i<=1;i++)b+=poly([[i*62-15,-232],[i*62+13,-234],[i*47+10,-2],[i*47-11,-2]],C.tm,'s2');
 for(let i=0;i<19;i++)b+=G(pop(23,i),-90+(i%7)*30+(i>13?16:0),-236-Math.floor(i/7)*25+rnd(i)*10);S(23);return b+cr(-50,-160,100,66,C.pl,4,'s2')+T(0,-110,50,lab,C.gd)};
const facade=(side)=>{// halves of a paper sheet, cut along x=540
 S(40);let z=[];for(let i=0;i<=16;i++)z.push([540+(i%2?9:-7)+jt(3),400+i*53.5]);
 const L0=side<0;let b=L0?poly([[52,404],[300,396],...z,[300,1262],[46,1256],[58,820]],C.p2):poly([...z,[800,1258],[1034,1262],[1024,830],[1030,398],[780,406]],C.p2);
 S(41);if(L0)b+=cr(120,520,300,330,C.mt,6)+cr(145,545,250,280,C.pl,5,'s2')+poly([[235,620],[235,750],[335,685]],C.gd,'s2');else b+=cr(660,520,300,330,C.mt,6)+cr(685,545,250,280,C.pl,5,'s2')+blob(810,685,72,C.wh)+[0,72,144,216,288].map(a=>`<circle cx="${810+38*Math.cos(a/57.3)}" cy="${685+38*Math.sin(a/57.3)}" r="13" fill="${C.pl}"/>`).join('');
 b+=L0?cr(390,930,143,330,C.tm,4,'s2')+cr(500,1080,14,70,C.gd,2,'s2'):cr(548,930,143,330,C.tm,4,'s2')+cr(566,1080,14,70,C.gd,2,'s2');return b};
const scissors=(op)=>[-1,1].map(d=>`<g transform="rotate(${d*op})">${poly([[-9*d,0],[13*d,-20],[4*d,-190],[-7*d,-150]],C.wh)}${poly([[-6*d,-8],[10*d,-8],[-26*d,90],[-44*d,80]],C.mt,'s2')}<circle cx="${-46*d}" cy="118" r="38" fill="none" stroke="${C.mt}" stroke-width="20" filter="url(#s2)"/></g>`).join('')+`<circle r="9" fill="${C.gd}"/>`;
const TW=300,TC='#f7a3b8';
const notchR=(x)=>[[x,0],[x+1,58],[x-18,70],[x-22,84],[x-17,99],[x,110],[x-1,168]],notchL=(x)=>[[x,168],[x+1,110],[x+18,98],[x+22,84],[x+18,70],[x,58],[x+1,0]];
const ticket=p=>G(poly([...notchL(0).reverse(),...notchR(TW).slice().reverse()],TC)+T(TW/2,94,86,p,C.tm)+T(TW/2,138,28,'ADMIT ONE',C.pl),-TW/2,-168);
let STATIC;const stat=()=>{if(STATIC)return STATIC;S(1);let b=hill(620,C.b2,60,0)+hill(1130,C.b3,30,2);STATIC=b;return b};
let ROOM;const room=()=>{if(ROOM)return ROOM;S(5);return ROOM=cr(62,404,956,850,C.pl,9)+cr(108,452,864,790,C.p2,8)+cr(150,496,780,700,C.mt,8)+cr(188,534,704,620,C.wh,7)+cr(300,566,480,220,C.pl,5,'s2')+cr(318,582,444,188,C.p2,4,'s2')+poly([[508,622],[508,730],[596,677]],C.gd,'s2')};
let CNT;const counter=()=>{if(CNT)return CNT;S(9);let b=cr(56,CT+20,968,180,C.tm,8);for(let i=0;i<8;i++)b+=cr(88+i*114,CT+66,84,106,C.td,4,'s2');return CNT=b+cr(34,CT-4,1012,48,C.td,6)};
const vendor=t=>{S(15);return G(cr(-50,-128,100,140,C.pl,5)+blob(0,-168,42,'#c98d5e')+G(cr(-40,-34,80,42,C.tm,4,'s2'),0,-200)+`<circle cx="-14" cy="-168" r="5" fill="${C.pl}"/><circle cx="14" cy="-168" r="5" fill="${C.pl}"/><path d="M-14 -150q14 12 28 0" stroke="${C.pl}" stroke-width="5" fill="none" stroke-linecap="round"/>`,540,CT,1,Math.sin(t*2)*1.5)};
const W=(i,f)=>lp(s(i),e(i),f),memo={},M=(k,f)=>memo[k]??(memo[k]=f());
const SK=['#c98d5e','#8a5a3c','#f0c39a'];
const person=(c,k)=>M('p'+c+k,()=>{S(260+k);return cr(-29,-76,58,76,c,4,'s2')+blob(0,-94,23,SK[k%3],'')+`<circle cx="-8" cy="-94" r="3" fill="${C.pl}"/><circle cx="8" cy="-94" r="3" fill="${C.pl}"/><path d="M-8 -85q8 7 16 0" stroke="${C.pl}" stroke-width="3" fill="none" stroke-linecap="round"/>`});
// the seats, seen from behind. Heads turn around at the end
const head=(k,face)=>M('head'+k+face,()=>{S(280+k);const c=SK[k];return blob(0,0,66,face?c:[C.pl,'#8a5a3c','#5a3a28'][k])+(face?cr(-58,-70,116,40,[C.pl,'#8a5a3c','#5a3a28'][k],6,'')+`<circle cx="-22" cy="-4" r="8" fill="${C.pl}"/><circle cx="22" cy="-4" r="8" fill="${C.pl}"/>`+(k==2?`<ellipse cx="0" cy="30" rx="11" ry="14" fill="${C.pl}"/>`:`<path d="M-22 20q22 22 44 0" stroke="${C.pl}" stroke-width="7" fill="none" stroke-linecap="round"/>`):cr(-20,54,40,40,c,3,''))});
const seat=i=>M('seat'+i,()=>{S(290+i);return cr(-150,-240,300,248,C.td,8)+cr(-124,-216,248,198,C.tm,6,'s2')});
const bigscreen=()=>M('big',()=>{S(299);return cr(214,556,652,336,C.pl,6,'s2')+cr(236,578,608,292,C.p2,5,'')+poly([[494,654],[494,794],[618,724]],C.gd,'s2')});
const coin=i=>M('co'+i%4,()=>{S(310+i%4);return blob(0,0,25,C.g2)+blob(0,0,18,C.gd,'')});
const step=(t,times)=>{let n=0,k=1;times.forEach((a,i)=>{if(t>=a+.1)n=i+1;k+=.28*Math.sin(P(t,a,.3)*Math.PI)});return[n,k]};
window.draw=t=>{t=Math.floor(t*15+.001)/15;let b=room();
 const up=[W(2,.5),W(2,.68),W(2,.86)],dn=W(4,.3),pu=[W(4,.7),W(4,.82),W(4,.94)],X0=s(5)-.6,fold=io(P(t,X0,.45)),hom=back(P(t,X0+.35,.45));
 // 1. the counter: a ticket, a popcorn, and a line of people
 if(fold<1){const[tn,tk]=step(t,[...up,dn]),[pn,pk]=step(t,pu),tb=out(P(t,s(2)-.35,.35)),bb=out(P(t,s(2)-.2,.35));
  let c=vendor(t);if(tb>0)c+=G(ticket(['$10','$12','$14','$16','$10'][tn]),330,lp(300,CT,tb),tk*lp(1,1.1,tn%4/3));
  const big=lp(.86,1.28,io(P(t,pu[0],pu[2]-pu[0]+.25)));if(bb>0)c+=G(bucket(['$4','$6','$8','$10'][pn]),770,lp(200,CT,bb),big*(1+(pk-1)*.4));
  c+=counter();b+=G(`<g transform="translate(0 -1262)">${c}</g>`,0,1262,1,0,1-fold)}
 // 2. the seats: popcorn money pays for part of your ticket
 if(hom>0){const face=t>W(5,.8),n=[0,1,2].map(i=>W(5,.5)+i*.42),[sn,sk]=step(t,n.map(a=>a+.5));
  const bob=Math.sin(t*3)*3;let c=bigscreen();
  c+=G(head(2,face),325,950+bob*.5,face?1.06:1)+G(head(1,face),632,950-bob*.5);
  c+=G(seat(0),325,1256)+G(seat(1),632,1256)+G(bucket('$10'),838,1240,1.2,Math.sin(t*4)*1.5);
  c+=G(tag('you',0,0,1,150,58,C.wh,C.pl),325,842,back(P(t,s(5)+.25,.3)));
  c+=G(M('st'+sn,()=>{S(320);return cr(-104,-62,208,136,TC,5,'s2')+T(0,-22,30,'your seat',C.pl)+T(0,52,74,['$16','$14','$12','$10'][sn],C.tm)}),325,1130,sk);
  n.forEach((a,j)=>{for(let i=0;i<5;i++){const q=P(t,a+i*.05,.5);if(q>0&&q<1)c+=G(coin(i),lp(820,325+(rnd(i+j*5)-.5)*90,q),lp(960,1110,q)-Math.sin(q*Math.PI)*150)}});
  b+=G(`<g transform="translate(0 -1256)">${c}</g>`,0,1256,1,0,hom)}
 // facade opens on line 1, closes on line 6
 const op=io(P(t,e(1)+.05,.85)),cz=io(P(t,s(6)+.15,.8)),o=op*(1-cz);
 if(o<1)b+=G(facade(-1),-o*760,o*60,1,-o*14)+G(facade(1),o*760,o*60,1,o*14);
 const ct=P(t,s(1)+.1,e(1)-s(1)+.05);
 if(t<e(1)+.12&&ct>0){const yy=lp(1330,470,ct);b+=`<path d="M540 ${yy-150}V1262" stroke="${C.wh}" stroke-width="7"/>`+G(scissors(9+13*Math.abs(Math.sin(t*13))),540,yy,1.15)}
 // the crowd: leaves when the ticket goes up, comes back when it drops
 const lv=s(3)+.25,bk=dn+.15;
 if(t>s(2)-.2&&fold<1)[...Array(10).keys()].sort((a,c)=>a%2-c%2).forEach(i=>{const x0=150+i*86,side=i<5?-1:1,go=![3,6].includes(i),k=back(P(t,s(2)-.15+i*.04,.25))*(1-fold);if(k<=0)return;
  const a=go?P(t,lv+rnd(i+3)*.35,1.0):0,c=go?P(t,bk+rnd(i+7)*.2,.65):0,q=io(a)*(1-io(c)),mv=(a>0&&a<1)||(c>0&&c<1);
  b+=G(person([C.p2,C.mt,C.gd,C.tm,C.wh][i%5],i),x0+side*q*760,1318+(i%2)*44-(mv?Math.abs(Math.sin(t*15+i))*20:0),k*1.25,mv?Math.sin(t*15+i)*8:0)});
 S(3);b+=G(cr(-320,-76,640,152,C.tm,8)+T(0,42,122,'MOVIES',C.wh),540,350,1,-1.5);
 // popcorn bursts out of the giant bucket
 const bt=e(5)+.15;if(t>bt)for(let i=0;i<44;i++){const q=t-bt-rnd(i+3)*.45;if(q<0)continue;const X=838+(rnd(i+50)-.62)*1150*q,Y=900-(650+rnd(i+90)*520)*q+950*q*q;if(Y<1990)b+=G(pop(26+rnd(i)*16,i),X,Y,1,rnd(i)*360+q*200)}
 const hb=P(t,s(1)-.1,.45);if(hb<1)b+=G(bucket('$10'),540,lp(1250,2500,hb*hb)-Math.sin(hb*Math.PI)*200,2.15*(1+.03*Math.sin(t*9)),Math.sin(t*7)*2.5);
 b+=nameCard(t,s(6)+.95);
 const fp=t<s(4)?['Prices are examples.']:['Prices are examples. The idea is from a 2009 study of one cinema','chain in Spain: pricier snacks help keep tickets cheaper.'];
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" font-family="Bagel Fat One">${DEFS}<rect width="1080" height="1920" fill="${C.bg}"/>${stat()}${b}<rect width="1080" height="1920" fill="url(#grp)"/>${caption(t)}${t>s(2)&&t<s(6)?fp.map((l,i)=>`<text x="540" y="${1526+i*32}" font-family="NP" font-weight="600" font-size="27" text-anchor="middle" fill="${C.pl}">${l}</text>`).join(''):''}</svg>`};

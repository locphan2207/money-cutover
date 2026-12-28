// The stack is to scale with the plane: $20B in $100 bills is about 71,700 feet, planes cruise near 36,000.
const GY=1258,W=(i,f)=>lp(s(i),e(i),f),PX=330,PY=880,BY=PY-150,AX=800,H=7000,TOP=GY-150;
const memo={},M=(k,f)=>memo[k]??(memo[k]=f());
const wide=(y,c,a,k,to=4600,st=90)=>{let p=[[-3400,to]];for(let x=-3400;x<=4500;x+=st)p.push([x,y+Math.sin(x/(st*2.1)+k)*a+jt(a*.1+3)]);p.push([4500,to]);return poly(p,c)};
const sky=()=>M('sky',()=>{S(1);let b=cr(-3400,-9000,7900,7600,C.pl,9,'');b+=wide(-4700,C.p2,130,1,700,300)+wide(-3000,'#a63f64',130,2,700,300)+wide(-1500,C.b3,110,0,700,300)+wide(-350,C.bg,90,3,1300,300);
 for(let i=0;i<46;i++)b+=G(blob(0,0,16+rnd(i)*20,C.wh,''),-3000+rnd(i+20)*7000,-8300+rnd(i+70)*3100);return b+wide(620,C.b2,60,0,1300)});
const ground=()=>M('ground',()=>{S(2);return wide(GY,C.b3,3,2,9000)+wide(1650,'#c24f72',26,1,9000)+wide(2130,'#a63f64',26,3,9000)});
const lens=()=>`<circle r="13" fill="none" stroke="${C.pl}" stroke-width="7"/><path d="M10 10L22 22" stroke="${C.pl}" stroke-width="8" stroke-linecap="round"/>`;
const sbox=(txt='')=>M('sbox'+txt,()=>{S(20);return cr(-125,-33,250,66,C.wh,3,'s2')+G(lens(),-94,-4,.9)+(txt?T(22,12,txt.length>4?33:38,txt,C.pl):'')});
const phone=()=>M('phone',()=>{S(21);return cr(-150,-312,300,624,C.pl,5)+cr(-134,-294,268,588,C.b2,4,'')+cr(-42,-284,84,20,C.pl,4,'')});
const shoe=c=>M('shoe'+c,()=>{S(22);return poly([[-52,-40],[-20,-44],[-4,-20],[42,-6],[56,18],[-54,18]],c,'')+cr(-56,16,114,12,C.pl,2,'')+cr(-16,-28,18,6,C.wh,1,'')+cr(-6,-16,18,6,C.wh,1,'')});
const ad=(c,i)=>M('ad'+i,()=>{S(30+i);return cr(-122,-58,244,116,C.wh,4,'s2')+G(shoe(c),-38,6,1)+cr(56,-44,50,34,C.gd,2,'')+T(81,-18,26,'ad',C.pl)+cr(44,8,64,10,C.b2,1,'')+cr(44,28,44,10,C.b2,1,'')});
const person=(c,k,h)=>M('p'+c+k+h,()=>{S(60+k);const sk=['#c98d5e','#8a5a3c','#f0c39a'][k%3];return cr(-29,-76,58,76,c,4,'s2')+(h?cr(-38,-118,12,56,c,2,'')+cr(26,-118,12,56,c,2,''):'')+blob(0,-94,23,sk,'')+`<circle cx="-8" cy="-94" r="3" fill="${C.pl}"/><circle cx="8" cy="-94" r="3" fill="${C.pl}"/><path d="M-8 -85q8 7 16 0" stroke="${C.pl}" stroke-width="3" fill="none" stroke-linecap="round"/>`});
const facade=side=>M('front'+side,()=>{S(40);const L0=side<0;let z=[];for(let i=0;i<=16;i++)z.push([540+(i%2?9:-7)+jt(3),400+i*53.5]);
 let b=poly(L0?[[52,404],[300,396],...z,[300,1262],[46,1256],[58,820]]:[...z,[800,1258],[1034,1262],[1024,830],[1030,398],[780,406]],C.mt);S(41);
 for(let r=0;r<3;r++)for(let c=0;c<2;c++){const x=(L0?100:610)+c*180,y=520+r*170;b+=cr(x,y,150,120,C.wh,4,'s2')+cr(x+12,y+12,126,96,(r+c)%2?C.pl:C.p2,3,'')+((r*2+c+(L0?0:1))%3==0?G(sbox(),x+75,y+60,.4):'')}
 return b+(L0?cr(392,1020,142,240,C.pl,4,'s2')+cr(500,1120,14,60,C.gd,2,''):cr(547,1020,142,240,C.pl,4,'s2')+cr(566,1120,14,60,C.gd,2,''))});
const room=()=>M('room',()=>{S(5);let b=cr(56,404,968,854,C.p2,9)+cr(96,448,888,810,C.tm,8)+cr(128,490,824,768,C.wh,7);S(6);
 return b+cr(500,500,424,478,C.b2,5,'s2')+cr(PX-120,PY+308,240,72,C.td,4,'s2')+cr(PX-145,PY+298,290,26,C.tm,3,'s2')});
const crateB=()=>M('crateB',()=>{S(70);return cr(AX-140,TOP-22,280,172,'#8a5a3c',5)});
const crate=()=>M('crate',()=>{S(71);let b='';for(let i=0;i<3;i++)b+=cr(AX-150,TOP+4+i*50,300,42,'#c98d5e',4,'s2');return b+cr(AX-88,TOP+28,176,84,C.wh,4,'s2')+T(AX,TOP+90,58,'Apple',C.tm)});
const coin=i=>M('co'+i%5,()=>{S(180+i%5);return blob(0,0,21,C.g2)+blob(0,0,15,C.gd,'')});
const bills=()=>M('bills',()=>{let b='';for(let i=0;i<58;i++){S(500+i);const y=TOP-(i+1)*(H-150)/58;b+=cr(AX-92+jt(6),y,184,(H-150)/58+3,i%2?C.mt:'#7cc7b1',5,i%4?'':'s2')+cr(AX-20+jt(5),y+5,40,(H-150)/58-8,i%2?C.gd:C.wh,3,'')}return b});
const plane=()=>M('plane',()=>{S(80);let b=poly([[-520,-250],[-400,-250],[-270,-50],[-460,-40]],C.tm)+poly([[-500,-60],[380,-70],[500,-30],[540,20],[480,60],[-380,70],[-520,0]],C.wh)+poly([[-40,20],[110,20],[-130,250],[-220,250]],C.tm);for(let i=0;i<8;i++)b+=cr(-260+i*76,-36,36,40,C.pl,3,'');return b+cr(400,-36,64,40,C.pl,4,'')});
const cloud=k=>M('cloud'+k,()=>{S(85+k);return blob(-220,30,150,C.wh,'')+blob(0,-40,220,C.wh)+blob(230,30,170,C.wh,'')});
// camera: time, x, y in the world, y on screen, zoom
const Z1=.158,K=[[0,540,GY,GY,1],[s(4)+.35,540,GY,GY,1],[W(5,.62),540,GY,1318,Z1],[s(6)-.55,540,GY,1318,Z1],[s(6)+.45,PX+20,BY,800,2.3],[s(8)-.1,PX+20,BY,800,2.3],[s(8)+.7,540,GY,GY,1],[99,540,GY,GY,1]];
const cam=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],q=io(P(t,a[0],b[0]-a[0]));return[lp(a[1],b[1],q),lp(a[2],b[2],q),lp(a[3],b[3],q),Math.exp(lp(Math.log(a[4]),Math.log(b[4]),q))]};
const scis=op=>[-1,1].map(d=>`<g transform="rotate(${d*op})">${poly([[-9*d,0],[13*d,-20],[4*d,-190],[-7*d,-150]],C.wh)}${poly([[-6*d,-8],[10*d,-8],[-26*d,90],[-44*d,80]],C.gd,'s2')}<circle cx="${-46*d}" cy="118" r="38" fill="none" stroke="${C.gd}" stroke-width="20" filter="url(#s2)"/></g>`).join('')+`<circle r="9" fill="${C.pl}"/>`;
const sign=()=>M('sign',()=>{S(3);return G(cr(-280,-76,560,152,C.tm,8)+T(0,42,116,'SEARCH',C.wh),540,350,1,-1.5)});
const art=s(8)+.55; // the box leaves the phone and becomes a museum piece
window.draw=t=>{t=Math.floor(t*15+.001)/15;const[cx,wy,sy,z]=cam(t);
 let b=sky();
 if(t>s(4)&&t<s(6)+.6){[[-1700,-900,1.3,0],[2300,-1700,1.5,1],[-1300,-2300,1,2]].forEach(([x,y,k,i])=>b+=G(cloud(i),x+(t-s(4))*70,y,k));b+=G(plane(),lp(-2300,2700,P(t,W(5,.45),s(6)+.3-W(5,.45))),GY-H*.5+Math.sin(t*4)*30,1.35,-2)}
 b+=room();
 const typed='new shoes'.slice(0,Math.floor(P(t,s(2)+.3,1.0)*9.99)),inPhone=t<art,settle=t>s(6)-.3;
 const away=1-io(P(t,art-.1,.45));
 b+=G(phone()+(settle?M('apps',()=>{let b='';for(let i=0;i<12;i++){S(700+i);b+=cr(-116+(i%4)*62,-86+Math.floor(i/4)*78,48,48,[C.tm,C.mt,C.wh,C.p2,C.gd][(i*2+Math.floor(i/4))%5],4,'s2')}return b}):''),PX,PY+(1-away)*300,away)+(inPhone?G(sbox(settle?'':typed),PX,BY,1+.05*Math.sin(P(t,s(6)+1.5,.5)*Math.PI)):'');
 if(!settle)[C.tm,C.mt,C.p2].forEach((c,i)=>{const k=back(P(t,W(2,.42)+i*.13,.3));if(k>0)b+=G(ad(c,i),PX,PY-26+i*126,k)});
 // settings: the list opens, then folds away
 const ls=back(P(t,s(7)+.35,.35))*(1-P(t,W(7,.6),.3));
 if(ls>0)b+=G(M('list',()=>{S(90);let b=cr(-125,0,250,232,C.wh,4,'s2');['Google','Bing','DuckDuckGo'].forEach((l,i)=>{b+=T(-66,50+i*70,30,l,C.pl,'start')+`<circle cx="-94" cy="${40+i*70}" r="13" fill="${i?C.b2:C.tm}"/>`+(i?cr(-108,4+i*70,216,3,C.b2,1,''):`<path d="M-100 40l5 6l8 -12" stroke="${C.wh}" stroke-width="4" fill="none"/>`)});return b}),PX,BY+44,1,0,ls);
 // 100 coins, 36 fall into the Apple crate
 if(t<art-.1)b+=crateB();const c0=W(2,.62),gone=P(t,s(4)-.1,.3);
 if(t>c0&&gone<1)for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),x=532+c*40,y=536+r*44,q=out(P(t,c0+(c+r)*.035,.45)),fall=i>=64?P(t,W(3,.25)+rnd(i)*.5,.45):0;if(q<=0)continue;if(fall>=1)continue;
   b+=G(coin(i),lp(lp(PX,x,q),AX+(rnd(i+9)-.5)*180,fall),lp(lp(PY,y,q),TOP+20,fall*fall),q*(1-gone))}
 const g=io(P(t,s(4)+.3,W(5,.62)-s(4)-.3)),fold=io(P(t,s(6)-.5,.5));
 if(t>s(4)+.3&&fold<1){const h=Math.max(1,(H-150)*g*(1-fold));b+=`<clipPath id="grow"><rect x="${AX-140}" y="${TOP-h}" width="280" height="${h+160}"/></clipPath><g clip-path="url(#grow)">${G(bills(),0,h<H-151?H-150-h:0)}</g>`}
 b+=(away>0?G(crate(),AX,GY,away,0).replace('translate('+AX.toFixed(1)+' '+GY.toFixed(1)+')','translate('+(AX-AX*away).toFixed(1)+' '+(GY-GY*away).toFixed(1)+')'):'')+ground();
 const k36=back(P(t,W(3,.3),.3))*(1-P(t,s(4)-.1,.2)),k100=back(P(t,W(2,.72),.3))*(1-P(t,s(3)-.1,.2));
 if(k100>0)b+=tag('$100',712,1012,k100,250,92);
 if(k36>0)b+=tag('$36',566,1130,k36,156,78,C.wh,C.tm);
 // museum piece
 const m=io(P(t,art,.6));
 if(m>0&&t<s(10)+1.2){const x=lp(PX,540,m),y=lp(BY,770,m),k=lp(1,2.35,m),fr=back(P(t,s(9)+.15,.35)),pl=back(P(t,W(9,.42),.35));
  if(fr>0)b+=G(M('frame',()=>{S(95);let b=cr(-385,-165,770,330,C.g2,8)+cr(-362,-142,724,284,C.gd,7,'')+cr(-328,-108,656,216,C.pl,6,'');[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,c])=>b+=blob(a*362,c*142,34,C.g2));return b}),540,770,fr);
  b+=G(sbox(),x,y,k)+(pl>0?tag('$20 billion',540,985,pl,390,76,C.wh,C.tm):'');
  for(let i=0;i<6;i++){const q=back(P(t,s(9)+.3+i*.07,.3));if(q>0)b+=G(person([C.tm,C.p2,C.mt,C.td,C.b2,C.p2][i],i%3,t>W(9,.42)),180+i*144,GY+lp(150,0,q)+(t>W(9,.42)?-Math.abs(Math.sin(t*8+i))*10:0),1.5)}
  if(fr>0)b+=M('g2',()=>{S(2);return wide(GY,C.b3,3,2)+wide(1650,'#c24f72',26,1)})}
 const op=io(P(t,e(1)+.05,.85)),cz=io(P(t,s(10)+.15,.8)),o=op*(1-cz);if(o<1)b+=G(facade(-1),-o*760,o*60,1,-o*14)+G(facade(1),o*760,o*60,1,o*14);
 const ct=P(t,s(1)+.1,e(1)-s(1)+.05);if(t<e(1)+.12&&ct>0){const y=lp(1330,470,ct);b+=`<path d="M540 ${y-150}V1262" stroke="${C.pl}" stroke-width="7"/>`+G(scis(9+13*Math.abs(Math.sin(t*13))),540,y,1.15)}
 b+=sign();
 if(t>s(4)+.3&&fold<1&&g>.02){const h=(H-150)*g*(1-fold);b+=`<clipPath id="front"><rect x="${AX-140}" y="${TOP-h}" width="280" height="${Math.max(1,Math.min(h,h-(TOP-440)))}"/></clipPath>`+(h>TOP-440?`<g clip-path="url(#front)">${G(bills(),0,H-150-h)}</g>`:'')}
 const hb=P(t,s(1)-.1,.5);if(hb<1)b+=G(phone()+G(sbox('$?'),0,-60,1.02)+[C.tm,C.mt].map((c,i)=>G(ad(c,i),0,70+i*130,1)).join(''),540,lp(850,2500,hb*hb)-Math.sin(hb*Math.PI)*160,1.42*(1+.015*Math.sin(t*9)),Math.sin(t*7)*2-3);
 b+=nameCard(t,s(10)+.95);
 // labels that keep their size while the camera is far away
 let u='';const far=1-P(t,s(6)-.6,.2),k20=back(P(t,W(4,.62),.35))*far,k13=back(P(t,W(5,.3),.3))*far,kp=back(P(t,W(5,.72),.3))*far;
 if(k20>0)u+=tag('$20 billion',300,250,k20,430,84,C.wh,C.tm);if(k13>0)u+=tag('13.6 miles',300,365,k13,330,62);if(kp>0)u+=tag('planes',890,765,kp,220,58,C.wh,C.pl);
 const fp=t<s(4)?['Ads from searches in Safari. The 36% share comes','from 2023 court testimony.']:t<s(6)+.1?['2022, from US court documents. Bill thickness: 0.0043 inches.','Planes: about 36,000 feet. Building not to scale.']:['A US judge banned exclusive deals, but not the payments.','Appeals were still pending in late 2026.'];
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" font-family="Bagel Fat One">${DEFS}<rect width="1080" height="1920" fill="${C.bg}"/><g transform="translate(540 ${sy}) scale(${z}) translate(${-cx} ${-wy})">${b}</g>${u}<rect width="1080" height="1920" fill="url(#grp)"/>${caption(t)}${t>s(2)&&t<s(8)-.1?(t>s(6)+.1?M('strip',()=>{S(800);return cr(150,1494,780,80,C.wh,4,'s2')}):'')+fp.map((l,i)=>`<text x="540" y="${1526+i*32}" font-family="NP" font-weight="600" font-size="27" text-anchor="middle" fill="${t>s(6)+.1?C.pl:C.wh}">${l}</text>`).join(''):''}</svg>`};

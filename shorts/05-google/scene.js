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
const room=()=>M('room',()=>{S(5);return cr(56,404,968,854,C.p2,9)+cr(96,448,888,810,C.tm,8)+cr(128,490,824,768,C.wh,7)});
const shelf=()=>M('shelf',()=>{S(6);return cr(-120,-68,240,72,C.td,4,'s2')+cr(-145,-78,290,26,C.tm,3,'s2')});
// three doors, one for each search engine
const DX=[262,540,818],DN=['Google','Bing','DuckDuckGo'];
const door=i=>M('door'+i,()=>{S(110+i);return cr(-118,-430,236,436,[C.tm,C.mt,C.gd][i],5,'s2')+cr(-86,-320,172,326,C.pl,4,'')+cr(-104,-416,208,76,C.wh,4,'s2')+T(0,-364,[50,56,33][i],DN[i],C.pl)});
// nobody touches the setting, so a spider moves in
const web=()=>M('web',()=>{let b='';const o=[125,0],R=[-250,-205,-158,-112,-62,-14].map((d,i)=>[-250+i*50,[8,70,134,190,226,236][i]]);
 R.forEach(p=>b+=`<path d="M${o[0]} ${o[1]}L${p[0]+125} ${p[1]}"/>`);
 [.25,.45,.65,.85].forEach(k=>{b+=`<path d="M${R.map(p=>`${lp(o[0],p[0]+125,k)} ${lp(o[1],p[1],k)}`).join('L')}"/>`});return`<g stroke="${C.p2}" stroke-width="3" fill="none" stroke-linecap="round">${b}</g>`});
const spider=()=>M('spider',()=>{S(97);let b='';for(const d of[-1,1])for(let i=0;i<4;i++)b+=`<path d="M0 0L${d*22} ${-16+i*8}L${d*32} ${-4+i*11}" stroke="${C.pl}" stroke-width="4" fill="none"/>`;return b+blob(0,0,17,C.pl,'')+'<circle cx="-6" cy="3" r="4" fill="#fff"/><circle cx="6" cy="3" r="4" fill="#fff"/>'});
const crateB=()=>M('crateB',()=>{S(70);return cr(AX-140,TOP-22,280,172,'#8a5a3c',5)});
const crate=()=>M('crate',()=>{S(71);let b='';for(let i=0;i<3;i++)b+=cr(AX-150,TOP+4+i*50,300,42,'#c98d5e',4,'s2');return b+cr(AX-88,TOP+28,176,84,C.wh,4,'s2')+T(AX,TOP+90,58,'Apple',C.tm)});
const coin=i=>M('co'+i%5,()=>{S(180+i%5);return blob(0,0,21,C.g2)+blob(0,0,15,C.gd,'')});
const bills=()=>M('bills',()=>{let b='';for(let i=0;i<58;i++){S(500+i);const y=TOP-(i+1)*(H-150)/58;b+=cr(AX-92+jt(6),y,184,(H-150)/58+3,i%2?C.mt:'#7cc7b1',5,i%4?'':'s2')+cr(AX-20+jt(5),y+5,40,(H-150)/58-8,i%2?C.gd:C.wh,3,'')}return b});
const plane=()=>M('plane',()=>{S(80);let b=poly([[-520,-250],[-400,-250],[-270,-50],[-460,-40]],C.tm)+poly([[-500,-60],[380,-70],[500,-30],[540,20],[480,60],[-380,70],[-520,0]],C.wh)+poly([[-40,20],[110,20],[-130,250],[-220,250]],C.tm);for(let i=0;i<8;i++)b+=cr(-260+i*76,-36,36,40,C.pl,3,'');return b+cr(400,-36,64,40,C.pl,4,'')});
const cloud=k=>M('cloud'+k,()=>{S(85+k);return blob(-220,30,150,C.wh,'')+blob(0,-40,220,C.wh)+blob(230,30,170,C.wh,'')});
// camera: time, x, y in the world, y on screen, zoom
const A0=W(5,.2),A1=e(5)-.1,HB=e(5)+1.3,Z1=.158,K=[[0,540,GY,GY,1],[s(2)-.3,540,GY,GY,1],[s(2)+.45,PX+15,BY,760,2.1],[e(3)+.15,PX+15,BY,760,2.1],[s(4)-.05,540,GY,GY,1],[A0+.05,540,GY,GY,1],[A1,540,GY,1318,Z1],[HB,540,GY,1318,Z1],[HB+.9,540,GY,GY,1],[99,540,GY,GY,1]];
const cam=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],q=io(P(t,a[0],b[0]-a[0]));return[lp(a[1],b[1],q),lp(a[2],b[2],q),lp(a[3],b[3],q),Math.exp(lp(Math.log(a[4]),Math.log(b[4]),q))]};
const scis=op=>[-1,1].map(d=>`<g transform="rotate(${d*op})">${poly([[-9*d,0],[13*d,-20],[4*d,-190],[-7*d,-150]],C.wh)}${poly([[-6*d,-8],[10*d,-8],[-26*d,90],[-44*d,80]],C.gd,'s2')}<circle cx="${-46*d}" cy="118" r="38" fill="none" stroke="${C.gd}" stroke-width="20" filter="url(#s2)"/></g>`).join('')+`<circle r="9" fill="${C.pl}"/>`;
const sign=()=>M('sign',()=>{S(3);return G(cr(-280,-76,560,152,C.tm,8)+T(0,42,116,'SEARCH',C.wh),540,350,1,-1.5)});
window.draw=t=>{t=Math.floor(t*15+.001)/15;const[cx,wy,sy,z]=cam(t);let b=sky();
 if(t>s(5)&&t<HB+.95){[[-1700,-900,1.3,0],[2300,-1700,1.5,1],[-1300,-2300,1,2]].forEach(([x,y,k,i])=>b+=G(cloud(i),x+(t-s(5))*70,y,k));b+=G(plane(),lp(-2300,2700,P(t,W(5,.5),HB+.5-W(5,.5))),GY-H*.5+Math.sin(t*4)*30,1.35,-2)}
 b+=room();
 // 1. the phone, with Google already picked
 const ph=1-io(P(t,e(3)+.35,.35));
 if(ph>0){const pick=back(P(t,W(2,.62),.35)),ls=back(P(t,s(2)+.45,.35)),wb=out(P(t,W(3,.5),.7)),sp=out(P(t,W(3,.72),.6)),nud=Math.sin(P(t,W(3,.12),.45)*Math.PI);
  let q=G(shelf(),0,378)+phone()+T(0,-202,62,'Google',C.wh)+G(sbox(),0,-150);
  if(ls>0)q+=G(M('list',()=>{S(90);let b=cr(-125,0,250,232,C.wh,4,'s2');for(let i=1;i<3;i++)b+=cr(-108,4+i*70,216,3,C.b2,1,'');return b}),0,-106,1,0,ls);
  if(ls>.8)DN.forEach((l,i)=>{const y=-106+40+i*70;q+=G(`<circle r="13" fill="${C.b2}"/>`+(i?'':G(`<circle r="15" fill="${C.tm}"/><path d="M-7 0l5 6l9 -12" stroke="${C.wh}" stroke-width="4" fill="none"/>`,0,0,Math.max(0,pick))),-94,y)+T(-66+(i?nud*10:0),y+10,30,l,C.pl,'start')});
  if(wb>0)q+=`<clipPath id="wb"><circle cx="125" cy="0" r="${360*wb}"/></clipPath>`+G(`<g clip-path="url(#wb)">${web()}</g>`,0,-106);
  if(sp>0)q+=`<path d="M66 -106V${lp(-106,62,sp)}" stroke="${C.p2}" stroke-width="3"/>`+G(spider(),66,lp(-106,62,sp)+(sp>=1?Math.sin(t*3)*4:0),1.1,Math.sin(t*5)*6);
  b+=G(q,PX,lp(GY,PY,ph),ph)}
 // 2. three doors. The crowd goes wherever Apple points
 const di=i=>back(P(t,s(4)-.15+i*.1,.35))*(i?1-io(P(t,s(5)-.55,.35)):1);
 DX.forEach((x,i)=>{const k=di(i);if(k>0)b+=G(door(i),x,GY,1,0,k)});
 const cd=out(P(t,s(5)-.2,.4)),cy=lp(-900,0,cd);
 if(cd>0)b+=G(crateB(),0,cy);
 const g=io(P(t,A0,A1-A0)),fold=io(P(t,HB,.55)),h=(H-150)*g*(1-fold);
 if(t>A0&&fold<1)b+=`<clipPath id="grow"><rect x="${AX-140}" y="${TOP-Math.max(1,h)}" width="280" height="${Math.max(1,h)+160}"/></clipPath><g clip-path="url(#grow)">${G(bills(),0,h<H-151?H-150-h:0)}</g>`;
 if(cd>0)b+=G(crate(),0,cy);
 b+=ground();
 if(t>s(4)-.1){const m1=W(4,.36),m2=W(4,.72),ps=[];
  for(let i=0;i<10;i++){const k=back(P(t,s(4)+.05+i*.035,.25)),x0=165+i*83,row=i%2;let x=x0,mv=0;
   if(i<7){const o=(i-3)*36,j=rnd(i+5)*.15,a=io(P(t,m1+j,.5)),c=io(P(t,m2+j,.6));x=lp(lp(x0,DX[1]+o,a),DX[0]+o,c);mv=(a>0&&a<1)||(c>0&&c<1)}
   else x=DX[[0,1,2][i-7]]+[-20,80,20][i-7];
   const out2=i>7?1-io(P(t,s(5)-.55,.35)):1-io(P(t,s(6)+.25,.35));
   if(k*out2>0)ps.push([row,G(person([C.tm,C.p2,C.mt,C.gd,C.pl][i%5],i,t>m2+.7&&i<8),x,GY+4+row*46-(mv?Math.abs(Math.sin(t*16+i))*22:0),k*out2*1.12,mv?Math.sin(t*16+i)*7:0)])}
  ps.sort((a,c)=>a[0]-c[0]).forEach(p=>b+=p[1]);
  const pk=back(P(t,W(4,.2),.3))*(1-P(t,s(5)-.55,.25)),px=lp(DX[1],DX[0],io(P(t,m2-.2,.4)));
  if(pk>0)b+=G(M('pick',()=>{S(120);return poly([[-34,30],[34,30],[0,88]],C.pl)+cr(-150,-50,300,92,C.pl,5,'s2')+T(0,13,46,'Apple’s pick',C.gd)}),px,718-Math.sin(io(P(t,m2-.2,.4))*Math.PI)*70+Math.sin(t*6)*5,pk)}
 const op=io(P(t,e(1)+.05,.85)),cz=io(P(t,s(6)+.15,.8)),o=op*(1-cz);if(o<1)b+=G(facade(-1),-o*760,o*60,1,-o*14)+G(facade(1),o*760,o*60,1,o*14);
 const ct=P(t,s(1)+.1,e(1)-s(1)+.05);if(t<e(1)+.12&&ct>0){const y=lp(1330,470,ct);b+=`<path d="M540 ${y-150}V1262" stroke="${C.pl}" stroke-width="7"/>`+G(scis(9+13*Math.abs(Math.sin(t*13))),540,y,1.15)}
 b+=sign();
 if(t>A0&&h>TOP-440&&fold<1)b+=`<clipPath id="front"><rect x="${AX-140}" y="${TOP-h}" width="280" height="${h-(TOP-440)}"/></clipPath><g clip-path="url(#front)">${G(bills(),0,H-150-h)}</g>`;
 const hb=P(t,s(1)-.1,.5);if(hb<1)b+=G(phone()+G(sbox('$?'),0,-60,1.02)+[C.tm,C.mt].map((c,i)=>G(ad(c,i),0,70+i*130,1)).join(''),540,lp(850,2500,hb*hb)-Math.sin(hb*Math.PI)*160,1.42*(1+.015*Math.sin(t*9)),Math.sin(t*7)*2-3);
 b+=nameCard(t,s(6)+.95);
 // labels that keep their size while the camera is far away
 let u='';const far=1-P(t,HB-.05,.2),k20=back(P(t,W(5,.6),.35))*far,kp=back(P(t,e(5)+.1,.3))*far;
 if(k20>0)u+=tag('$20 billion',300,250,k20,430,84,C.wh,C.tm);if(kp>0)u+=tag('planes',890,765,kp,220,58,C.wh,C.pl);
 const near=t<e(3)+.3,fp=near?['This is Safari, the iPhone’s own browser.']:t<s(5)-.1?['Google’s own 2020 estimate: without this spot, it would lose','60 to 80% of its searches on Apple devices.']:['2022, from US court documents. Stack of $100 bills, to scale','with how high planes fly. Building not to scale.'];
 const sm=t>s(2)+.4&&t<s(6)&&!(t>e(3)+.3&&t<s(4)-.05);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" font-family="Bagel Fat One">${DEFS}<rect width="1080" height="1920" fill="${C.bg}"/><g transform="translate(540 ${sy}) scale(${z}) translate(${-cx} ${-wy})">${b}</g>${u}<rect width="1080" height="1920" fill="url(#grp)"/>${caption(t)}${sm?(near?M('strip',()=>{S(800);return cr(230,1494,620,48,C.wh,4,'s2')}):'')+fp.map((l,i)=>`<text x="540" y="${1526+i*32}" font-family="NP" font-weight="600" font-size="27" text-anchor="middle" fill="${near?C.pl:C.wh}">${l}</text>`).join(''):''}</svg>`};

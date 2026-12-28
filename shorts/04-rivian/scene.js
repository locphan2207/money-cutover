// Depth is to scale: 20 pixels = $1,000 per vehicle.
const GY=1258,D1=204,UP=272,D3=1726,ROWS=14,RH=D3/ROWS,W=(i,f)=>lp(s(i),e(i),f);
const memo={},M=(k,f)=>memo[k]??(memo[k]=f());
const wide=(y,c,a,k)=>{let p=[[-900,4600],[-900,y]];for(let x=-900;x<=2000;x+=90)p.push([x,y+Math.sin(x/190+k)*a+jt(6)]);p.push([2000,4600]);return poly(p,c)};
const bg=()=>M('sky',()=>{S(1);return wide(620,C.b2,60,0)}),ground=()=>M('ground',()=>{S(2);return wide(GY,C.b3,3,2)+wide(1650,'#c24f72',26,1)+wide(2130,'#a63f64',26,3)+wide(2700,'#8a3258',30,2)});
// a pickup standing on 0,0, 480 wide
const truck=(c=C.mt,lab='')=>M('truck'+c+lab,()=>{S(15);const hub=x=>blob(x,-44,47,C.pl)+blob(x,-44,21,C.wh,'');
 return poly([[-238,-54],[-240,-120],[-40,-122],[-8,-190],[98,-192],[150,-128],[224,-114],[240,-92],[240,-50]],c)+cr(-238,-76,478,28,C.p2,3,'')+poly([[-18,-126],[8,-176],[42,-177],[42,-126]],C.pl,'')+poly([[54,-126],[54,-177],[92,-177],[130,-126]],C.pl,'')
 +cr(222,-108,15,28,C.gd,2,'')+cr(-240,-114,13,28,C.tm,2,'')+cr(-6,-108,28,7,C.pl,1,'')+cr(60,-108,28,7,C.pl,1,'')+hub(-146)+hub(142)+(lab?G(cr(-52,-34,104,68,C.wh,4,'s2')+T(0,20,56,lab,C.tm),-130,-108,1,-5):'')});
const person=(c,k,h)=>M('p'+c+k+h,()=>{S(60+k);const sk=['#c98d5e','#8a5a3c','#f0c39a'][k%3];return cr(-29,-76,58,76,c,4,'s2')+(h?cr(-38,-118,12,56,c,2,'')+cr(26,-118,12,56,c,2,''):'')+blob(0,-94,23,sk,'')+`<circle cx="-8" cy="-94" r="3" fill="${C.pl}"/><circle cx="8" cy="-94" r="3" fill="${C.pl}"/><path d="M-8 -85q8 7 16 0" stroke="${C.pl}" stroke-width="3" fill="none" stroke-linecap="round"/>`});
const facade=side=>M('front'+side,()=>{S(40);const L0=side<0;let z=[];for(let i=0;i<=16;i++)z.push([540+(i%2?9:-7)+jt(3),400+i*53.5]);
 let b=poly(L0?[[52,404],[300,396],...z,[300,1262],[46,1256],[58,820]]:[...z,[800,1258],[1034,1262],[1024,830],[1030,398],[780,406]],C.pl);S(41);
 b+=L0?cr(104,540,330,190,C.wh,6)+cr(124,560,290,150,C.b2,5,'s2')+G(truck(C.mt),269,702,.5):cr(646,540,330,190,C.wh,6)+cr(666,560,290,150,C.b2,5,'s2')+G(M('bolt',()=>{S(43);return poly([[14,-62],[-34,10],[-4,8],[-16,62],[36,-14],[6,-12]],C.gd)}),811,634,1);
 for(let i=0;i<6;i++)b+=L0?cr(182,800+i*76,351,68,i%2?C.mt:C.wh,4,'s2'):cr(547,800+i*76,351,68,i%2?C.mt:C.wh,4,'s2');return b});
const room=()=>M('room',()=>{S(5);let b=cr(56,404,968,854,C.p2,9)+cr(96,448,888,810,C.td,8)+cr(128,490,824,768,C.wh,7);S(6);
 b+=cr(190,580,320,240,C.p2,5,'s2')+cr(208,598,284,204,C.b2,4,'')+[[260,1],[330,.8],[440,1.15]].map(([x,k])=>G(M('pine'+k,()=>{S(8);return poly([[0,-130],[46,-60],[22,-60],[58,0],[-58,0],[-22,-60],[-46,-60]],C.mt)}),x,802,k)).join('')+cr(192,796,316,20,C.p2,3,'');
 b+=cr(580,580,310,240,C.pl,5,'s2');for(let i=0;i<3;i++)b+=G(truck([C.mt,C.wh,C.tm][i]),672,650+i*68,.28)+cr(760,624+i*68,96,14,C.b2,2,'')+cr(760,646+i*68,60,10,C.b3,2,'');return b});
const slab=i=>M('slab'+i%5,()=>{S(120+i%5);return cr(-252,-19,504,19,i%2?C.gd:C.g2,2,'s2')});
const block=(l,i)=>M('block'+l,()=>{S(300+i);return cr(-180,-92,360,92,[C.wh,C.tm,C.wh][i],5)+T(0,-22,72,l,[C.pl,C.wh,C.pl][i])});
const HIT=[W(6,.24),W(6,.35),W(6,.46)],DD=[-UP+D1,560,1130,D3],t2=W(3,.52),t9=s(9)-.05,YOU=W(8,.12);
// how far below the floor the wheels are
const dep=t=>{if(t<HIT[0]){const q=P(t,W(2,.42),.38),b=P(t,W(2,.42)+.38,.25);let d=D1*q*q-Math.sin(b*Math.PI)*22;for(let i=0;i<14;i++)d-=(i<13?20:12)*io(P(t,t2+.22+i*.1,.14));const h=t-W(5,.55);if(h>0&&t<s(6)-.05)d-=Math.abs(Math.sin(h*9))*34;return d}
 if(t<YOU){let d=DD[0];HIT.forEach((h,i)=>d=lp(d,DD[i+1],out(P(t,h,.28))));return d}
 return D3-RH*io(P(t,YOU,.4))-(D3-RH)*io(P(t,t9,1.75))};
const K=[[0,GY,1],[s(2)-.1,GY,1],[s(2)+.8,960,.9],[s(6)+.1,960,.9],[HIT[2]+.15,500,.48],[e(9)+.3,500,.48],[e(9)+1.05,GY,1],[99,GY,1]];
const cam=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],q=io(P(t,a[0],b[0]-a[0]));return[lp(a[1],b[1],q),Math.exp(lp(Math.log(a[2]),Math.log(b[2]),q))]};
const scis=op=>[-1,1].map(d=>`<g transform="rotate(${d*op})">${poly([[-9*d,0],[13*d,-20],[4*d,-190],[-7*d,-150]],C.wh)}${poly([[-6*d,-8],[10*d,-8],[-26*d,90],[-44*d,80]],C.gd,'s2')}<circle cx="${-46*d}" cy="118" r="38" fill="none" stroke="${C.gd}" stroke-width="20" filter="url(#s2)"/></g>`).join('')+`<circle r="9" fill="${C.pl}"/>`;
const PC=[C.tm,C.mt,C.wh,C.b2];
window.draw=t=>{t=Math.floor(t*15+.001)/15;const[gy,z]=cam(t),d=dep(t),close=io(P(t,e(9)+.35,.7)),party=t>W(5,.55)&&t<s(6)-.05;
 const hop=k=>party?-Math.abs(Math.sin((t-W(5,.55))*9+k))*46:0;
 let b=bg()+room()+G(person(C.tm,1,party),188,GY+hop(1),1.75)+G(person(C.p2,2,party),892,GY+hop(2),1.75)+ground();
 // the hole
 const F=t<HIT[0]?D1*io(P(t,W(2,.42)-.15,.3)):t<YOU?Math.max(D1,d):D3;
 if(F>1&&close<1){let h=M('hole'+Math.round(F/6),()=>{S(100);return cr(236,GY-3,608,F+24,C.pl,6,'s2')+cr(258,GY-3,564,F+6,'#2a0f3a',3,'')});
  if(t<HIT[0]+.2){const sq=1-P(t,HIT[0],.18);let st='';for(let i=0;i<14;i++){const q=io(P(t,t2+i*.1,.32));if(q>0)st+=G(slab(i),lp(110,540,q),lp(GY+110,GY+D1-i*20+(i==13?0:0),q),lp(.25,1,q),0,lp(.25,i<13?1:.6,q))}h+=sq<1?`<g transform="translate(0 ${GY+D1}) scale(1 ${Math.max(.02,sq)}) translate(0 ${-GY-D1})">${st}</g>`:st}
  if(t>YOU){const q=back(P(t,YOU,.35));h+=G(person(C.gd,0,1),540,GY+D3,q*1.02);
   for(let r=0;r<ROWS;r++)for(let c=0;c<7;c++){if(r==0&&c==3)continue;const y=GY+D3-r*RH;if(y-RH<GY+d-14&&r>0)continue;const k=r?1:back(P(t,t9+c*.03,.25));if(k>0)h+=G(person(PC[(r*3+c*5)%4],(r+c*2)%3,1),540+(c-3)*78,y,k*1.02)}}
  b+=close>0?`<g transform="translate(0 ${GY}) scale(1 ${1-close}) translate(0 ${-GY})">${h}</g>`:h}
 b+=G(truck(),540,GY+d,1.02,t>W(2,.42)&&t<W(2,.42)+.4?Math.sin(P(t,W(2,.42),.4)*Math.PI)*5:0);
 // costs land on the roof
 ['research','stores','staff'].forEach((l,i)=>{const q=P(t,HIT[i]-.3,.3),o=P(t,s(8)-.25+(2-i)*.07,.35);if(q>0&&o<1)b+=G(block(l,i),540+[6,-8,5][i]+o*o*1500,GY+d-194-i*94-(1-q*q)*1500-Math.sin(o*3)*120,1,[-1,1.5,-1][i]+o*50)});
 // labels
 const off=1-P(t,s(6)-.05,.2),k1=back(P(t,W(2,.55),.3))*off,bx=back(P(t,W(3,.22),.35))*off;
 if(k1>0)b+=tag('−$10,000',540,GY+D1+88,k1,350,74,C.wh,C.tm);
 if(bx>0)b+=G(M('box',()=>{S(210);return cr(-125,-88,250,176,C.mt,6)+T(0,-8,54,'software',C.pl)+T(0,48,46,'+ services',C.pl)}),92,GY+110,bx,-2)+tag('+$14,000',100,GY+D1+88,back(P(t,W(3,.68),.3))*off,286,60,C.wh,C.pl)+tag('Volkswagen',112,GY-6,back(P(t,W(4,.62),.3))*off,270,46,C.tm,C.wh);
 const off2=1-P(t,s(8)-.2,.25),k86=back(P(t,W(6,.66),.35))*off2,nx=back(P(t,s(7)+.35,.35))*off2;
 if(k86>0)b+=G(M('k86',()=>{S(220);return cr(-315,-130,630,290,C.wh,7)+T(0,24,126,'−$86,000',C.tm)+T(0,112,74,'per vehicle',C.pl)}),1190,GY+1540,k86,-2);
 if(nx>0)b+=G(M('next',()=>{S(230);return cr(-215,-330,430,660,C.wh,7)+T(0,-232,70,'next cars',C.pl)+[C.b2,C.mt,C.tm].map((c,i)=>G(truck(c),0,-60+i*172,.66)).join('')}),-40,GY+900,nx,2);
 const yk=back(P(t,YOU+.15,.3))*(1-P(t,e(9)+.2,.2)),ik=back(P(t,t9+.6,.35))*(1-P(t,e(9)+.2,.2));
 if(yk>0)b+=tag('you',90,GY+D3-50,yk,260,130,C.gd,C.pl);
 if(ik>0)b+=tag('investors',1170,GY+900,ik,620,130,C.wh,C.tm);
 // paper confetti
 if(t>W(5,.55)&&t<s(6)+1.6)for(let i=0;i<60;i++){const q=t-W(5,.55)-rnd(i+3)*.35;if(q<0)continue;const X=540+(rnd(i+50)-.5)*900*Math.min(1,q*1.6)+Math.sin(q*5+i)*18,Y=GY-250-(700+rnd(i+90)*420)*q+760*q*q;if(Y<GY-6)b+=G(M('cf'+i%8,()=>{S(260+i%8);return cr(-13,-9,26,18,[C.tm,C.mt,C.gd,C.b2][i%4],3,'s2')}),X,Y,1,rnd(i)*360+q*300)}
 const op=io(P(t,e(1)+.05,.85)),cz=io(P(t,s(10)+.15,.8)),o=op*(1-cz);if(o<1)b+=G(facade(-1),-o*760,o*60,1,-o*14)+G(facade(1),o*760,o*60,1,o*14);
 const ct=P(t,s(1)+.1,e(1)-s(1)+.05);if(t<e(1)+.12&&ct>0){const y=lp(1330,470,ct);b+=`<path d="M540 ${y-150}V1262" stroke="${C.wh}" stroke-width="7"/>`+G(scis(9+13*Math.abs(Math.sin(t*13))),540,y,1.15)}
 b+=M('sign',()=>{S(3);return G(cr(-250,-76,500,152,C.tm,8)+T(0,42,116,'CARS',C.wh),540,350,1,-1.5)});
 const hb=P(t,s(1)-.15,.55);if(hb<1)b+=G(truck(C.mt,'$?'),540+hb*hb*1300,1240+Math.abs(Math.sin(t*9))*-7,1.95,-hb*4);
 b+=nameCard(t,s(10)+.95);
 const fp=t<s(3)?['Rivian, 2025 average, before overhead. Our math.','In the third quarter of 2026, it was about $4,200.']:t<s(6)?['Rivian, 2025. Gross profit ÷ vehicles delivered, our math.','Volkswagen: a share of sales, through a joint venture.']:['Rivian, 2025. Net loss ÷ vehicles delivered, our math.','After all costs, not only the three shown.'];
 const fc=C.wh;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" font-family="Bagel Fat One">${DEFS}<rect width="1080" height="1920" fill="${C.bg}"/><g transform="translate(540 ${gy}) scale(${z}) translate(-540 ${-GY})">${b}</g><rect width="1080" height="1920" fill="url(#grp)"/>${caption(t)}${t>s(2)&&t<s(8)-.1?fp.map((l,i)=>`<text x="540" y="${1526+i*32}" font-family="NP" font-weight="600" font-size="27" text-anchor="middle" fill="${fc}">${l}</text>`).join(''):''}</svg>`};

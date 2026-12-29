const CT=1080,GY=1258,FR='#ffe6a3',BUN='#d98a4a';
const memo={},M=(k,f)=>memo[k]??(memo[k]=f());
const wide=(y,c,a,k)=>{let p=[[-900,4200],[-900,y]];for(let x=-900;x<=2000;x+=90)p.push([x,y+Math.sin(x/190+k)*a+jt(6)]);p.push([2000,4200]);return poly(p,c)};
const bg=()=>M('bg',()=>{S(1);return wide(620,C.b2,60,0)}),ground=()=>M('gr',()=>{S(2);return wide(GY,C.b3,3,2)+wide(1790,'#c24f72',26,1)+wide(2130,'#a63f64',26,3)});
// a burger standing on 0,0, about 740 wide
const burger=lab=>M('burger'+lab,()=>{S(15);const top=[];for(let i=0;i<=16;i++){const a=Math.PI*(1+i/16);top.push([Math.cos(a)*345,-390+Math.sin(a)*245+jt(5)])}
 let b=cr(-335,-125,670,125,BUN,7)+cr(-360,-215,720,98,C.pl,8);const ch=[[-350,-272],[350,-272]];for(let i=1;i<9;i++)ch.push([350-i*78,i%2?-172:-232]);b+=poly(ch,'#ffd98a','s2');
 const l=[[-370,-325],[370,-325]];for(let i=0;i<=12;i++)l.push([370-i*61.6,i%2?-226:-280]);b+=poly(l,C.mt)+cr(-345,-370,690,62,C.tm,6)+poly([...top,[345,-360],[-345,-360]],BUN);
 [[-160,-500],[-60,-570],[50,-520],[150,-560],[190,-455],[-20,-440],[-215,-425]].forEach(q=>b+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="19" ry="11" fill="${C.wh}" transform="rotate(-20 ${q[0]} ${q[1]})"/>`);
 return b+(lab?G(cr(-115,-72,230,144,C.pl,5)+T(0,44,120,lab,C.gd),0,-262,1,-4):'')});
const stick=i=>M('st'+i%5,()=>{S(400+i%5);return cr(-9,-60,18,120,i%2?FR:'#ffd98a',3,'s2')});
const fries=()=>M('fr',()=>{let b='';for(let i=0;i<9;i++)b+=G(stick(i),-52+i*13,-150-rnd(i+4)*42,1.1,(i-4)*4);S(24);return b+poly([[-72,-140],[-30,-122],[30,-122],[74,-142],[56,0],[-56,-2]],C.tm)+cr(-26,-88,52,46,C.wh,3,'s2')});
const facade=side=>M('f'+side,()=>{S(40);const L0=side<0;let z=[];for(let i=0;i<=16;i++)z.push([540+(i%2?9:-7)+jt(3),400+i*53.5]);
 let b=poly(L0?[[52,404],[300,396],...z,[300,1262],[46,1256],[58,820]]:[...z,[800,1258],[1034,1262],[1024,830],[1030,398],[780,406]],C.td);S(41);
 const px=540+side*285;b+=cr(px-140,600,280,270,C.wh,6)+cr(px-116,624,232,222,C.p2,5,'s2')+(L0?G(burger(''),px,812,.27):G(fries(),px,826,.95));
 for(let i=0;i<6;i++){const x=L0?46+i*82:544+i*82;b+=poly([[x,404],[x+80,404],[x+80+jt(3),530],[x+40,552],[x+jt(3),530]],(i+(L0?0:1))%2?C.wh:C.tm,'s2')}
 return b+(L0?cr(390,930,143,330,C.mt,4,'s2')+cr(500,1080,14,70,C.pl,2,'s2'):cr(548,930,143,330,C.mt,4,'s2')+cr(566,1080,14,70,C.pl,2,'s2'))});
const room=()=>M('rm',()=>{S(5);let b=cr(62,404,956,854,C.pl,9)+cr(108,452,864,790,C.p2,8)+cr(150,496,780,700,C.mt,8)+cr(188,534,704,620,C.wh,7);
 S(6);b+=cr(236,566,190,190,C.pl,5,'s2')+cr(446,566,190,190,C.pl,5,'s2')+cr(656,566,190,190,C.pl,5,'s2')+G(burger(''),331,728,.215)+G(fries(),541,738,.8)+cr(716,622,70,112,C.wh,3,'s2')+cr(708,606,86,20,C.tm,3,'s2')+cr(755,574,8,40,C.mt,1,'');return b});
const counter=()=>M('ct',()=>{S(9);let b=cr(56,CT+20,968,184,C.tm,8);for(let i=0;i<8;i++)b+=cr(88+i*114,CT+66,84,106,C.td,4,'s2');return b+cr(34,CT-4,1012,48,C.td,6)});
// the owner stands on 0,0 (the ground). sad: after the restaurant is gone
const owner=(sad,k=0)=>M('ow'+sad+k,()=>{const sk=k==1?'#f0c39a':'#c98d5e',cl=[C.p2,C.mt,C.b3,C.mt][k];S(15);const y=-262;return cr(-44,-104,36,104,C.pl,3,'s2')+cr(8,-104,36,104,C.pl,3,'s2')+cr(-62,y,124,180,cl,5)+cr(-34,y+15,68,165,C.wh,4,'s2')+blob(0,y-50,52,sk)+cr(-50,y-111,100,40,C.tm,4,'s2')+cr(-62,y-81,124,15,C.td,3,'s2')+`<circle cx="-17" cy="${y-48}" r="6" fill="${C.pl}"/><circle cx="17" cy="${y-48}" r="6" fill="${C.pl}"/>`+(sad?`<ellipse cx="0" cy="${y-20}" rx="9" ry="12" fill="${C.pl}"/>`:`<path d="M-17 ${y-25}q17 14 34 0" stroke="${C.pl}" stroke-width="6" fill="none" stroke-linecap="round"/>`)});
const arm=()=>M('arm',()=>{S(16);return cr(40,-240,78,32,C.p2,3,'s2')+blob(124,-222,22,'#c98d5e')});
const coin=i=>M('co'+i%5,()=>{S(180+i%5);return blob(0,0,34,C.g2)+blob(0,0,25,C.gd,'')});
// what the owner pays for. Both stand on 0,0
const fryer=()=>M('fry',()=>{let b='';for(let i=0;i<8;i++)b+=G(stick(i),-52+i*15,-318-rnd(i+4)*24,.9,(i-3.5)*4);S(61);return b+cr(-88,-300,176,300,C.wh,5)+cr(-68,-276,136,70,C.pl,4,'s2')+cr(-68,-180,136,150,C.b2,4,'s2')+[-38,0,38].map(x=>blob(x,-241,13,x?C.mt:C.tm,'')).join('')+cr(-40,-160,80,14,C.pl,2,'')});
const stool=()=>M('stool',()=>{S(62);return cr(-9,-112,18,108,C.pl,2,'s2')+cr(-42,-12,84,14,C.pl,3,'s2')+cr(-56,-140,112,34,C.mt,4,'s2')});
// a paper that tears in two. q: 0 whole, 1 torn and falling
const paper=(id,l,n)=>[0,1].map(h=>M('pp'+id+h,()=>{S(90+id);const z=[];for(let i=0;i<=8;i++)z.push([(i%2?16:-16)+jt(4),-230+i*57.5]);return poly(h?[...z,[178,232],[172,-226]]:[[-174,-232],...z,[-178,226]],C.wh)+`<clipPath id="pc${id}${h}"><path d="M${(h?[...z,[300,300],[300,-300]]:[[-300,-300],...z,[-300,300]]).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}Z"/></clipPath><g clip-path="url(#pc${id}${h})">${T(0,-110,l.length>4?92:112,l,C.tm)}${n.map((x,i)=>x?T(0,-20+i*72,54,x,C.pl):`<rect x="-125" y="${-46+i*58}" width="${i%2?200:250}" height="16" fill="${C.b2}"/>`).join('')}</g>`}));
// inspection list: n red crosses so far
const insp=n=>M('in'+n,()=>{S(94);let b=cr(-176,-230,352,460,C.wh,5)+T(0,-140,55,'INSPECTION',C.pl);for(let i=0;i<4;i++)b+=`<rect x="-135" y="${-82+i*76}" width="${i%2?150:180}" height="18" fill="${C.b2}"/>`+(i<n?`<path d="M88 ${-98+i*76}l48 48m0 -48l-48 48" stroke="${C.tm}" stroke-width="15" stroke-linecap="round"/>`:'');return b});
const cal=y=>M('cal'+y,()=>{S(95);return cr(-176,-190,352,380,C.wh,5)+cr(-176,-190,352,118,C.tm,4,'s2')+T(0,-106,70,'Florida',C.wh)+T(0,92,136,y,C.pl)});
// a judge's hammer. Turns around the end of its handle, 300 to the right
const gavel=()=>M('gav',()=>{S(96);return cr(-20,-16,330,34,C.gd,4,'s2')+cr(-66,-92,120,184,C.pl,5)+cr(-76,-104,140,34,C.p2,3,'s2')+cr(-76,72,140,34,C.p2,3,'s2')});
const block=()=>M('blk',()=>{S(97);return cr(-110,-40,220,42,C.p2,5)});
const sheet=(p,x,y,k,rot,q)=>k<=0||q>=1?'':G(G(p[0],-q*150,q*q*1500,1,-q*50)+G(p[1],q*150,q*q*1500,1,q*50),x,y,k,rot);
// the same carton with broccoli in it
const broc=()=>M('br',()=>{let b='';[[-44,-196],[2,-232],[46,-200],[-18,-176],[26,-172]].forEach(([x,y],i)=>{S(60+i);b+=cr(x*.8-9,y+10,18,80,C.wh,3,'s2')+blob(x-17,y+6,25,C.mt)+blob(x+18,y+6,25,C.mt)+blob(x,y-14,29,C.mt)});S(24);return b+poly([[-72,-140],[-30,-122],[30,-122],[74,-142],[56,0],[-56,-2]],C.tm)+cr(-26,-88,52,46,C.wh,3,'s2')});
// the landlord's hand, holding the sign from above. 0,0 is the middle of the sign
const grip=()=>M('grip',()=>{S(80);const k='#c98d5e';let b=cr(-190,-1900,380,1500,C.p2,6)+cr(-215,-425,430,130,C.wh,6)+T(0,-335,74,'McDonald’s',C.tm)+cr(-150,-310,300,190,k,8);for(let i=0;i<4;i++)b+=cr(-152+i*78,-150,68,104,k,6,'s2');return b});
// 100 little restaurants: 95 turn mint, 5 stay red
const hs=(c,i)=>M('h'+c+i%4,()=>{S(200+i%4);return cr(-17,-8,34,28,c,2,'')+poly([[-23,-6],[0,-25],[23,-6]],C.wh,'')+cr(-5,5,10,15,C.pl,1,'')});
function card(t){const a=back(P(t,s(2)-.35,.35))*(1-P(t,s(3)-.3,.3));if(a<=0)return'';let b=M('cd',()=>{S(70);return cr(-300,-312,600,624,C.pl,7)});
 for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),q=back(P(t,s(2)-.2+(c+r)*.022,.25));if(q<=0)continue;const f=P(t,W(2,.66)+i*.008,.22),turn=i<95&&f>.5;b+=G(hs(turn?C.mt:C.tm,i),(c-4.5)*55,(r-4.5)*57,q,0,q*(i<95?Math.max(.08,Math.abs(Math.cos(f*Math.PI))):1))}
 return G(b,540,800,a,-1.5)+tag('95 other owners',540,1180,back(P(t,W(2,.66)+.75,.3))*(1-P(t,s(3)-.3,.3)),640,76,C.wh,C.tm)}
const W=(i,f)=>lp(s(i),e(i),f),RIP=W(7,.86),UP=RIP+.35,DN=s(8)+.55,OUT=e(9)+.35,LAST=s(10)-.2,HIT=W(9,.86); // the lease tears, the restaurant leaves, and comes back
const K=[[0,540,GY,1],[s(4)-.15,540,GY,1],[s(4)+.6,540,GY,.66],[s(5)-.45,540,GY,.66],[s(5)+.3,540,1250,1.32],[s(6)-.4,540,1250,1.32],[s(6)+.4,540,GY,.66],[LAST,540,GY,.66],[LAST+.8,540,GY,1],[99,540,GY,1]];
const cam=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],q=io(P(t,a[0],b[0]-a[0]));return[lp(a[1],b[1],q),lp(a[2],b[2],q),Math.exp(lp(Math.log(a[3]),Math.log(b[3]),q))]};
const scis=op=>[-1,1].map(d=>`<g transform="rotate(${d*op})">${poly([[-9*d,0],[13*d,-20],[4*d,-190],[-7*d,-150]],C.wh)}${poly([[-6*d,-8],[10*d,-8],[-26*d,90],[-44*d,80]],C.gd,'s2')}<circle cx="${-46*d}" cy="118" r="38" fill="none" stroke="${C.gd}" stroke-width="20" filter="url(#s2)"/></g>`).join('')+`<circle r="9" fill="${C.pl}"/>`;
window.draw=t=>{t=Math.floor(t*15+.001)/15;const[cx,gy,z]=cam(t);
 const lift=io(P(t,UP,1.0))*(1-io(P(t,DN,.7))),shake=t>RIP&&t<UP+.2?Math.sin(t*42)*6:0,H=x=>G(x,shake,-620*lift,1,Math.sin(t*2.4)*1.2*lift);
 const gone=t>UP+.1,wk=P(t,UP+1.55,1.0),next=t>DN,oy=lp(GY-76,GY+4,Math.min(1,P(t,UP+.15,.25)**2)),bob=wk>0&&wk<1?Math.abs(Math.sin(t*13))*14:0,mv=x=>wk>0?G(x,wk*wk*1500,-bob):x;
 const sw=P(t,W(5,.84),.4),hold=io(P(t,s(6)-.15,.4)),fx=lp(590,440+124,hold),fy=lp(CT,oy-200,hold),sq=Math.max(.05,Math.abs(Math.cos(sw*Math.PI)));
 // you, and the things you paid for: they stay when the building goes
 let me='';if(wk<1)me=mv(G(fryer(),775,GY-(gone?0:20))+(hold>.9?G(arm(),440,oy):'')+G(owner(gone?1:0),440,oy,1,gone?Math.sin(t*5)*1.5:Math.sin(t*3)*1.2)+(hold>0?G(broc(),fx,fy-Math.sin(hold*Math.PI)*90,lp(1.05,.95,hold)):''));
 const seats=[150,290,905].map(x=>G(stool(),x,GY+2)).join('');
 // the couple in Florida, then any other owner
 const w2=P(t,OUT,1.15),stop=t>HIT,cx2=io(w2)*1150,cy=lp(GY-76,GY+6,cl(w2*3)),hop=w2>0?Math.abs(Math.sin(t*13))*14:0,
 pair=w2<1?G(owner(stop?1:0,3),505+cx2,cy-hop,1,Math.sin(t*3+1)*1.2)+G(owner(stop?1:0,2),400+cx2,cy-hop*.6,1,Math.sin(t*3)*1.2):'',
 one=t>LAST?G(owner(0,1),440,lp(GY+260,GY-76,back(P(t,LAST+.25,.4))),1,Math.sin(t*3)*1.2):'',
 nu=next?G(fryer(),775,GY-20)+pair+one:'';
 let b=bg()+H(room()+nu)+me+H(G(M('bs',()=>burger('')),265,CT,.27)+(next?G(fries(),632,CT,1.0):hold>0?'':G(sw>.5?broc():fries(),590,CT,1.05*(1+.25*Math.sin(sw*Math.PI)),0,1.05*sq))+counter()+(next?seats:''))+ground();
 if(lift>0)b+=G(M('lot',()=>{S(50);return poly([[-470,8],[-300,2],[0,6],[290,2],[474,10],[440,58],[180,66],[-200,60],[-446,54]],C.pl,'')}),540,GY,1,0,Math.min(1,lift*3));
 if(wk<1)b+=mv(seats);
 // yours, and not yours
 const on=(a,z)=>back(P(t,a,.3))*(1-P(t,z,.25));
 b+=tag('you',440,772,on(s(3)+.35,s(5)-.5),170,70,C.wh,C.pl)+tag('yours',775,1010,on(W(3,.66),s(5)-.5),220,70,C.mt,C.pl)+tag('yours',220,1190,on(W(3,.92),s(5)-.5),220,70,C.mt,C.pl)+tag('not yours',540,492,on(W(4,.3),s(5)-.5),400,86,C.tm,C.wh);
 for(let i=0;i<9;i++){const q=P(t,W(4,.72)+i*.11,.75);if(q>0&&q<1)b+=G(coin(i),lp(440,540,q)-Math.sin(q*Math.PI)*170,lp(900,-60,q),1.15*Math.min(1,(1-q)*6))}
 b+=card(t);
 let top='';
 const op=io(P(t,e(1)+.05,.85)),cz=io(P(t,s(11)+.15,.8)),o=op*(1-cz);if(o<1)top+=G(facade(-1),-o*760,o*60,1,-o*14)+G(facade(1),o*760,o*60,1,o*14);
 S(3);top+=G(cr(-330,-76,660,152,C.tm,8)+T(0,42,116,'BURGERS',C.wh),540,350,1,-1.5);
 const gr=back(P(t,W(4,.24),.45))*(1-io(P(t,LAST,.4)));if(gr>0)top+=G(grip(),540,350-(1-gr)*1100);
 b+=H(top);
 // the papers: the rules, then the deal tears, then the lease tears
 const sway=Math.sin(t*2.6)*2;
 b+=sheet(paper(1,'RULES',['same fries','same burger','same soda']),40,90,back(P(t,W(6,.12),.3))*(1-P(t,s(7)-.15,.25)),-5+sway,0)+sheet(paper(2,'DEAL',['','','','']),1050,90,back(P(t,W(6,.62),.3)),5-sway,P(t,W(6,.86)+.2,.9))+sheet(paper(3,'LEASE',['','','','']),40,90,back(P(t,s(7)+.35,.3)),-5+sway,P(t,RIP,.9));
 // the real case: years go by, the crosses pile up, the deal tears, the hammer lands
 const c0=W(8,.36),n=Math.floor(lp(0,26,P(t,W(8,.6),e(8)-W(8,.6)))),tick=n>0&&n<26?.9+.1*Math.cos(t*30):1,off=1-P(t,LAST-.1,.25);
 b+=G(cal(1971+n),40,90,back(P(t,c0,.3))*(1-P(t,W(9,.38),.25)),-4+sway,back(P(t,c0,.3))*(1-P(t,W(9,.38),.25))*tick);
 let x4=0;for(let i=0;i<4;i++)if(t>W(9,.1+i*.065))x4=i+1;
 b+=G(insp(x4),1050,90,back(P(t,s(9)-.2,.3))*off,4-sway)+sheet(paper(2,'DEAL',['','','','']),40,90,back(P(t,W(9,.42),.3)),-5+sway,P(t,W(9,.6),.9));
 const gk=back(P(t,W(9,.68),.3))*off;if(gk>0){const a=t<HIT-.14?lp(0,52,io(P(t,W(9,.7),.3))):lp(52,0,P(t,HIT-.14,.14)**2);b+=G(G(block(),0,0)+G(G(gavel(),-300,0),300,-146,1,a),1120,GY+4,gk*.8)}
 const sp=back(P(t,HIT,.25))*off;if(sp>0)b+=G(M('stop',()=>{S(98);return cr(-280,-115,560,230,C.tm,7)+T(0,62,180,'STOP',C.wh)}),540,655,sp,-4);
 // the same fries, everywhere
 const f0=W(10,.42),fk=back(P(t,f0,.35))*(1-P(t,s(11)-.35,.3));if(fk>0){let g=M('cd',()=>{S(70);return cr(-300,-312,600,624,C.pl,7)});for(let i=0;i<25;i++){const c=i%5,w=Math.floor(i/5),q=back(P(t,f0+.2+(c+w)*.09,.28));if(q>0)g+=G(M('sf',()=>fries()),(c-2)*112,(w-2)*118+52,q*.5)}b+=G(g,540,800,fk,-1.5)}
 const ct=P(t,s(1)+.1,e(1)-s(1)+.05);if(t<e(1)+.12&&ct>0){const y=lp(1330,470,ct);b+=`<path d="M540 ${y-150}V1262" stroke="${C.pl}" stroke-width="7"/>`+G(scis(9+13*Math.abs(Math.sin(t*13))),540,y,1.15)}
 const hb=P(t,s(1)-.1,.45);if(hb<1)b+=G(burger(''),540,lp(1250,2600,hb*hb)-Math.sin(hb*Math.PI)*200,1.2*(1+.025*Math.sin(t*9)),Math.sin(t*7)*2.5);
 b+=nameCard(t,s(11)+.95);
 const fp=t<s(3)?['McDonald’s, end of 2025, worldwide.','About 95% are franchised.']:t<s(4)?['This is McDonald’s standard deal.','Some owners have a different one.']:t<s(5)?['McDonald’s owns the building or has a long lease on it.','Some owners have a different deal.']:t<s(6)?['A made-up example.']:t<s(8)?['Court case: McDonald’s v. Robertson, 1998.','This is rare.']:['Court case: McDonald’s v. Robertson, 1998. This is rare.','The owners said the inspections were an excuse.'];
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" font-family="Bagel Fat One">${DEFS}<rect width="1080" height="1920" fill="${C.bg}"/><g transform="translate(540 ${gy}) scale(${z}) translate(${-cx} ${-GY})">${b}</g><rect width="1080" height="1920" fill="url(#grp)"/>${caption(t)}${t>s(2)&&t<s(10)?fp.map((l,i)=>`<text x="540" y="${1526+i*32}" font-family="NP" font-weight="600" font-size="27" text-anchor="middle" fill="${C.pl}">${l}</text>`).join(''):''}</svg>`};

const CT=1080,GY=1258,FR='#ffe6a3',BUN='#d98a4a',CH=27; // CH: one coin = $1 of every $100
const memo={},M=(k,f)=>memo[k]??(memo[k]=f());
const wide=(y,c,a,k)=>{let p=[[-900,4200],[-900,y]];for(let x=-900;x<=2000;x+=90)p.push([x,y+Math.sin(x/190+k)*a+jt(6)]);p.push([2000,4200]);return poly(p,c)};
const bg=()=>M('bg',()=>{S(1);return wide(620,C.b2,60,0)}),ground=()=>M('gr',()=>{S(2);return wide(GY,C.b3,3,2)+wide(1650,'#c24f72',26,1)+wide(2130,'#a63f64',26,3)});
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
const owner=t=>G(M('ow',()=>{S(15);return cr(-62,-165,124,180,C.p2,5)+cr(-34,-150,68,150,C.wh,4,'s2')+blob(0,-215,52,'#c98d5e')+cr(-50,-276,100,40,C.tm,4,'s2')+cr(-62,-246,124,15,C.td,3,'s2')+`<circle cx="-17" cy="-213" r="6" fill="${C.pl}"/><circle cx="17" cy="-213" r="6" fill="${C.pl}"/><path d="M-17 -190q17 14 34 0" stroke="${C.pl}" stroke-width="6" fill="none" stroke-linecap="round"/>`}),540,CT,1,Math.sin(t*3)*1.8);
const coin=i=>M('co'+i%5,()=>{S(180+i%5);return blob(0,0,34,C.g2)+blob(0,0,25,C.gd,'')});
// 100 little restaurants: 95 turn mint, 5 stay red
const hs=(c,i)=>M('h'+c+i%4,()=>{S(200+i%4);return cr(-17,-8,34,28,c,2,'')+poly([[-23,-6],[0,-25],[23,-6]],C.wh,'')+cr(-5,5,10,15,C.pl,1,'')});
function card(t){const a=back(P(t,s(2)+.25,.35))*(1-P(t,s(3)-.25,.3));if(a<=0)return'';let b=M('cd',()=>{S(70);return cr(-300,-312,600,624,C.pl,7)});
 for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),q=back(P(t,s(2)+.35+(c+r)*.022,.25));if(q<=0)continue;const f=P(t,s(2)+2.2+i*.011,.22),turn=i<95&&f>.5;b+=G(hs(turn?C.mt:C.tm,i),(c-4.5)*55,(r-4.5)*57,q,0,q*(i<95?Math.max(.08,Math.abs(Math.cos(f*Math.PI))):1))}
 return G(b,540,810,a,-1.5)+tag('95',540,790,back(P(t,s(2)+3.35,.3))*(1-P(t,s(3)-.25,.3)),260,170,C.wh,C.tm)}
// underground: n coins = $n of every $100
function vault(x,n,t,t0,l,sub,id){const o=io(P(t,t0,.55)),w=236,D=n*CH;if(o<=0)return'';let b=M('v'+id+Math.round(o*20),()=>{S(100+id);return cr(x-w/2-26,GY-4,w+52,(D+34)*o,C.pl,8,'s2')+cr(x-w/2-8,GY-2,w+16,(D+14)*o,'#2a0f3a',4,'s2')});
 for(let i=0;i<n;i++){const p=cl((t-t0-.4)/1.1*n-i);if(p<=0)break;b+=G(M('s'+id+'_'+i,()=>{S(120+id*50+i);return cr(x-w/2+8+jt(5),GY+D-(i+1)*CH+4,w-16,CH-2,i%2?C.gd:C.g2,2,'s2')}),0,-(1-p)*110)}
 return b+G(M('l'+id,()=>{S(110+id);return cr(-136,-84,272,178,C.wh,6)+T(0,18,112,l,C.tm)+T(0,72,sub.length>6?47:58,sub,C.pl)}),x,GY+D+140,back(P(t,t0+1.45,.3)))}
const K=[[0,540,GY,1],[s(4)-.05,540,GY,1],[s(4)+1.0,540,600,.58],[s(8)-.2,540,600,.585],[s(8)+.75,540,GY,1],[99,540,GY,1]];
const cam=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],q=io(P(t,a[0],b[0]-a[0]));return[lp(a[1],b[1],q),lp(a[2],b[2],q),Math.exp(lp(Math.log(a[3]),Math.log(b[3]),q))]};
const scis=op=>[-1,1].map(d=>`<g transform="rotate(${d*op})">${poly([[-9*d,0],[13*d,-20],[4*d,-190],[-7*d,-150]],C.wh)}${poly([[-6*d,-8],[10*d,-8],[-26*d,90],[-44*d,80]],C.gd,'s2')}<circle cx="${-46*d}" cy="118" r="38" fill="none" stroke="${C.gd}" stroke-width="20" filter="url(#s2)"/></g>`).join('')+`<circle r="9" fill="${C.pl}"/>`;
const FL=s(9)+.75; // the sign flips on "landlord"
window.draw=t=>{t=Math.floor(t*15+.001)/15;const[cx,gy,z]=cam(t);let b=bg()+room()+owner(t)+G(M('bs',()=>burger('')),285,CT,.33)+G(fries(),800,CT,1.15)+counter()+ground();
 // the owner pays: a fee, then rent
 [['fee',s(3)+1.0,300],['rent',s(3)+3.0,780]].forEach(([l,t0,x],i)=>{const k=back(P(t,t0,.3))*(1-P(t,s(4)-.1,.25));for(let j=0;j<4;j++){const q=P(t,t0+.12+j*.13,.75);if(q>0&&q<1)b+=G(coin(j),lp(540,x,out(Math.min(1,q*1.6))),lp(930,1330,q*q)-Math.sin(Math.min(1,q*1.5)*Math.PI)*90,1-Math.max(0,q-.85)*6)}if(k>0)b+=tag(l,x,860,k,l=='fee'?170:210,82,i?C.tm:C.pl,C.wh)});
 b+=card(t);
 if(t>s(4)&&t<s(8)+.75){const c=1-io(P(t,s(8)-.15,.75));const k=back(P(t,s(4)+1.3,.3))*(1-P(t,s(5)-.15,.25));if(t<s(5)+.3)for(let i=0;i<100;i++){const c=i%10,w=Math.floor(i/10),q=back(P(t,s(4)+1.75+(c+w)*.03,.25))*(1-P(t,s(5)-.2+rnd(i)*.2,.2));if(q>0)b+=G(coin(i),540+(c-4.5)*84,1640+w*78,q)}
  b+=`<g transform="translate(0 ${GY}) scale(1 ${c}) translate(0 ${-GY})">`+vault(225,36,t,s(5)+.1,'$36','own stores',0)+vault(540,39,t,s(6)+.1,'$39','rent',1)+vault(855,25,t,s(7)+.1,'$25','fees, etc.',2)+'</g>'+(k>0?G(M('t1',()=>{S(130);return cr(-330,-130,660,260,C.pl,7)+T(0,62,190,'$100',C.gd)}),540,1450,k,-2):'')}
 const op=io(P(t,e(1)+.05,.85)),cz=io(P(t,s(10)+.15,.8)),o=op*(1-cz);if(o<1)b+=G(facade(-1),-o*760,o*60,1,-o*14)+G(facade(1),o*760,o*60,1,o*14);
 const ct=P(t,s(1)+.1,e(1)-s(1)+.05);if(t<e(1)+.12&&ct>0){const y=lp(1330,470,ct);b+=`<path d="M540 ${y-150}V1262" stroke="${C.pl}" stroke-width="7"/>`+G(scis(9+13*Math.abs(Math.sin(t*13))),540,y,1.15)}
 const f=P(t,FL,.4),bt=FL+.4;
 if(t>bt)for(let i=0;i<40;i++){const q=t-bt-rnd(i+3)*.45;if(q<0)continue;const X=540+(rnd(i+50)-.5)*1150*q,Y=390-(650+rnd(i+90)*520)*q+950*q*q;if(Y<1990)b+=G(stick(i),X,Y,.95,rnd(i)*360+q*260)}
 S(3);b+=G(cr(-330,-76,660,152,C.tm,8)+T(0,f<.5?42:38,f<.5?116:104,f<.5?'BURGERS':'LANDLORD',C.wh),540,350,1,-1.5,Math.max(.04,Math.abs(Math.cos(f*Math.PI))));
 const hb=P(t,s(1)-.1,.45);if(hb<1)b+=G(burger('$?'),540,lp(1250,2600,hb*hb)-Math.sin(hb*Math.PI)*200,1.2*(1+.025*Math.sin(t*9)),Math.sin(t*7)*2.5);
 b+=nameCard(t,s(10)+.95);
 const fc=t>s(4)+.5&&t<s(8)+.2?C.wh:C.pl;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" font-family="Bagel Fat One">${DEFS}<rect width="1080" height="1920" fill="${C.bg}"/><g transform="translate(540 ${gy}) scale(${z}) translate(${-cx} ${-GY})">${b}</g><rect width="1080" height="1920" fill="url(#grp)"/>${caption(t)}${t>s(2)&&t<s(8)?`<text x="540" y="1526" font-family="NP" font-weight="600" font-size="27" text-anchor="middle" fill="${fc}">${t<s(4)?'McDonald’s, end of 2025, worldwide.':'McDonald’s, 2025, worldwide.'}</text><text x="540" y="1558" font-family="NP" font-weight="600" font-size="27" text-anchor="middle" fill="${fc}">${t<s(4)?'About 95% are franchised.':'Revenue, rounded. Not profit.'}</text>`:''}</svg>`};

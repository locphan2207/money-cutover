// Shared paper props, loaded after paperlib.js. Everything stands on 0,0 unless it says otherwise. See references/toolkit.md
const GY=1258,W=(i,f)=>lp(s(i),e(i),f),memo={},M=(k,f)=>memo[k]??(memo[k]=f());
// on: pops in at a, shrinks away at b. set: a whole pop-up scene that unfolds from the floor at a and folds flat at b
const on=(t,a,b=1e9,d=.35)=>back(P(t,a,d))*(1-io(P(t,b,.28)));
const set=(t,a,b,f)=>{const k=back(P(t,a,.45))*(1-io(P(t,b,.3)));return k<=.01?'':G(`<g transform="translate(0 ${-GY})">${f()}</g>`,0,GY,1,0,k)};
const at3=(t,list)=>{let i=0;while(i<list.length-1&&t>=list[i+1][0])i++;return list[i]}; // the latest [time,value] reached
const flip=(t,a)=>{const q=P(t,a,.36);return q<=0||q>=1?1:Math.max(.06,Math.abs(Math.cos(q*Math.PI)))}; // width of something turning over, halfway at a+.18
const wide=(y,c,a,k,to=4600)=>{let p=[[-1400,to],[-1400,y]];for(let x=-1400;x<=2500;x+=90)p.push([x,y+Math.sin(x/190+k)*a+jt(6)]);p.push([2500,to]);return poly(p,c)};
const backdrop=()=>M('bg',()=>{S(1);return wide(620,C.b2,60,0)}),ground=()=>M('gr',()=>{S(2);return wide(GY,C.b3,3,2)+wide(1690,'#c24f72',26,1)+wide(2130,'#a63f64',26,3)});
const roomBox=(a,b,w=C.wh)=>M('room'+a+b+w,()=>{S(5);return cr(56,404,968,856,a,9)+cr(96,448,888,810,b,8)+cr(128,490,824,768,w,7)});
const SK=['#c98d5e','#8a5a3c','#f0c39a'];
const mouth=(m,y,w=1)=>m=='o'?`<ellipse cx="0" cy="${y+4*w}" rx="${9*w}" ry="${12*w}" fill="${C.pl}"/>`:`<path d="M${-17*w} ${y+(m=='sad'?12*w:0)}q${17*w} ${(m=='sad'?-16:m=='flat'?0:15)*w} ${34*w} 0" stroke="${C.pl}" stroke-width="${6*w}" fill="none" stroke-linecap="round"/>`;
// a big person, 370 tall. m: 'happy','sad','o','flat'. hat: a color or ''
const guy=(c,k=0,m='happy',hat='',apron=0)=>M('guy'+c+k+m+hat+apron,()=>{S(15+k);const y=-262;return cr(-44,-104,36,104,C.pl,3,'s2')+cr(8,-104,36,104,C.pl,3,'s2')+cr(-62,y,124,180,c,5)+(apron?cr(-34,y+15,68,165,C.wh,4,'s2'):'')+blob(0,y-50,52,SK[k%3])+(hat?cr(-50,y-111,100,40,hat,4,'s2')+cr(-62,y-81,124,15,hat==C.tm?C.td:hat,3,'s2'):cr(-48,y-104,96,28,[C.pl,'#3a2418','#7a4a2a'][k%3],7,''))+`<circle cx="-17" cy="${y-48}" r="6" fill="${C.pl}"/><circle cx="17" cy="${y-48}" r="6" fill="${C.pl}"/>`+mouth(m,y-25)});
// a small person for crowds, 118 tall
const person=(c,k,m='happy')=>M('p'+c+k%3+m,()=>{S(60+k%3);return cr(-29,-76,58,76,c,4,'s2')+blob(0,-94,23,SK[k%3],'')+`<circle cx="-8" cy="-94" r="3" fill="${C.pl}"/><circle cx="8" cy="-94" r="3" fill="${C.pl}"/>`+mouth(m,-86,.5)});
const CC=[C.tm,C.p2,C.mt,C.gd,C.pl];
const coin=(i,r=22)=>M('co'+i%5+r,()=>{S(180+i%5);return blob(0,0,r,C.g2)+blob(0,0,r*.72,C.gd,'')});
// money moving: n coins from a to b in an arc
const fly=(t,a,n,gap,d,[x0,y0],[x1,y1],h=150,r=30)=>{let b='';for(let i=0;i<n;i++){const q=P(t,a+i*gap,d);if(q>0&&q<1)b+=G(coin(i,r),lp(x0,x1,q)+(rnd(i+9)-.5)*24,lp(y0,y1,q)-Math.sin(q*Math.PI)*h,Math.min(1,q*7,(1-q)*7),q*200)}return b};
// n coins in a grid centred on 0,0. f(i,col,row) gives [dx,dy,size] to move each one
const pile=(t,a,n=100,cols=10,g=52,r=22,f)=>{let b='';for(let i=0;i<n;i++){const c=i%cols,w=Math.floor(i/cols),q=back(P(t,a+(c+w)*.022,.25));if(q<=0)continue;const[dx,dy,k]=f?f(i,c,w):[0,0,1];if(k>0)b+=G(coin(i,r),(c-(cols-1)/2)*g+dx,(w-(Math.ceil(n/cols)-1)/2)*g+dy,q*k)}return b};
// a company, as a little building with its name on it
const office=(l,c,w=280,h=300,sc=C.wh,ink=C.pl)=>M('of'+l+c+w+h+sc,()=>{S(140+l.length);let b=cr(-w/2,-h,w,h,c,5);const n=Math.max(2,Math.floor(w/88)),g=w/n,rows=Math.max(1,Math.floor((h-175)/72));for(let r=0;r<rows;r++)for(let i=0;i<n;i++)b+=cr(-w/2+g*(i+.5)-24,-h+66+r*72,48,46,(i+r)%2?C.gd:C.pl,3,'');
 const z=Math.min(62,(w+16)/(l.length*.56));return b+cr(-30,-88,60,88,C.pl,3,'')+cr(-w/2-18,-h-44,w+36,86,sc,4,'s2')+T(0,-h-1+z*.34,z,l,ink)});
// a sheet of paper that can tear in two. q: 0 whole, 1 torn and gone. rows are words, or '' for a printed line
const sheet=(id,l,rows,x,y,k,rot,q=0)=>{if(k<=0||q>=1)return'';const p=[0,1].map(h=>M('sh'+id+h,()=>{S(90+l.length);const z=[];for(let i=0;i<=8;i++)z.push([(i%2?16:-16)+jt(4),-230+i*57.5]);return poly(h?[...z,[178,232],[172,-226]]:[[-174,-232],...z,[-178,226]],C.wh)+`<clipPath id="pc${id}${h}"><path d="M${(h?[...z,[300,300],[300,-300]]:[[-300,-300],...z,[-300,300]]).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}Z"/></clipPath><g clip-path="url(#pc${id}${h})">${T(0,-120,Math.min(112,310/(l.length*.58)),l,C.tm)}${rows.map((r,i)=>r?T(0,-30+i*70,Math.min(54,310/(r.length*.55)),r,C.pl):`<rect x="-125" y="${-56+i*58}" width="${i%2?200:250}" height="16" fill="${C.b2}"/>`).join('')}</g>`}));return G(G(p[0],-q*150,q*q*1500,1,-q*50)+G(p[1],q*150,q*q*1500,1,q*50),x,y,k,rot)};
const checklist=(l,n,rows=4)=>M('cl'+l+n+rows,()=>{S(94);let b=cr(-176,-230,352,460,C.wh,5)+T(0,-140,55,l,C.pl);for(let i=0;i<rows;i++)b+=`<rect x="-135" y="${-82+i*76}" width="${i%2?150:180}" height="18" fill="${C.b2}"/>`+(i<n?`<path d="M88 ${-98+i*76}l48 48m0 -48l-48 48" stroke="${C.tm}" stroke-width="15" stroke-linecap="round"/>`:'');return b});
const calendar=(top,y)=>M('cal'+top+y,()=>{S(95);return cr(-176,-190,352,380,C.wh,5)+cr(-176,-190,352,118,C.tm,4,'s2')+T(0,-106,70,top,C.wh)+T(0,92,136,y,C.pl)});
// a judge's hammer: swings up from a, lands at hit. The block stands on x,y
const gavel=(t,a,hit,x,y,k)=>{if(k<=0)return'';const r=t<hit-.14?lp(0,52,io(P(t,a,.35))):lp(52,0,P(t,hit-.14,.14)**2);return G(M('blk',()=>{S(97);return cr(-150,-46,300,48,C.p2,5)})+G(G(M('gav',()=>{S(96);return cr(-20,-16,330,34,C.gd,4,'s2')+cr(-66,-92,120,184,C.pl,5)+cr(-76,-104,140,34,C.p2,3,'s2')+cr(-76,72,140,34,C.p2,3,'s2')}),-300,0),300,-154,1,r),x,y,k)};
const stamp=(l,k,x,y,r=-6,w=620,z=100,c=C.tm)=>k<=0?'':G(M('stp'+l,()=>{S(98);return cr(-w/2,-z*.85,w,z*1.7,c,7)+T(0,z*.35,z,l,C.wh)}),x,y,k,r);
// a pair of scales. a: tilt in degrees, positive drops the right side. l and r stand on the pans
const scales=(a,l,r,R=250)=>{const q=a/57.3,dx=R*Math.cos(q),dy=R*Math.sin(q),pan=(x,y,o)=>G(`<path d="M0 0L-105 190M0 0L105 190" stroke="${C.p2}" stroke-width="7"/>`+o+M('pan',()=>{S(151);return cr(-130,186,260,26,C.p2,4,'s2')}),x,y);return M('post',()=>{S(150);return cr(-16,-560,32,560,C.pl,4,'s2')+cr(-130,-34,260,36,C.pl,4,'s2')})+G(M('beam'+R,()=>{S(152);return cr(-R-20,-14,2*R+40,28,C.pl,4,'s2')+blob(0,0,30,C.gd)}),0,-560,1,a)+pan(-dx,-560-dy,G(l,0,188))+pan(dx,-560+dy,G(r,0,188))};
// vehicles, 480 wide
const hub=x=>blob(x,-44,47,C.pl)+blob(x,-44,21,C.wh,'');
const truck=(c=C.mt)=>M('truck'+c,()=>{S(16);return poly([[-238,-54],[-240,-120],[-40,-122],[-8,-190],[98,-192],[150,-128],[224,-114],[240,-92],[240,-50]],c)+cr(-238,-76,478,28,C.p2,3,'')+poly([[-18,-126],[8,-176],[42,-177],[42,-126]],C.pl,'')+poly([[54,-126],[54,-177],[92,-177],[130,-126]],C.pl,'')+cr(222,-108,15,28,C.gd,2,'')+cr(-240,-114,13,28,C.tm,2,'')+hub(-146)+hub(142)});
const suv=(c=C.mt,face='')=>M('suv'+c+face,()=>{S(17);return poly([[-236,-54],[-238,-150],[-200,-232],[66,-234],[122,-152],[224,-134],[238,-108],[238,-50]],c)+cr(-236,-76,474,28,C.p2,3,'')+poly([[-196,-150],[-172,-212],[-88,-214],[-88,-150]],C.pl,'')+poly([[-74,-150],[-74,-214],[50,-214],[92,-150]],C.pl,'')+cr(220,-126,15,30,C.gd,2,'')+cr(-238,-144,13,30,C.tm,2,'')+hub(-146)+hub(142)});
const sedan=(c=C.b2)=>M('sedan'+c,()=>{S(18);return poly([[-238,-52],[-240,-104],[-170,-122],[-96,-186],[50,-188],[122,-122],[222,-104],[240,-80],[238,-48]],c)+cr(-236,-74,474,26,C.p2,3,'')+poly([[-140,-122],[-88,-172],[-26,-173],[-26,-122]],C.pl,'')+poly([[-12,-122],[-12,-173],[42,-174],[92,-122]],C.pl,'')+cr(222,-98,15,24,C.gd,2,'')+hub(-146)+hub(142)});
const scis=(op,c1=C.wh,c2=C.gd,c3=C.pl)=>[-1,1].map(d=>`<g transform="rotate(${d*op})">${poly([[-9*d,0],[13*d,-20],[4*d,-190],[-7*d,-150]],c1)}${poly([[-6*d,-8],[10*d,-8],[-26*d,90],[-44*d,80]],c2,'s2')}<circle cx="${-46*d}" cy="118" r="38" fill="none" stroke="${c2}" stroke-width="20" filter="url(#s2)"/></g>`).join('')+`<circle r="9" fill="${c3}"/>`;
const signBoard=(l,w)=>M('sign'+l,()=>{S(3);return cr(-w/2,-76,w,152,C.tm,8)+T(0,42,118,l,C.wh)});
// the torn edge down the middle of every front. half(side,z) returns the outline of one half
const zig=()=>{let z=[];for(let i=0;i<=16;i++)z.push([540+(i%2?9:-7)+jt(3),400+i*53.5]);return z};
const flat=(side,z)=>side<0?[[52,404],[300,396],...z,[300,1262],[46,1256],[58,820]]:[...z,[800,1258],[1034,1262],[1024,830],[1030,398],[780,406]];
// Everything that is the same in every short: hook, scissors, front opening and closing, sign, name card, captions, small print.
// o: {sign,signW, room, front(side), hook, hookY, cut:[3 colors], body(t), over(t), cam:[[time,x,floor on screen,zoom]..], foot:[[time,line1,line2]..], ink}
const film=o=>window.draw=t=>{t=Math.floor(t*15+.001)/15;const K=o.cam||[[0,540,GY,1],[1,540,GY,1]];let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const A=K[i],B=K[i+1],q=io(P(t,A[0],B[0]-A[0])),cx=lp(A[1],B[1],q),gy=lp(A[2],B[2],q),z=Math.exp(lp(Math.log(A[3]),Math.log(B[3]),q));
 let b=(o.sky||backdrop)()+o.room(t)+(t>s('cut')?o.body(t):'')+(o.ground||ground)();
 const op=io(P(t,e('cut')+.05,.85)),cz=io(P(t,s('close')+.15,.8)),u=op*(1-cz);let top='';if(u<1)top+=G(M('fr-1',()=>o.front(-1)),-u*760,u*60,1,-u*14)+G(M('fr1',()=>o.front(1)),u*760,u*60,1,u*14);
 top+=G(signBoard(o.sign,o.signW),540,350,1,-1.5);b+=o.lift?o.lift(t,top):top;b+=o.over?o.over(t):'';
 const ct=P(t,s('cut')+.1,e('cut')-s('cut')+.05);if(t<e('cut')+.12&&ct>0){const y=lp(1330,470,ct),c=o.cut||[C.wh,C.gd,C.pl];b+=`<path d="M540 ${y-150}V1262" stroke="${c[0]}" stroke-width="7"/>`+G(scis(9+13*Math.abs(Math.sin(t*13)),...c),540,y,1.15)}
 const hb=P(t,s('cut')-.1,.45);if(hb<1)b+=G(o.hook(t),540,lp(o.hookY||1250,2700,hb*hb)-Math.sin(hb*Math.PI)*200,1+.022*Math.sin(t*9),Math.sin(t*7)*2.5);
 b+=nameCard(t,s('close')+.95);
 const f=t>s(2)-.1&&t<s('close')-.2?at3(t,o.foot):null,ink=o.ink?o.ink(t):C.pl;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" font-family="Bagel Fat One">${DEFS}${o.defs||''}<rect width="1080" height="1920" fill="${C.bg}"/><g transform="translate(540 ${gy.toFixed(1)}) scale(${z.toFixed(4)}) translate(${-cx} ${-GY})">${b}</g>${o.ui?o.ui(t):''}<rect width="1080" height="1920" fill="url(#grp)"/>${caption(t)}${f?f.slice(1).map((l,i)=>`<text x="540" y="${1526+i*32}" font-family="NP" font-weight="600" font-size="27" text-anchor="middle" fill="${ink}">${l}</text>`).join(''):''}</svg>`};

// One coat owed to two people, then one GameStop share owed to two people, in the same row of five.
const NOTE='#f7a3b8',PALE='#fbd3da';
const x=(t,a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.25,f):'',mix=(t,a,d)=>io(P(t,a,d));
const pad=(c=C.pl)=>M('pad'+c,()=>{S(11);return poly([[-62,-34],[62,-35],[88,8],[84,46],[62,50],[36,20],[-36,20],[-62,50],[-84,46],[-88,8]],c,'')+cr(-52,-12,34,11,C.wh,1,'')+cr(-40.5,-23,11,34,C.wh,1,'')+blob(26,-2,8,C.tm,'')+blob(48,-14,8,C.gd,'')});
// one GameStop share. Always mint, 260 x 170, centred on 0,0
const share=()=>M('share',()=>{S(12);return cr(-130,-85,260,170,C.mt,6,'s2')+cr(-114,-70,228,140,C.wh,4,'')+T(0,-22,43,'GameStop',C.pl)+G(pad(),-52,28,.5)+T(42,42,38,'share',C.p2)});
const coat=()=>M('coat',()=>{S(13);return poly([[-58,-264],[-96,-226],[-108,-118],[-70,-114],[-60,-196]],C.td,'s2')+poly([[58,-264],[96,-226],[108,-118],[70,-114],[60,-196]],C.td,'s2')+poly([[-62,-268],[62,-267],[70,-160],[84,-62],[2,-56],[-84,-61],[-70,-160]],C.tm,'s2')+poly([[-40,-268],[-8,-204],[-34,-196],[-58,-240]],C.td,'')+poly([[40,-268],[8,-204],[34,-196],[58,-240]],C.td,'')+cr(-2,-204,5,142,C.td,1,'')+[-176,-134,-92].map(y=>blob(16,y,8,C.gd,'')).join('')+cr(-60,-116,36,8,C.td,1,'')});
// "I owe you" note that tears when the debt is paid. ic: what is owed, q: 0 whole, 1 gone
const inote=ic=>T(0,-22,47,'I owe you',C.pl)+(ic=='coat'?G(coat(),0,100,.42):G(share(),0,28,.44));
const iou=(ic,q=0)=>{if(q>=1)return'';if(q<=0)return M('iouw'+ic,()=>{S(24);return cr(-115,-78,230,157,NOTE,3,'s2')+inote(ic)});const h=[0,1].map(d=>M('iou'+ic+d,()=>{S(24);const z=[];for(let i=0;i<=6;i++)z.push([(i%2?9:-9)+jt(3),-78+i*26]);const p=d?[...z,[116,80],[113,-76]]:[[-114,-78],...z,[-116,78]];return poly(p,NOTE,'s2')+`<clipPath id="io${ic}${d}"><path d="M${(d?[...z,[200,200],[200,-200]]:[[-200,-200],...z,[-200,200]]).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}Z"/></clipPath><g clip-path="url(#io${ic}${d})">${inote(ic)}</g>`}));return G(h[0],-q*110,q*q*620,1,-q*45)+G(h[1],q*110,q*q*620,1,q*45)};
// people: name, color, skin, long hair
const F={you:[C.mt,0],Max:[C.p2,2],Ben:[C.gd,1],Zoe:[C.b3,2,'#7a4a2a'],Cara:[C.pl,0,C.pl],owner:[C.mt,1],buyer:[C.gd,0],buyer2:[C.b3,2],trader:[C.pl,0],trader2:[C.pl,2]};
const suit=()=>M('suit',()=>{S(27);return poly([[-30,-262],[30,-262],[0,-176]],C.wh,'')+poly([[-9,-254],[9,-254],[13,-196],[0,-180],[-13,-196]],C.tm,'')});
const folk=(n,m='happy')=>{const f=F[n];return(f[2]?M('hair'+n,()=>{S(28);return cr(-66,-362,132,136,f[2],7,'s2')}):'')+guy(f[0],f[1],m)+(n.startsWith('trader')?suit():'')};
// coat or share passed along a row. hops: [start,from,to], each takes D seconds
const D=.42,where=(t,X,h)=>{let c=X[h[0][1]],y=0,r=0;for(const[a,f,g]of h){const q=P(t,a,D);if(q>0){const k=io(q);c=lp(X[f],X[g],k);y=-Math.sin(k*Math.PI);r=Math.sin(k*Math.PI)*(X[g]>X[f]?14:-14)}}return[c,y,r]};
// the arrow from the person who owes to the person who is owed, with the note on it
const debt=(id,xf,xt,y,k,ic,q=0,z=1,w=0,u=96)=>{if(k<=0)return'';const m=(xf+xt)/2,h=(u+22)*k,d=xt<xf?-1:1;return(q<=0?`<path d="M${xf} ${y}C${xf} ${y-h} ${xt} ${y-h} ${xt} ${y-10}" stroke="${C.p2}" stroke-width="9" fill="none" stroke-dasharray="16 11"/>`+G(poly([[-20,-14],[20,-14],[0,18]],C.p2,''),xt,y-6,k):'')+G(iou(ic,q),m,y-u,k*z,w)};
const box=(t,X,y,n,r,g,k=1)=>[...Array(n)].map((_,i)=>G(coin(i,r),X+(i-(n-1)/2)*g,y,k)).join('');

const shopWall=()=>{S(31);let b=cr(-280,-470,560,474,C.p2,5,'')+cr(-300,-560,600,120,C.tm,5,'')+T(0,-470,88,'GameStop',C.wh);b+=cr(-240,-390,220,190,C.wh,4,'')+cr(20,-390,220,190,C.wh,4,'')+G(pad(C.p2),-130,-300,.95)+G(pad(C.tm),130,-300,.95)+cr(-75,-165,150,168,C.pl,4,'')+cr(48,-90,12,44,C.gd,2,'')+cr(-250,-150,130,90,C.mt,3,'')+cr(120,-150,130,90,C.mt,3,'');return b};
const shop=()=>`<g filter="url(#sh)">${M('shopw',shopWall)}</g>`;
const front=d=>{S(40);let b=poly(flat(d,zig()),C.p2);S(41);const px=540+d*270;b+=cr(px-150,520,300,260,C.wh,6)+cr(px-130,540,260,220,d<0?C.mt:C.bg,5,'s2')+G(pad(d<0?C.pl:C.p2),px,650,1.15);
 for(let i=0;i<3;i++)b+=cr(px-140+i*98,850,84,112,[C.gd,C.mt,C.tm,C.bg][(i+(d>0?2:0))%4],4,'s2')+cr(px-128+i*98,866,60,44,C.wh,2,'');b+=cr(px-155,966,310,22,C.pl,3,'s2');
 return b+(d<0?cr(400,920,133,338,C.pl,4,'s2')+cr(500,1080,14,66,C.gd,2,'s2'):cr(548,920,133,338,C.pl,4,'s2')+cr(566,1080,14,66,C.gd,2,'s2'))};

// the question is too long for the shared hook caption, so its three lines are set here
{const all=caption,H=['How did traders owe','more GameStop shares','than there were to buy?'];
 caption=t=>{if(t>=L[1].s-.07)return all(t);const l=L[0],ws=H.join(' ').split(' '),wt=ws.map(w=>w.length+2.2),tot=wt.reduce((a,b)=>a+b);let acc=0,j=0;const st=wt.map(w=>{const r=l.s+acc/tot*(l.e-l.s);acc+=w;return r}),z=80;mx.font=`${z}px "Bagel Fat One"`;
 return H.map((h,n)=>{const w=mx.measureText(h).width+64,y=1322+n*99;S(200+n);return cr(540-w/2,y-z*.62,w,z*1.24,C.pl,4,'s2')+`<text x="540" y="${y+z*.33}" font-size="${z}" text-anchor="middle">${h.split(' ').map(q=>{const i=j++;return`<tspan fill="${t>=st[i]-.03&&(i==ws.length-1||t<st[i+1]-.03)?C.gd:C.wh}">${q}</tspan>`}).join(' ')}</text>`}).join('')}}

// ---- scenes
const F0=s('cut')+1,F1=s('num')-.3,F2=s('coat')-.4,F3=s('ben')-.4,F4=s('why')-.45,F5=W('why',.575),F6=s('same')-.35,F7=s('jan')-.42,F8=s('price')-.05,F9=s('lost')-.35,FA=s('stop')-.4,FB=s('cash')-.22,FC=s('fall')-.42,FD=s('end')-.45,FE=W('end',.52);

function piece(t){// the company is cut into pieces, and one piece is a share
 const g=mix(t,W('share',.12),.4),pq=mix(t,W('share',.5),.5),z=1.3;let b='';const X0=-300,Y0=-562,w=150,h=141.5,ord=[...Array(16).keys()].filter(i=>i!=6).concat(6);
 for(const i of ord){const c=i%4,r=Math.floor(i/4),pk=i==6?pq:0,fl=i==6?Math.abs(Math.cos(pq*Math.PI)):1;if(i==6&&pq>.5)continue;
  b+=G(M('tile'+i,()=>`<clipPath id="tl${i}"><rect x="${X0+c*w-(c?0:20)}" y="${Y0+r*h-(r?0:20)}" width="${w+(c%3?0:20)}" height="${h+(r%3?0:20)}"/></clipPath><g filter="url(#s2)"><g clip-path="url(#tl${i})">${M('shopw',shopWall)}</g></g>`),(c-1.5)*18*g,(r-3)*18*g)}
 let o=G(b,540,GY-6,1.12);
 if(pq>0){const k=pq>.5?1:1,fx=Math.max(.05,Math.abs(Math.cos(pq*Math.PI)));o+=pq<=.5?'':G(share(),lp(625,345,pq),lp(863,1105,pq),lp(.7,1.5,pq)*fx,0,lp(.7,1.5,pq))}
 return o}
const mini=(i,v)=>M('mini'+v,()=>{S(60+v);return v?cr(-15,-12,30,25,v==2?C.tm:NOTE,2,'')+`<rect x="-9" y="-6" width="18" height="4" fill="${v==2?C.wh:C.pl}"/><rect x="-9" y="2" width="12" height="4" fill="${v==2?C.wh:C.pl}"/>`:cr(-15,-12,30,25,C.mt,2,'')+`<rect x="-8" y="-4" width="16" height="8" fill="${C.pl}"/>`});
// 123 notes against 100 shares, one card for each. o1, o2: when each pile fills
function grid(t,o1,o2,z,extra){const X1=322,X2=758,g=37,h=38,B=1228;let b='';const put=(X,n,a,d,v)=>{for(let i=0;i<n;i++){const k=back(P(t,a+i/n*d,.2));if(k<=0)continue;const late=v&&i>=100&&t>extra;b+=G(mini(i,late?2:v),X+(i%10-4.5)*g,B-Math.floor(i/10)*h,k*(late?1.0+.12*Math.max(0,Math.sin((t-extra)*7-i*.2)):1))}};
 put(X1,123,o1,z,1);put(X2,100,o2,z*.7,0);
 const l=P(t,extra-.1,.4);if(l>0)b+=`<path d="M950 ${B-9.5*h}H${lp(950,135,io(l))}" stroke="${C.pl}" stroke-width="7" stroke-dasharray="20 13"/>`;
 return b+tag('123',X1,585,on(t,o1+z*.55),230,118,C.tm,C.wh)+tag('owed',X1,692,on(t,o1+.05),200,60,C.wh,C.pl)+tag('100',X2,690,on(t,o2+z*.3),230,118,C.mt,C.pl)+tag('to buy',X2,797,on(t,o2+.05),200,60,C.wh,C.pl)}
const num=t=>grid(t,W('num',.36),W('num',.77),1.2,W('num',.93))+G(calendar('JAN','2021'),758,880,on(t,F1+.15,W('num',.73))*1.05);

// you, Max and Ben. He bets the price will drop
const Xa=[232,540,848],KA=1.2;
function borrow(t){const BO=W('coat',.42),SE=W('sell',.1),DR=W('bet',.2),BY=W('bet',.39),RE=W('bet',.55),KE=W('bet',.71),FE_=W('bet',.88);
 const[cx,cy,cr_]=where(t,Xa,[[BO,0,1],[SE,1,2],[BY,2,1],[RE,1,0]]),paid=P(t,RE+D,.55),low=t>DR+.18,bn=on(t,s('sell')-.25);let b='';
 b+=G(folk('you',t>RE+.3?'happy':t>W('sell',.7)&&t<s('bet')?'flat':'happy'),Xa[0],GY,KA)+G(folk('Max','happy'),Xa[1],GY,KA)+G(folk('Ben','happy'),Xa[2],GY,KA*bn);
 b+=tag('you',Xa[0],770,1,120,60,C.wh,C.pl)+tag('Max',Xa[1],770,1,130,60,C.wh,C.pl)+tag('Ben',Xa[2],770,bn,130,60,C.wh,C.pl);
 b+=debt('a',Xa[1],Xa[0],728,on(t,BO+.3),'coat',paid,1.02+(t<s('bet')?.13*Math.max(0,Math.sin(P(t,W('sell',.78),.6)*Math.PI)):0),Math.sin(t*3)*1.5);
 // Max's money: ten coins are $100
 const has=t>SE+.75,spent=t>BY,n=spent?4:10;if(has)for(let i=0;i<n;i++)b+=G(coin(i,23),Xa[1]+((i%5)-2)*44+(spent?22:0),GY-(i<5?18:62),back(P(t,SE+.7+i*.02,.25))*(t>KE?1.12:1));
 b+=fly(t,SE+.05,10,.04,.55,[Xa[2],1050],[Xa[1],1200],240,25)+fly(t,BY,6,.05,.5,[Xa[1],1200],[Xa[2],1050],-90,25)+fly(t,W('coat',.72),1,.1,.55,[Xa[1],1050],[Xa[0],1050],170,34);
 b+=G(coat(),cx,GY+cy*300,KA,cr_);
 b+=tag('fee',lp(Xa[1],Xa[0],mix(t,W('coat',.72),.55)),1130,on(t,W('coat',.68),SE-.1),120,56,C.gd,C.pl);
 b+=tag('$100',Xa[1],1115,on(t,SE+.72,BY),190,76,C.gd,C.pl)+tag('$40',Xa[1],1110,on(t,KE),200,92,C.gd,C.pl)+tag('− fee',Xa[1]+4,1198,on(t,FE_),150,58,C.tm,C.wh);
 // the price tag that hangs on the coat
 b+=G(tag(low?'$60':'$100',0,0,1,low?170:190,76,C.wh,low?C.tm:C.pl),Xa[2],1090,on(t,W('sell',.38),BY-.02)*flip(t,DR));
 const ar=on(t,DR,BY);b+=G(M('dn',()=>{S(63);return poly([[-26,-90],[26,-90],[26,10],[62,8],[0,84],[-62,8],[-26,10]],C.tm,'s2')}),700,600+12*Math.sin(t*6),ar*.95);
 return b}
// five in a row: the coat goes down the line, comes back, and then gets expensive
const Xb=[205,372,539,706,873],KB=.98,NY=835;
function five(t){const BD=W('catch',.4),c=s('catch'),h=[[W('ben',.46),2,3],[W('ben',.75),3,4],[W('pay',.06),4,3],[W('pay',.26),3,2],[W('pay',.56),2,1],[W('pay',.78),1,0]],back0=e('pay')+.02,und=t>back0;
 let[cx,cy,r]=where(t,Xb,h);if(und){const q=mix(t,back0,.4);cx=lp(Xb[0],Xb[4],q);cy=-Math.sin(q*Math.PI)*.8;r=0}
 const p2=und?1-P(t,back0,.3)*1.001:P(t,W('pay',.26)+D,.5),p1=und?1-P(t,back0,.3)*1.001:P(t,W('pay',.78)+D-.05,.5),lose=W('catch',.72),up=W('catch',.3),sad=t>lose;let b='';
 const nm=['you','Max','Ben','Zoe','Cara'],pul=(a,d=.6)=>.16*Math.max(0,Math.sin(P(t,a,d)*Math.PI));
 const ks=[1,1,1+pul(W('ben',.08))*.4,on(t,W('ben',.36)),on(t,W('ben',.66))];
 nm.forEach((n,i)=>{b+=G(folk(n,n=='Zoe'&&sad?'sad':n=='Ben'&&und&&t>c+.4?'flat':'happy'),Xb[i],GY,KB*ks[i])});
 const o1=1.0+pul(W('two',.5),.7)+pul(W('two',.28),.5),o2=1.0+pul(W('two',.76),.7)+pul(W('two',.28),.5);
 b+=debt('a',Xb[1],Xb[0],NY-42,on(t,F3+.1,BD),'coat',Math.max(0,p1),o1*.84,Math.sin(t*3)*1.5,122)+debt('b',Xb[3],Xb[2],NY-42,on(t,W('ben',.46)+.3,BD),'coat',Math.max(0,p2),o2*.84,Math.sin(t*3+2)*1.5,122);
 nm.forEach((n,i)=>b+=tag(n,Xb[i],NY,ks[i],100,50,C.wh,C.pl));
 // Cara's five coins sit with Zoe until she pays them back
 const zc=(t>W('ben',.75)+.6&&t<W('pay',.06))||(und&&t<lose-.1);if(zc)for(let i=0;i<5;i++)b+=G(coin(i,17),Xb[3]+(i-2)*31,GY-14,1);
 b+=fly(t,W('ben',.75),5,.05,.5,[Xb[4],1090],[Xb[3],1230],200,22)+fly(t,W('pay',.06),5,.04,.45,[Xb[3],1230],[Xb[4],1090],120,22)+fly(t,W('pay',.56),5,.04,.45,[Xb[1],1100],[Xb[2],1100],120,22)+fly(t,W('ben',.42),1,.1,.5,[Xb[3],1100],[Xb[2],1100],150,28);
 b+=G(coat(),cx,GY+cy*290,KB,r);
 b+=tag('1 coat',Xb[4]-8,700,on(t,W('two',.02),W('pay',.02)),180,64,C.tm,C.wh)+tag('2 owed',455,543,on(t,W('two',.24),W('pay',.02)),280,84,C.pl,NOTE);
 // the price goes up, and Zoe pays more than she got
 b+=G(tag(t>up+.18?'$$$$':'$$',0,0,1,t>up+.18?160:110,64,C.wh,t>up+.18?C.tm:C.pl),Xb[4],1120,on(t,c-.1)*flip(t,up)*(1+pul(up+.15,.5)*2));
 const bd=on(t,W('catch',.42));if(bd>0){b+=G(M('brd',()=>{S(66);return cr(-395,-88,790,176,PALE,6,'s2')+T(-300,-22,50,'got',C.pl)+T(-300,58,50,'pays',C.pl)}),540,592,bd);for(let i=0;i<13;i++){const u=i<5,j=u?i:i-5,k=back(P(t,W('catch',u?.46:.5)+j*.05,.2));if(k<=0)continue;const ex=!u&&j>=5;if(ex)b+=G(M('exr',()=>{S(69);return blob(0,0,40,C.tm,'')}),370+j*68,u?552:632,back(P(t,lose,.25)));b+=G(coin(j,28),370+j*68,u?552:632,k)}}
 if(sad)for(let i=0;i<8;i++){const u=t-lose-i*.07;if(u<0||u>1.2)continue;const X=Xb[3]+(rnd(i)-.4)*300*u,Y=1060-280*u+900*u*u;if(Y<GY+10)b+=G(coin(i,20),X,Y,Math.min(1,u*8),u*300)}
 return b}
// more people download games, so fewer visit the shop
function lazy(t){const g=P(t,W('why',.1),1.5);return G(shop(),330,GY,.68)+G(M('tv',()=>{S(71);return cr(-28,-90,56,92,C.pl,4,'s2')+cr(-120,-16,240,20,C.pl,3,'s2')+cr(-200,-390,400,310,C.pl,6)+cr(-178,-368,356,262,C.mt,4,'')}),745,GY,1.0)+G(pad(C.pl),745,GY-280+Math.sin(t*4)*6,1.15)+G(M('bar0',()=>{S(72);return cr(-140,-18,280,36,C.wh,3,'')}),745,GY-150)+cr2(745-132,GY-160,264*g)+tag('download',745,GY-440,on(t,F4+.25),300,64,C.wh,C.pl)+G(dnarr(),745,GY-540+12*Math.sin(t*7),on(t,W('why',.12))*.7)}
const cr2=(X,Y,w)=>w<4?'':`<rect x="${X}" y="${Y}" width="${w.toFixed(1)}" height="20" fill="${C.tm}"/>`;
const dnarr=(c=C.tm)=>M('dn'+c,()=>{S(63);return poly([[-26,-90],[26,-90],[26,10],[62,8],[0,84],[-62,8],[-26,10]],c,'s2')});
// traders bet that the share's price will drop
const paddle=()=>M('paddle',()=>{S(74);return cr(-9,-60,18,260,'#8a5a3c',2,'s2')+blob(0,-120,78,C.p2)+G(dnarr(C.gd),0,-117,.6)});
function bets(t){const dn=mix(t,W('why',.8),.8);let b=G(share(),540,lp(595,640,dn)+Math.sin(t*4)*4,1.05)+G(dnarr(),330,610+Math.sin(t*6)*10,on(t,W('why',.8))*1.05)+G(dnarr(),750,610+Math.sin(t*6)*10,on(t,W('why',.8)+.08)*1.05);
 [215,500,785].forEach((X,i)=>{const k=on(t,W('why',.6)+i*.07);b+=G(folk(i==1?'trader2':'trader','happy'),X,GY,.95*k)+G(paddle(),X+96,960,on(t,W('why',.68)+i*.09)*.95,3+Math.sin(t*5+i)*3)});return b}
// the same row of five, now with a share
const TB=[W('same',.1),W('same',.3),W('same',.55),W('same',.82)];
function shares(t){const[cx,cy,r]=where(t,Xb,[[TB[0],0,1],[TB[1],1,2],[TB[2],2,3],[TB[3],3,4]]);let b='';const nm=['owner','trader','buyer','trader2','buyer2'];
 nm.forEach((n,i)=>b+=G(folk(n),Xb[i],GY,KB*on(t,F6+.1+i*.05)));
 b+=debt('a',Xb[1],Xb[0],NY-42,on(t,TB[0]+.25),'share',0,.84,Math.sin(t*3)*1.5,122)+debt('b',Xb[3],Xb[2],NY-42,on(t,TB[2]+.25),'share',0,.84,Math.sin(t*3+2)*1.5,122);
 nm.forEach((n,i)=>b+=tag(n.replace('2',''),Xb[i],NY,on(t,F6+.2+i*.05),100,40,C.wh,C.pl));
 b+=fly(t,TB[1],5,.05,.45,[Xb[2],1100],[Xb[1],1100],150,22)+fly(t,TB[3],5,.05,.45,[Xb[4],1100],[Xb[3],1100],150,22)+G(share(),cx,1105+cy*290,.66,r);
 return b+stamp('STILL ALLOWED',on(t,W('now',.35),1e9,.25),540,552,-2,620,70,C.p2)}
// traders have to buy shares back. The crowd gets there first
const RUSH=W('jan',.7),Xc=[388,612,836],PX=i=>[120,214,308,470,560,700,790,930,1010,392][i];
function rush(t){let b=M('shelf',()=>{S(81);return cr(150,632,780,26,C.p2,4,'s2')+cr(190,655,22,50,C.pl,2,'s2')+cr(868,655,22,50,C.pl,2,'s2')});const sad=t>RUSH+.7;
 for(let i=0;i<8;i++)if(t<RUSH+i*.09)b+=G(share(),196+i*98,592,.36);
 Xc.forEach((X,i)=>{b+=G(folk(i==1?'trader2':'trader',sad?'sad':t>W('jan',.3)?'o':'happy'),X,GY,.98)+G(iou('share'),X,812,on(t,F7+.2+i*.08)*.78*(1+.13*Math.max(0,Math.sin(P(t,W('jan',.42),.7)*Math.PI*2))),Math.sin(t*3+i)*2)});
 const ak=on(t,W('jan',.34),RUSH+.45);if(ak>0)Xc.forEach(X=>{b+=`<path d="M${X} 742V${lp(742,684,ak)}" stroke="${C.tm}" stroke-width="10"/>`+G(poly([[-22,14],[22,14],[0,-20]],C.tm,''),X,676,ak)});return b}
const rushers=t=>{let b='';const out0=F9+.1;for(let i=0;i<10;i++){const early=i<3,k=on(t,early?F7+.15+i*.07:RUSH-.25+(i-3)*.05,out0),X=PX(i),d=X<540?-1:1,q=early?1:out(P(t,RUSH-.25+(i-3)*.05,.4));b+=G(person(CC[(i*2+1)%5],i,'happy'),X+d*(1-q)*300,1338+(i%2)*28-Math.abs(Math.sin(t*(t>RUSH-.3?11:5)+i))*(t>RUSH-.3?20:6),1.42*k)}
 for(let i=0;i<8;i++){const a=RUSH+i*.09,q=mix(t,a,.4);if(q<=0||t>out0+.3)continue;const X=PX(i);b+=G(share(),lp(196+i*98,X,q),lp(592,1136+(i%2)*28,q)-Math.sin(q*Math.PI)*50-(q>=1?Math.abs(Math.sin(t*11+i))*16:0),lp(.36,.42,q)*on(t,a-1,out0),Math.sin(t*5+i)*7)}
 return b+G(M('rsign',()=>{S(83);return cr(-8,-180,16,184,'#8a5a3c',2,'s2')+cr(-108,-248,216,84,C.tm,4,'s2')+T(0,-188,56,'Reddit',C.wh)}),196,1262,on(t,F7+.15,out0),Math.sin(t*4)*3)};
// the price tower, outside. One coin is $20, to scale: $17.25, $347.51, $50.31
const TX=1500,CH=84,V0=17.25/20,V1=347.51/20,V2=50.31/20,UP=W('price',.5),DN=W('fall',.03);
function tower(t){const fall=t>FC-.4,u=P(t,UP,1.25),v=fall?lp(V1,V2,P(t,DN,.85)**1.7):lp(V0,V1,u<=0?0:io(u)),k=fall?1:on(t,F8-.4);let b='';
 const shake=(fall?P(t,DN-.3,.3)*(1-P(t,DN+.9,.3)):u>0&&u<1?1:0);
 for(let i=0;i<Math.ceil(v);i++){const f=Math.min(1,v-i);b+=G(M('step'+i%6,()=>{S(90+i%6);return cr(-150,-80,300,80,i%2?C.gd:C.g2,5,'s2')+cr(-120,-46,240,10,i%2?C.g2:C.gd,2,'')}),TX+(rnd(i+3)-.5)*22+Math.sin(t*20+i*.5)*i*.9*shake,GY-i*CH,k,0,k*f)}
 const top=GY-v*CH;b+=G(share(),TX+Math.sin(t*20+v*.5)*v*.9*shake,top-125,1.45*k,Math.sin(t*(shake?14:3))*(shake?5:2));
 if(!fall)b+=tag('under $20',TX+500,GY-70,on(t,W('price',.33),FC-1),440,112,C.wh,C.pl)+tag('almost $350',TX+(-490),GY-V1*CH+250,on(t,UP+1.0),560,112,C.tm,C.wh);
 else{b+=tag('near $50',TX,top-650,on(t,DN+.85),440,120,C.tm,C.wh);if(t>DN)for(let i=0;i<30;i++){const a=DN+i*.026,y0=GY-V1*CH+i*48,w=t-a;if(w<0||w>1.7)continue;const Y=y0-220*w+1500*w*w;if(Y<GY-10)b+=G(coin(i,52),TX+(i%2?1:-1)*(120+w*(260+rnd(i)*420)),Y,1,w*400)}}
 return b}
function buyers(t){// at the base: a crowd on the way up, the late buyers on the way down
 let b='';if(t<FC-.5){for(let i=0;i<8;i++){const X=TX+(i<4?-680+i*140:270+(i-4)*140),kk=on(t,F8-.1+i*.05);if(i<2||i>3)continue;b+=G(person(CC[(i*2)%5],i,'happy'),X,GY+70+(i%2)*30-Math.abs(Math.sin(t*9+i))*26,2.3*kk)}return b}
 const lost=t>W('fall',.8);[-400,430].forEach((d,i)=>{const X=TX+d,k=on(t,FC+.3+i*.1);b+=G(folk(i?'Zz':'Yy',lost?'sad':t>DN+.3?'o':'happy'),X,GY+40,1.75*k)+G(share(),X,GY-200,1.05*k,Math.sin(t*3+i)*3)+tag('bought late',X,GY-690,on(t,W('fall',.64)+i*.08),470,92,C.wh,C.pl);
  if(lost)for(let j=0;j<10;j++){const w=t-W('fall',.8)-j*.07;if(w<0||w>1.2)continue;if(GY-330-300*w+1000*w*w<GY+70)b+=G(coin(j,34),X+(rnd(j+i*9)-.5)*520*w,GY-330-300*w+1000*w*w,Math.min(1,w*8)*(1-P(w,.9,.3)),w*300)}});return b}
F.Yy=[C.mt,2];F.Zz=[C.b3,1];
// buying back at the high price: money pours out
function losses(t){const all=W('lost',.63),q=mix(t,all,.4),Z=W('lost',.42),zk=on(t,Z,all-.02);let b='',cs='';
 const XC=[222,540,858],XA=[210,390,570],sl=mix(t,Z-.15,.4)*(1-q);
 [0,1,2].forEach(i=>{const X=lp(XC[i],XA[i],sl),a=W('lost',.1)+i*.1,sad=t>a+.25;b+=G(folk(i==1?'trader2':'trader',sad?'sad':'o'),X,GY,lp(1.15,1.0,sl));
  b+=G(share(),X,lp(560,1075,mix(t,a,.45)),.56*on(t,a-.05));
  b+=G(iou('share',P(t,a+.4,.5)),X,lp(755,810,sl),on(t,F9+.15+i*.05)*.72)
  const n=t>all?46:18,a2=t>all?all+.15:a+.1;for(let j=0;j<n;j++){const w=t-a2-j*.04;if(w<0||w>1.3)continue;const Y=1020-520*w+1100*w*w;if(Y<GY+10)cs+=G(coin(j,24),X+(rnd(j+i*31)-.5)*430*w,Y,Math.min(1,w*8),w*300)}});
 if(zk>0){for(let j=0;j<9;j++){const w=t-Z-.25-j*.07;if(w<0||w>1.2)continue;const Y=1000-420*w+1100*w*w;if(Y<GY)cs+=G(coin(j,24),815+(rnd(j+77)-.5)*420*w,Y,Math.min(1,w*8)*zk,w*300)}b+=G(folk('Zoe','sad'),815,GY,1.2*zk)+tag('Zoe',815,765,zk,140,64,C.wh,C.pl)+G(coat(),815,1175,.5*zk)}
 return cs+b+tag('lost money',lp(540,390,sl),lp(590,610,sl),on(t,W('lost',.28),all-.05),420,84,C.tm,C.wh)+tag('−$ billions',540,620,on(t,W('lost',.78)),640,130,C.tm,C.wh)}
// phones: the Buy button is taken away, the Sell button stays
const phone=n=>M('ph'+n,()=>{S(101+n.length);return cr(-150,-600,300,600,C.pl,7)+cr(-130,-565,260,520,n=='Robinhood'?C.mt:NOTE,4,'')+cr(-32,-588,64,12,C.p2,2,'')+T(0,-505,n=='Robinhood'?46:44,n,C.pl)+G(share(),0,-390,.82)+cr(-112,-148,224,82,C.wh,4,'s2')+T(0,-90,56,'Sell',C.pl)});
const ST=W('stop',.55);
function phones(t){let b='';[[250,.86,'other app',W('stop',.34)],[830,.86,'other app',W('stop',.4)],[540,1.12,'Robinhood',FA+.08]].forEach(([X,z,n,a],i)=>{const k=on(t,a)*z,j=ST+[.12,.2,0][i];b+=G(phone(n)+(t<j+.05?G(M('buy',()=>{S(104);return cr(-112,-260,224,88,C.gd,4,'s2')+T(0,-196,62,'Buy',C.pl)}),0,0,1):G(M('nobuy',()=>{S(105);return cr(-112,-260,224,88,'#b9a4ad',4,'')+T(0,-196,62,'Buy',C.wh)}),0,0,1))+G(M('xx',()=>{S(106);return G(cr(-140,-15,280,30,C.tm,3,'s2'),0,0,1,20)+G(cr(-140,-15,280,30,C.tm,3,'s2'),0,0,1,-20)}),0,-216,back(P(t,j,.22))),X,GY-6,k)});return b}
const tappers=t=>[0,1,2,3,4,5,6,7].map(i=>{const X=[110,205,300,395,685,780,875,970][i],k=on(t,FA+.2+i*.04,e('cash')-.1),no=t>ST+.3;return G(person(CC[(i*3+1)%5],i,no?'sad':'happy'),X,1345+(i%2)*26-(no?0:Math.abs(Math.sin(t*7+i))*12),1.3*k)}).join('');
// Robinhood's own reason, inside its speech bubble
const MR=W('cash',.42);
function reserve(t){const bk=on(t,W('cash',.02)),lv=mix(t,MR,.6),ly=lp(772,668,lv);let b=G(office('Robinhood',C.mt,400,270),540,GY);
 b+=G(M('bubble',()=>{S(111);return poly([[-60,-14],[0,72],[70,-14]],PALE,'s2')+cr(-395,-385,790,386,PALE,9)}),540,872,bk);if(bk<.9)return b;
 b+=G(M('jar',()=>{S(112);return cr(-330,-225,660,226,C.wh,4,'')+cr(-346,-232,22,240,C.p2,3,'s2')+cr(324,-232,22,240,C.p2,3,'s2')+cr(-346,-10,692,24,C.p2,3,'s2')}),540,842);
 for(let i=0;i<48;i++){const a=i<24?W('cash',.14)+i*.02:MR+.15+(i-24)*.03,q=P(t,a,.32);if(q>0)b+=G(coin(i,23),540+(i%12-5.5)*52,lp(570,805-Math.floor(i/12)*44,q*q),Math.min(1,q*6))}
 b+=`<path d="M206 ${ly-44}H874" stroke="${C.tm}" stroke-width="10" stroke-dasharray="24 14"/>`+tag(lv>0?'set aside more':'set aside',540,540,on(t,W('cash',.26))*(1+.12*Math.sin(P(t,MR,.4)*Math.PI)),300,66,lv>0?C.tm:C.wh,lv>0?C.wh:C.pl);
 return b}
// the answer: one share, sold twice, owed twice
function answer(t){const X=[232,540,848],a=W('end',.66),c=W('end',.84),q=mix(t,a,.45),r=mix(t,c,.45);let b=G(share(),540,1085,1.75*on(t,FE+.1),Math.sin(t*3)*2);
 b+=[[-1,W('end',.68)],[1,W('end',.86)]].map(([d,z],i)=>{const k=on(t,z);return k<=0?'':`<path d="M${540+d*130} 905L${540+d*lp(130,200,k)} ${lp(905,790,k)}" stroke="${C.p2}" stroke-width="10" stroke-dasharray="16 11"/>`+G(iou('share'),540+d*205,690,k*1.5,d*4+Math.sin(t*3+i)*1.5)}).join('');
 return b}

film({sign:'GAMES',signW:560,front,room:()=>roomBox(C.pl,C.mt),hookY:1235,
 hook:t=>{const n=(X,Y,r,a,z=1.55)=>{const q=a<0?1:back(P(t,a,.3));return G(iou('share'),X,Y,z*q*(a<0?1:lp(1.5,1,cl(q))),r)};return n(-265,-640,-10,-1)+n(265,-655,9,-1)+G(share(),0,-385,2.9,-3)+n(-290,-110,7,W('hook',.28))+n(290,-95,-8,W('hook',.4))},
 cam:[[0,540,GY,1],[F8-.05,540,GY,1],[F8+.6,TX,1180,.6],[e('price')+.05,TX,1180,.6],[e('price')+.6,540,GY,1],[e('cash')+.05,540,GY,1],[e('cash')+.6,TX,1180,.6],[e('fall')+.05,TX,1180,.6],[e('fall')+.65,540,GY,1],[99,540,GY,1]],
 body:t=>x(t,F0,F1,()=>piece(t))+x(t,F1,F2,()=>num(t))+x(t,F2,F3,()=>borrow(t))+x(t,F3,F4,()=>five(t))+x(t,F4,F5,()=>lazy(t))+x(t,F5,F6,()=>bets(t))+x(t,F6,F7,()=>shares(t))+x(t,F7,F9,()=>rush(t))+x(t,F9,FA,()=>losses(t))+x(t,FA,FB,()=>phones(t))+x(t,FB,FC+.5,()=>reserve(t))+x(t,FD,FE,()=>grid(t,FD+.2,FD+.5,.7,W('end',.2)))+x(t,FE,1e4,()=>answer(t)),
 over:t=>{let b='';if(t>F8-.2&&t<e('price')+.7||t>e('cash')&&t<e('fall')+.7)b+=tower(t)+buyers(t);
  if(t>F4&&t<F5+.3)b+=[0,1,2,3,4,5,6,7].map(i=>{const stay=i==0,q=stay?0:mix(t,W('why',.12)+i*.09,.9),X=lp(130+i*62,560+i*62,q),mv=q>0&&q<1;return G(person(CC[(i*2+1)%5],i,'happy')+(q>.6?G(pad(C.pl),0,-34,.42):''),X,1335+(i%2)*28-Math.abs(Math.sin(t*(mv?15:4)+i))*(mv?18:5),1.4*on(t,F4+.15+i*.04,F5-.1))}).join('');
  if(t>F7&&t<F9+.5)b+=rushers(t);if(t>FA&&t<FC+.3)b+=tappers(t);return b},
 ink:t=>t>F8+.3&&t<e('price')+.35||t>e('cash')+.35&&t<e('fall')+.35?C.wh:C.pl,
 foot:[[0],[s('num')-.1,'From an SEC staff report. Counts shares open to public trading.','Other counts that month ran from about 114 to 144.'],[s('coat')-.1,'A made-up example.'],[s('why')-.1],[s('same')-.1,'In real life, brokers usually do the lending.'],[s('jan')-.1,'Some buyers just thought the shares were too cheap.'],[s('price')-.1,'Closing price: $347.51 on January 27, 2021,','before each share was split into four in 2022.'],[s('lost')-.1,'Estimated at more than $19 billion by January 29, 2021,','counting losses on paper. Source: Ortex.'],[s('stop')-.1,'January 28, 2021.','Robinhood allowed limited buying from the next day.'],[s('fall')-.1,'Closing price: $50.31 on February 9, 2021.','It jumped again later that month.'],[s('end')-.1,'From an SEC staff report: 122.97 for every 100, January 2021.']]});

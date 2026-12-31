// Plum frame, mint screen: always a TV. Tomato shirt is "you", purple is the brand next door.
// To scale: one coin is $10 (200 coins against 23, 23 + 4, 4 = $40, 2 = $20). Glass is .3 px per mm. Now: 26 slabs against 27 is up 3.8%.
const GL='#cdeee5',PK='#ffd9e2',shine=(x,y,h,w=26)=>poly([[x,y+h],[x+h*.55,y],[x+h*.55+w,y],[x+w,y+h]],C.wh,'').replace('fill=','opacity=".5" fill=');
const shoe=c=>M('shoe'+c,()=>{S(22);return poly([[-52,-40],[-20,-44],[-4,-20],[42,-6],[56,18],[-54,18]],c,'')+cr(-56,16,114,12,C.pl,2,'')+cr(-16,-28,18,6,C.wh,1,'')+cr(-6,-16,18,6,C.wh,1,'')});
// what is on the screen, drawn 100 wide around 0,0
const SC={off:()=>shine(-34,-17,34,7)+shine(-20,-17,34,3),
 show:()=>{S(24);return cr(-50,-28,100,56,C.mt,.3,'')+blob(24,-10,9,C.wh,'')+poly([[-50,28],[-50,4],[-26,-10],[-4,8],[14,-2],[50,14],[50,28]],C.p2,'')+poly([[-50,28],[-50,17],[-10,12],[50,20],[50,28]],C.b2,'')},
 ad:()=>{S(25);return cr(-50,-28,100,56,PK,.3,'')+G(shoe(C.tm),-13,3,.56)+cr(20,-22,26,18,C.gd,1,'')+T(33,-8.500,14,'ad',C.pl)+cr(22,3,24,5,C.b2,.5,'')+cr(22,13,17,5,C.b2,.5,'')},
 vizio:()=>T(0,9,28,'Vizio',C.pl),fifty:()=>T(0,6.500,19,'50-inch',C.pl),fiftyfive:()=>T(0,6.500,19,'55-inch',C.pl),price:()=>shine(-38,-17,34,7)+T(0,12,38,'$',C.tm),hole:()=>`<rect x="-49" y="-27" width="98" height="54" fill="${C.p2}"/>`};
// a TV w wide. feet stand on 0,0. old: thick plasma frame. legs 0: hangs, bottom of the frame on 0,0
const tvM=(w,old=0,legs=1)=>({th:w*(old?.075:.036),f:legs?w*.075:0,h:w*.5625}),mid=(w,old=0,legs=1)=>{const m=tvM(w,old,legs);return -(m.f+m.th+m.h/2)};
const tv=(w,o='off',old=0,legs=1)=>M('tv'+w+o+old+legs,()=>{S(23);const{th,f,h}=tvM(w,old,legs);
 return(legs?poly([[-w*.36,0],[-w*.3,-f-6],[-w*.25,-f-6],[-w*.27,0]],C.pl,'')+poly([[w*.36,0],[w*.3,-f-6],[w*.25,-f-6],[w*.27,0]],C.pl,''):'')
 +cr(-w/2-th,-f-h-2*th,w+2*th,h+2*th,C.pl,w/110)+(old?cr(-w/2-th*.7,-f-h-th,th*.42,h,C.p2,1,'')+cr(w/2+th*.28,-f-h-th,th*.42,h,C.p2,1,''):'')+cr(-w/2,-f-h-th,w,h,C.mt,w/300,'')+G(SC[o](),0,mid(w,old,legs),w/100)});
const screen=(w,o='off')=>M('scr'+w+o,()=>{S(26);const h=w*.5625;return cr(-w/2,-h/2,w,h,C.pl,2,'s2')+cr(-w/2+6,-h/2+6,w-12,h-12,C.mt,1,'')+G(SC[o](),0,0,(w-12)/100)});
// the TV's eye. o: 1 open, 0 shut
const eye=(o,x,y,k=1,look=0)=>k<=0?'':G(M('eyeb',()=>{S(27);return cr(-62,-36,124,72,C.pl,5,'s2')})+(o>.08?G(`<ellipse rx="46" ry="26" fill="${C.wh}"/><circle cx="${look*18}" cy="3" r="17" fill="${C.tm}"/><circle cx="${look*18}" cy="3" r="8" fill="${C.pl}"/>`,0,0,1,0,o):`<path d="M-42 -4q42 26 84 0" stroke="${C.wh}" stroke-width="8" fill="none" stroke-linecap="round"/>`),x,y,k);
const tick=(k,x,y,no=0)=>k<=0?'':G(M('tick'+no,()=>{S(28);return blob(0,0,34,no?C.tm:C.mt)+(no?`<path d="M-12 -12l24 24m0 -24l-24 24" stroke="${C.wh}" stroke-width="9" stroke-linecap="round"/>`:`<path d="M-15 1l10 12l21 -25" stroke="${C.pl}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)}),x,y,k);
const toggle=q=>M('tgb'+(q>.5),()=>{S(29);return cr(-80,-42,160,84,q>.5?C.b2:C.tm,6,'s2')})+G(M('tgk',()=>{S(30);return blob(0,0,32,C.wh)}),lp(38,-38,q),0);
const me=(m,x,k=1,a=0)=>G(guy(C.tm,0,m),x,GY,k,a)+tag('you',x,GY-438*k,1,110,56,C.wh,C.pl);
// flat rows of $10 coins, per to a row, so 200 coins stay quick to draw
const rowC=(n,i,per=14,g=24)=>M('row'+n+i%4+per+g,()=>{S(210+i%4);let b='';for(let j=0;j<n;j++){const x=(j-(per-1)/2)*g;b+=blob(x,-g/2,g*.55,C.g2,'')+blob(x,-g/2,g*.38,C.gd,'')}return`<g filter="url(#s2)">${b}</g>`});
const heap=(n,shown,per=14,g=24)=>{let b='';for(let i=0;i*per<n;i++){const k=cl(shown-i);if(k>0)b+=G(rowC(Math.min(per,n-i*per),i,per,g),0,-i*g,1,0,k)}return b};
const bench=(x,w,h)=>M('bn'+w+h,()=>{S(37);return cr(-w/2,-h+12,w,h-12,C.p2,4,'s2')+cr(-w/2+14,-h+46,w-28,h-60,'#6d3a8c',3,'')+cr(-w/2-10,-h,w+20,30,C.pl,3,'s2')});
const price=(l,x,y,k,z=96)=>tag(l,x,y,k,200,z,C.wh,C.tm);
const near=(t,a,b,f)=>t>a-.05&&t<b+.1?set(t,a,b-.25,f):'';
const F1=s('glass')-.25,F2=s('extra')-.2,F3=s('make')-.3,F4=s('why')-.28,F5=s('ads')-.18,F6=s('vizio')-.27,F7=s('twenty')-.17,F8=s('back')-.22,F9=s('off')-.3,F10=s('now')-.3,F11=s('so')-.3,F12=s('later')-.08;
// 1. 50 inches for 200 coins, then 55 inches for 23
const oldSet=(t,n,yr,pr)=>{const y=-22*n;return G(heap(200,n,10,22),0,0)+G(tv(300,'fifty',1),0,y)+tag('2007',0,y-268,yr,190,72,C.pl,C.gd)+price('$2,000',0,-215,pr,86)};
const newSet=(t,a,n,td,pr,o='fiftyfive')=>G(heap(23,n,12,22),0,0)+G(tv(330,o),0,-44*n/2,a)+tag('today',0,-560,td,220,78,C.pl,C.gd)+price('$230',0,-400,pr,122);
function then(t){const a=s('cut')+1.05,m=io(P(t,s('today')-.2,.5)),gw=io(P(t,W('then',.52),W('then',.9)-W('then',.52))),n=20*gw,q=P(t,a,.32),fall=(1-q*q)*-700*(q>0?1:3),z0=Math.min(2,735/(306+22*n));
 return G(oldSet(t,n,on(t,W('then',.06)),on(t,W('then',.72))),lp(540,312,m),GY+fall,z0)
 +(t>s('today')?G(newSet(t,on(t,s('today')+.15),2*io(P(t,W('today',.5),.3)),on(t,s('today')+.05),on(t,W('today',.57))),745,GY):'')}
// 2. screens cut from a sheet of glass, sizes to scale
const X0=165,Y0=598,pos=i=>[X0+8+172.5+(i>2?355:0),Y0+10+97+(i%3)*204];
const pane=(x,y,w,h,k)=>M('pane'+k,()=>{S(60+k);return cr(x,y,w,h,GL,3)});
const waste=(k,p)=>k<=0?'':`<g opacity="1">${G(M('ws'+k.toFixed(0)+p.length+p[0][0],()=>{S(64);return poly(p,C.tm,'')+`<clipPath id="wc${p[0][0].toFixed(0)}"><polygon points="${p.map(q=>q.join(',')).join(' ')}"/></clipPath><g clip-path="url(#wc${p[0][0].toFixed(0)})">${[...Array(60)].map((_,i)=>`<path d="M${i*40-900} 1300L${i*40-100} 500" stroke="${C.td}" stroke-width="12"/>`).join('')}</g>`}),0,0,1)}</g>`;
function glass(t){const q=P(t,s('glass')-.05,.4),dy=(1-out(q))*720,g0=s('glass')+.55,g1=e('glass')-.25,ts=[g1+.05,W('three',.3),W('three',.36),W('six',.42),W('six',.46),W('six',.5)],w1=W('three',.68),nb=s('six')-.1,add=io(P(t,W('six',.17),.45)),w2=W('six',.38),big=t>W('six',.17);
 let b='';
 const wk=on(t,F1+.25,nb);b+=G(guy(C.p2,2,t>w1+.1?'sad':t>g0?'happy':'o',C.gd,1),848,GY,1.4*wk);
 let sh=pane(X0,Y0,561,660,1)+shine(X0+390,Y0+60,150,28)+shine(X0+440,Y0+60,150,12);
 if(big)sh+=G(pane(X0+555,Y0,195,660,2),0,(1-add)*700);
 const L1=[[X0+361,Y0+3],[X0+558,Y0+4],[X0+558,Y0+657],[X0+3,Y0+657],[X0+3,Y0+620],[X0+361,Y0+620]],L2=[[X0+717,Y0+3],[X0+747,Y0+4],[X0+747,Y0+657],[X0+3,Y0+657],[X0+3,Y0+620],[X0+717,Y0+620]];
 if(t>w1&&t<nb+.2)sh+=waste(1,L1);if(t>w2)sh+=waste(1,L2);
 ts.forEach((a,i)=>{const[x,y]=pos(i),k=back(P(t,a,.3));if(k<=0)return;sh+=G(screen(345),x,y,1+.12*Math.sin(Math.PI*P(t,a,.35)),Math.sin(Math.PI*P(t,a,.35))*3);
  const c=W('six',.76)+i*.09;sh+=t<c+.18?G(T(0,48,140,i+1,C.pl),x,y,on(t,Math.max(a+.12,s('three')+.45+i*.01),1e9)*(t>c?flip(t,c):1)):tag('cheaper',x,y,flip(t,c),240,68,C.tm,C.wh)});
 // the scissors go round the first screen
 if(t>g0-.2&&t<g1+.35){const[cx,cy]=pos(0),p=cl((t-g0)/(g1-g0)),R=[[cx-172,cy-97],[cx+172,cy-97],[cx+172,cy+97],[cx-172,cy+97],[cx-172,cy-97]],d=p*2*(344+194);let l=d,i=0;const ln=[344,194,344,194];while(i<3&&l>ln[i]){l-=ln[i];i++}const f=Math.min(1,l/ln[i]),x=lp(R[i][0],R[i+1][0],f),y=lp(R[i][1],R[i+1][1],f);
  if(t<g1+.1)sh+=`<path d="M${R.slice(0,i+1).map(p=>p.join(' ')).join('L')}L${x} ${y}" stroke="${C.pl}" stroke-width="7" fill="none"/>`;sh+=G(scis(8+13*Math.abs(Math.sin(t*13)),C.wh,C.tm,C.pl),x,y,.8*on(t,g0-.2,g1+.05),[90,180,270,360][i])}
 b+=G(sh,0,dy);
 b+=tag('wasted',X0+460,Y0+330,on(t,w1+.1,nb),190,48,C.wh,C.tm);
 const h=t>s('six')+.28?'newer factories':'older factories';
 return b+tag('sheet of glass',540,542,on(t,s('glass')+.4,s('three')-.25),400,60,C.pl,C.gd)+(t>s('three')?tag(h,540,542,on(t,s('three')-.02)*flip(t,s('six')+.1),470,60,C.pl,C.gd):'')}
// 3. more screens than anybody needs
const factory=()=>M('fact',()=>{S(66);return cr(62,-410,54,200,C.pl,4,'s2')+cr(-140,-250,280,250,C.p2,5)+poly([[-146,-246],[-146,-330],[-54,-250],[-54,-330],[40,-250],[40,-330],[142,-246]],C.pl,'s2')+[0,1,2].map(i=>cr(-116+i*84,-206,60,52,i==1?C.gd:C.wh,3,'')).join('')+cr(20,-112,130,112,C.pl,3,'')});
function extra(t){const X=278,a=s('extra'),dl=i=>i<4?W('extra',.1)+i*.2:W('extra',.27)+(i-4)*.115;let b='';
 b+=G(factory(),X,GY,1.12)+tag('screen factory',X,GY-430,on(t,F2+.35),290,40,C.wh,C.pl);
 for(let i=0;i<3;i++){const q=(t*.8+i/3)%1;b+=G(M('puff',()=>{S(67);return blob(0,0,34,C.b2)}),X+100+q*30,GY-480-q*120,Math.min(q*3,(1-q)*2))}
 b+=G(M('rack',()=>{S(68);let r=cr(-140,-306,280,306,C.pl,5);for(let i=0;i<4;i++)r+=`<rect x="${-122+(i%2)*126}" y="${-286+Math.floor(i/2)*140}" width="118" height="100" fill="${C.p2}" stroke="${C.b3}" stroke-width="4" stroke-dasharray="9 8"/>`;return r}),792,GY,on(t,F2+.2))+tag('brands need',792,GY-352,on(t,F2+.4),260,46,C.mt,C.pl);
 for(let i=0;i<22;i++){const q=P(t,dl(i),.5);if(q<=0)continue;let x,y,r;if(i<4){x=729+(i%2)*126;y=GY-236+Math.floor(i/2)*140;r=0}else{const j=i-4,R=[[0,5],[5,5],[10,4],[14,3],[17,1]],w=R.filter(v=>v[0]<=j).pop(),n=w[1];x=560+(j-w[0]-(n-1)/2)*62;y=GY-34-R.indexOf(w)*62;r=(rnd(i)-.5)*22}
  b+=G(screen(110),lp(X+80,x,q),lp(GY-60,y,q)-Math.sin(q*Math.PI)*(i<4?320:260),Math.min(1,.3+q*2),lp(-90,r,q))}
 const f1=W('extra',.73),f2=W('extra',.84),l=t>f2+.18?'$':t>f1+.18?'$$':'$$$';
 return b+tag('screens',610,546,on(t,W('extra',.62)),260,56,C.wh,C.pl)+G(tag(l,0,0,1,290,118,C.tm,C.wh),610,672,on(t,W('extra',.62))*flip(t,f1)*flip(t,f2),0,on(t,W('extra',.62)))}
// 4. your shop, and the shop next to it
const BX=i=>540+(i%14-6.5)*52,BY=i=>584+Math.floor(i/14)*56,RT=W('race',.86),Z0=W('zero',.3),Z1=W('zero',.42);
const shopper=(i,t)=>{const a=s('make')+.35+i*.13,x0=[285,350,415,480,545][i],go=[.08,.0,.04,.12,.16][i]+RT,bk=Z0+.3+i*.1,home=i%2==0,dx=238*(1-io(P(t,s('race')-.1,.5))),q=io(P(t,go,.75)),r=home?io(P(t,bk,.7)):0,x=lp(lp(x0,x0+268,q),x0,r)+dx,mv=(t>go&&t<go+.75)||(home&&t>bk&&t<bk+.7);
 return G(person([C.mt,C.gd,C.pl,C.wh,C.b2][i],i,t>go-.15&&t<go?'o':'happy'),x,1312+(i%2)*24-(mv?Math.abs(Math.sin(t*13+i))*16:0),1.02*on(t,a,F4-.35))};
function shops(t){const m=io(P(t,s('race')-.1,.5)),dx=lp(238,0,m),c0=W('make',.36),c1=W('make',.86),p1=W('make',.8);
 let fl='',b=G(M('board',()=>{S(38);return cr(-390,-72,780,144,C.pl,6)+cr(102,-1,214,58,C.mt,3,'')}),540,612,on(t,c0-.25));
 for(let i=0;i<27;i++){const pr=i>22,a=pr?c1+(i-23)*.09:c0+i*.028,k=back(P(t,a,.22));if(k<=0)continue;let y=BY(i),x=BX(i);const q=pr?P(t,Z1+(26-i)*.08,.6):0;if(q>=1)continue;const c=G(coin(i,22),lp(x,540+(i-24)*9,out(q)),y+q*q*640-Math.sin(q*Math.PI)*40,k,q*200);if(q>0)fl+=c;else b+=c}
 const z=W('zero',.66);b+=tag('cost you $230',330,733,on(t,W('make',.44)),330,50,C.pl,C.gd)+G(tag(t>z+.18?'$0':'+$40',0,0,1,170,56,t>z+.18?C.tm:C.mt,t>z+.18?C.wh:C.pl),753,733,on(t,c1+.1)*flip(t,z)*(1+.3*Math.sin(Math.PI*P(t,z+.2,.4))),0,on(t,c1+.1)*(1+.3*Math.sin(Math.PI*P(t,z+.2,.4))));
 const pf=Z0-.05;b+=G(me(t>Z1?'sad':t>RT+.1?'o':t>p1?'happy':'flat',205)+G(bench(0,262,230),400,GY)+G(tv(230,'show'),400,GY-230)+(t<pf+.18?price('$270',400,GY-172,on(t,p1)*flip(t,pf),72):price('$230',400,GY-172,flip(t,pf),72)),dx,0);
 if(t>s('race')-.1){const sc=W('race',.36),dq=P(t,sc,.35);b+=G(G(guy(C.p2,1,t>RT?'happy':'flat'),0,0),885,GY,on(t,s('race')+.2))+tag('other brand',790,GY-436,on(t,s('race')+.3),270,44,C.wh,C.pl)+G(bench(0,262,230),680,GY,on(t,s('race')+.1))+G(tv(230,t>sc+.95?'show':'hole'),680,GY-230,on(t,s('race')+.15))
  +(dq>0&&t<sc+.95?G(screen(242,'price'),680,lp(GY-60,GY-230+mid(230),out(dq)),Math.min(1,dq*5)*(t>sc+.77?flip(t,sc+.77):1),(1-dq)*-20,Math.min(1,dq*5)):'')+price('$230',680,GY-172,on(t,RT-.12),72)}
 return b+fl}
// 5. the TV goes home, and money keeps coming
const house=()=>M('house',()=>{S(70);return cr(-270,-440,540,440,PK,5)+poly([[-320,-420],[0,-640],[320,-420]],C.pl)+cr(-262,-26,524,26,C.b2,3,'')});
const sofa=(c=C.p2)=>M('sofa'+c,()=>{S(71);return cr(-84,-150,168,130,c,6,'s2')+cr(-104,-104,36,94,C.pl,5,'s2')+cr(68,-104,36,94,C.pl,5,'s2')+cr(-72,-70,144,56,'#6d3a8c',4,'')});
function why(t){const a=W('why',.36),q=io(P(t,a,.6)),m=W('why',.66);let b=G(house(),640,GY,.96*on(t,F4+.05));
 b+=G(sofa(),800,GY-26,on(t,F4+.2))+G(person(C.mt,1),800,GY-92,on(t,F4+.25)*1.15);
 b+=me(t>m?'happy':'sad',208)+tag('$0',208,GY-548,on(t,F4+.25,m-.1),160,84,C.tm,C.wh);
 b+=G(tv(290,t>a+.7?'show':'off'),lp(330,545,q),lp(GY-60,GY-26,q)-Math.sin(q*Math.PI)*330,on(t,F4+.15)*lp(.6,1,q),Math.sin(q*Math.PI)*8)+tag('sold',545,GY-270,on(t,a+.6),150,56,C.mt,C.pl);
 return b+fly(t,m,14,.12,.8,[470,1010],[215,1080],210,34)}
// 6. ads, and a list of what you watch
const HY=836,tvUp=(o,w=430)=>tv(w,o,0,0);
const list=()=>M('list',()=>{S(94);return cr(-150,-190,300,380,C.wh,5)+cr(-150,-190,300,92,C.pl,4,'s2')+T(0,-124,58,'watched',C.gd)});
function ads(t){const a=s('ads')+.12,tr=W('ads',.32),py=W('ads',.68),r=['soccer','cooking','news'];
 let b=G(tvUp(t>a?'ad':'show'),395,HY,flip(t,a-.18),0,1)+eye(io(P(t,tr+.1,.25)),395,556,on(t,tr-.1),Math.sin(t*3.2));
 const pu=(c,d)=>1+.1*Math.abs(Math.sin(cl((t-c)/d)*Math.PI*2));
 b+=G(list()+r.map((w,i)=>G(T(-118,0,52,w,C.pl,'start')+`<path d="M86 -14l10 12l20 -26" stroke="${C.tm}" stroke-width="9" fill="none" stroke-linecap="round"/>`,0,-34+i*80,on(t,W('ads',.4)+i*.27),0)).join(''),795,726,on(t,W('ads',.36))*(t>py+.7?pu(py+.7,.7):1),2);
 b+=me(t>py?'happy':'flat',205,.82)+G(office('companies',C.b3,270,170),800,GY,on(t,W('ads',.6)));
 return b+fly(t,py+.15,18,.1,.8,[800,1050],[215,1120],150,32)}
const watchers=(t,a,z,xs,y=1306)=>xs.map((x,i)=>G(person([C.mt,C.gd,C.p2,C.wh,C.b2,C.tm][i%6],i,'happy'),x,y+(i%2)*22-Math.abs(Math.sin(t*2.2+i))*5,1.3*on(t,a+i*.08,z))).join('');
// 7. 100 places for what the TVs cost, 99.2 filled by what buyers paid
const VX=i=>722+(i%10-4.5)*39,VY=i=>772+(Math.floor(i/10)-4.5)*39,speaker=()=>M('spk',()=>{S(75);return cr(-150,-46,220,46,PK,4,'s2')+[0,1,2,3,4,5,6].map(i=>`<circle cx="${-128+i*29}" cy="-23" r="9" fill="${C.pl}"/>`).join('')+cr(84,-116,84,116,PK,4,'s2')+blob(126,-40,26,C.pl,'')+blob(126,-88,14,C.pl,'')});
function vizio(t){const f0=W('vizio',.2),f1=W('vizio',.78),sh=W('vizio',.78),bl=t>sh&&Math.floor((t-sh)*5)%2==0&&t<sh+1.2;
 let b=G(bench(0,360,190),310,GY)+G(tv(290,'vizio'),310,GY-190,on(t,F6+.25))+tag('2023',310,600,on(t,s('vizio')+.1),210,86,C.pl,C.gd)+G(speaker(),310,GY-18,on(t,W('vizio',.5)));
 b+=G(M('vb',()=>{S(76);return cr(-212,-212,424,424,C.pl,6)}),722,772,on(t,F6+.3));let k0=on(t,F6+.35);
 if(k0>.5)for(let i=0;i<100;i++){const k=back(P(t,lp(f0,f1,i/100),.2)),last=i==99;if(k<1||last)b+=`<circle cx="${VX(i)}" cy="${VY(i)}" r="15" fill="${last&&t>sh&&!bl?C.tm:C.p2}"/>`;if(k>0&&!last)b+=G(coin(i,17),VX(i),VY(i),k);
  if(last&&t>sh-.05)b+=`<clipPath id="vz"><rect x="${VX(i)-22}" y="${VY(i)+9}" width="44" height="16"/></clipPath><g clip-path="url(#vz)">${G(coin(i,17),VX(i),VY(i))}</g>`+(on(t,sh)>0?`<circle cx="${VX(i)}" cy="${VY(i)}" r="${32*on(t,sh)}" fill="none" stroke="${C.tm}" stroke-width="9"/>`:'')}
 return b+tag('what they cost',722,524,on(t,F6+.45),340,46,C.wh,C.pl)+fly(t,f0-.3,16,.2,.6,[722,1210],[722,900],0,24)+tag(t>sh+.05?'slightly less':'buyers paid',722,1046,on(t,f0-.1)*flip(t,sh-.13),340,56,t>sh+.05?C.tm:C.mt,t>sh+.05?C.wh:C.pl)}
// 8. two coins a year from each TV, before anyone is paid
function twenty(t){const c0=W('twenty',.4),ad=W('twenty',.64),st=W('twenty',.81);
 let b=G(tvUp(t>ad?'ad':'vizio'),395,HY-26,flip(t,ad-.18),0,1);
 b+=G(M('tw',()=>{S(77);return cr(-150,-76,300,152,C.pl,5)+[-64,64].map(x=>`<circle cx="${x}" cy="0" r="50" fill="${C.p2}"/>`).join('')}),395,950,on(t,F7+.3));
 for(let i=0;i<2;i++){const q=P(t,c0+i*.28,.4);if(q>0)b+=G(coin(i,54),395+(i?64:-64),lp(800,950,q*q),Math.min(1,q*4))}
 b+=price('$20',395,1086,on(t,W('twenty',.47)),100);
 b+=tag('2023',796,668,on(t,F7+.2),230,88,C.pl,C.gd);
 b+=[735,872].map((x,i)=>G(guy([C.p2,C.mt][i],i+1,'flat','',1),x,GY,.92*on(t,st+i*.12))).join('')+tag('staff',804,872,on(t,st+.15),190,56,C.wh,C.pl)+tag('not paid yet',800,794,on(t,st+.4),280,46,C.tm,C.wh);
 return b}
// 9. two years fill the four holes. The third year pays staff
const HX=i=>455+(i-1.5)*108;
function backS(t){const Y=[W('back',.3),W('back',.43),W('back',.74)],yr=t>Y[2]?3:t>Y[1]?2:1,L4=[0,1,2,3].map(i=>Y[i>>1]+(i%2)*.14);
 let b=G(M('b4',()=>{S(78);return cr(-240,-72,480,144,C.pl,6)}),455,586,on(t,F8+.2));for(let i=0;i<4;i++){b+=G(`<circle r="42" fill="${C.p2}" stroke="${C.b3}" stroke-width="4" stroke-dasharray="9 9"/>`+G(coin(i,46),0,0,back(P(t,L4[i]+.6,.2))),HX(i),586,on(t,F8+.25))}
 const dn=W('back',.55);b+=G(tag(t>dn+.18?'covered':'$40 you gave up',0,0,1,t>dn+.18?300:420,54,t>dn+.18?C.mt:C.tm,t>dn+.18?C.pl:C.wh),455,704,on(t,F8+.3)*flip(t,dn),0,on(t,F8+.3));
 b+=me(t>Y[0]?'happy':'flat',205)+G(bench(0,360,170),480,GY)+G(tv(300,'ad'),480,GY-170);
 b+=G(calendar('year',yr),850,622,.56*on(t,s('back')+.1),0,.56*on(t,s('back')+.1)*(1+.12*Math.sin(Math.PI*P(t,Y[yr-1],.35))));
 for(let i=0;i<4;i++)b+=fly(t,L4[i],1,1,.62,[480,900],[HX(i),586],60,46);
 const pd=t>Y[2]+.7;b+=[760,885].map((x,i)=>G(guy([C.p2,C.mt][i],i+1,pd?'happy':'flat','',1),x,GY,.92*on(t,Y[2]-.35+i*.1))).join('')+tag('staff',822,868,on(t,Y[2]-.2),190,58,C.wh,C.pl)+fly(t,Y[2]+.05,1,1,.62,[560,1020],[760,1165],40,40)+fly(t,Y[2]+.2,1,1,.64,[560,1020],[885,1165],40,40);
 if(pd)b+=G(coin(0,40),760,1165,back(P(t,Y[2]+.7,.2)))+G(coin(1,40),885,1165,back(P(t,Y[2]+.86,.2)));
 return b}
// 10. the switch, the eight TVs, and one that kept sending
const OA=W('off',.19),OB=W('off',.57),slip=()=>M('slip',()=>{S(80);return cr(-46,-17,92,34,PK,2,'s2')+cr(-46,-17,30,34,C.tm,2,'')+T(-31,11,28,'?',C.wh)+cr(-8,-9,44,6,C.b3,.6,'')+cr(-8,4,32,6,C.b3,.6,'')});
function offA(t){const q=io(P(t,W('off',.1),.3));return G(bench(0,760,150),540,GY)+G(tv(620,'off'),540,GY-150)+G(M('mn',()=>{S(81);return cr(-240,-130,480,260,C.wh,4,'s2')+T(0,-46,76,'tracking',C.pl)}),540,GY-150+mid(620),on(t,F9+.3))+G(toggle(q),470,GY-150+mid(620)+52,1.25*on(t,F9+.35))+G(T(0,0,76,q>.5?'off':'on',q>.5?C.b3:C.tm),660,GY-150+mid(620)+78,on(t,F9+.35))+eye(1-io(P(t,W('off',.12),.3)),540,GY-150-46-393-40,on(t,F9+.3)*1.15,Math.sin(t*3))}
function offB(t){const sw=W('off',.33),ck=W('off',.45);let b='';
 for(let i=0;i<8;i++){const r=i>>2,c=i%4,x=540+(c-1.5)*200,y=790+r*272,k=on(t,OA+.1+i*.05),a=ck+c*.12,ok=r==0,q=io(P(t,sw+i*.03,.2));
  b+=G(G(tv(166,'show'),0,0)+G(toggle(q),0,58,.62)+eye(ok?1-io(P(t,a,.2)):1,0,-145,.8,Math.sin(t*3+i)),x,y,k)+(ok?tick(on(t,a+.1),x+74,y-108):'')}
 return b+tag('fully worked',540,560,on(t,ck),380,62,C.mt,C.pl)+tag('didn’t fully work',540,1204,on(t,ck+.6),420,52,C.tm,C.wh)}
const ST=8;
function offC(t){const f0=W('off',.72),f1=W('off',.94),z=s('says')-.2,k=1-io(P(t,z,.3)),q=io(P(t,W('off',.66),.25)),kn=on(t,OB+.3);let b='';
 if(k>.01)b+=G(G(tv(400,'vizio',0,0),0,0)+eye(1,0,-292,1,.8),345,860,k)+G(M('tr1',()=>{S(82);return cr(-200,-66,400,132,C.wh,4,'s2')}),345,975,k*on(t,OB+.25))+G(T(-170,20,52,'tracking',C.pl,'start'),345,975,k*on(t,OB+.25))+G(toggle(q),465,975,.8*k*on(t,OB+.25));
 const col=(x,n,l)=>{let c='';for(let i=0;i<n;i++)c+=G(slip(),x+(rnd(i+x)-.5)*10,GY-96-i*44,1.25);return c+tag(l,x,GY-34,kn,150,46,C.pl,C.wh)};
 b+=col(690,Math.round(ST*Math.min(1,P(t,OB+.3,.4))),'on');const n=[...Array(ST)].filter((_,i)=>t>lp(f0,f1,i/ST)+.5).length;b+=col(860,n,'off');
 const top=GY-96-ST*44+18,dq=P(t,W('off',.94),.35);if(dq>0)b+=`<path d="M606 ${top}H${lp(606,944,dq)}" stroke="${C.tm}" stroke-width="8" stroke-dasharray="22 14"/>`;
 b+=tag('data sent',775,top-62,kn,270,56,C.wh,C.pl);
 for(let i=0;i<ST;i++){const q=P(t,lp(f0,f1,i/ST),.5);if(q>0&&q<1)b+=G(slip(),lp(540,860,q),lp(740,GY-96-i*44,q)-Math.sin(q*Math.PI)*lp(70,140,i/ST),1.25,Math.sin(q*Math.PI)*14)}
 if(t>z)b+=G(office('Vizio',C.p2,290,280),320,GY,on(t,z+.15))+G(M('bub',()=>{S(83);return cr(-190,-100,380,176,C.tm,6)+poly([[-30,68],[34,68],[-8,136]],C.tm,'')+T(0,-14,72,'not',C.wh)+T(0,54,72,'tracking',C.wh)}),335,770,on(t,W('says',.3)));
 return b}
// 11. 26 slabs a year before, 27 now
const slab=i=>M('sl'+i%6,()=>{S(190+i%6);return cr(-130+jt(6),-14,260,15,i%2?C.gd:C.g2,1.5,'')}),slabs=n=>`<g filter="url(#s2)">${[...Array(n)].map((_,i)=>G(slab(i),0,-14*i)).join('')}</g>`;
function now(t){const d=W('now',.55),q=P(t,d,.35),yy=GY-26*14,sq=io(P(t,F10+.35,.7)),n=Math.round(26*sq),y=GY-n*14;let b=G(slabs(n),312,GY)+G(slabs(n),768,GY);
 const up=t>d+.35?14:0,lift=Math.sin(Math.PI*P(t,d-.25,.65))*90;
 b+=G(tv(300,'show'),312,y)+(q>0?G(slab(1),lp(905,768,q),y-lp(50,0,q),Math.min(1,.2+q*3),(1-q)*16):'')+G(tv(300,'show'),768,y-up-lift);
 if(q>=1)b+=G(slab(1),768,y);
 const dl=on(t,W('now',.66));if(dl>0)b+=`<path d="M170 ${yy}H${lp(170,945,cl(dl))}" stroke="${C.tm}" stroke-width="6" stroke-dasharray="20 12"/>`;
 return b+tag('a year before',312,600,on(t,W('now',.76)),330,48,C.wh,C.pl)+tag('late 2026',768,588,on(t,s('now')+.1),320,64,C.pl,C.gd)+tag('slightly more',768,GY-150,on(t,W('now',.58)),310,48,C.tm,C.wh)}
// 12. the opening again, and the screen is why
function so(t){const m=W('so',.55),q=io(P(t,m,.45)),y=GY-44+mid(330);
 return G(oldSet(t,20,1,1),312,GY)+G(newSet(t,1,2,1-io(P(t,m-.1,.25)),1-io(P(t,m-.1,.25)),t>m?'hole':'show'),745,GY)+(t>m?G(screen(338,'price'),745,lp(y,790,q),1+.08*q,-4*q)+tag('cheap screen',745,600,on(t,m+.25),330,56,C.mt,C.pl):'')}
// 13. coins come out while people watch
function later(t){const a=W('later',.12);return G(bench(0,480,250),400,GY)+G(tv(440,t>a+.1?'ad':'show'),400,GY-250)+G(office('brand',C.p2,250,400),805,GY,on(t,F12+.1))+fly(t,W('later',.22),30,.15,.9,[420,740],[805,850],170,38)}
const front=d=>{S(40);let b=poly(flat(d,zig()),C.td);S(41);
 b+=d<0?cr(88,520,344,330,C.pl,5)+cr(106,538,308,294,C.b2,4,''):cr(648,520,344,330,C.pl,5)+cr(666,538,308,294,C.b2,4,'');
 b+=G(tv(250,d<0?'show':'ad'),d<0?260:820,800);
 b+=[0,1,2,3].map(i=>{S(43+i);return cr((d<0?88:640)+i*88,500,88,66,i%2?C.wh:C.tm,3,'s2')}).join('');
 return b+(d<0?cr(392,960,142,300,C.pl,4,'s2')+cr(500,1090,14,66,C.gd,2,''):cr(547,960,142,300,C.pl,4,'s2')+cr(566,1090,14,66,C.gd,2,''))};
film({sign:'TV',signW:340,cut:[C.wh,C.gd,C.pl],front,room:()=>roomBox(C.pl,C.td),hookY:1252,
 hook:t=>{const a=.62,l=t>a+.18;return G(tv(860,'show'),0,0)+G(tag(l?'$230':'$$$$',0,0,1,l?470:520,l?200:180,l?C.gd:C.wh,l?C.pl:C.tm),150,-330,flip(t,a),0,1)},
 cam:[[0,540,GY,1],[99,540,GY,1]],
 body:t=>near(t,s('cut')+1,F1,()=>then(t))+near(t,F1,F2,()=>glass(t))+near(t,F2,F3,()=>extra(t))+near(t,F3,F4,()=>shops(t))+near(t,F4,F5,()=>why(t))+near(t,F5,F6,()=>ads(t))+near(t,F6,F7,()=>vizio(t))+near(t,F7,F8,()=>twenty(t))+near(t,F8,F9,()=>backS(t))+near(t,F9,OA,()=>offA(t))+near(t,OA,OB,()=>offB(t))+near(t,OB,F10,()=>offC(t))+near(t,F10,F11,()=>now(t))+near(t,F11,F12,()=>so(t))+near(t,F12,1e4,()=>later(t)),
 over:t=>(t>F3&&t<F4?[0,1,2,3,4].map(i=>shopper(i,t)).join(''):'')+(t>F5&&t<F6?watchers(t,s('ads')+.05,F6-.45,[395,490,585]):'')+(t>F7&&t<F8?watchers(t,W('twenty',.14),F8-.5,[205,300,490,585]):'')+(t>F12?watchers(t,W('later',.62),s('close')-.15,[230,320,410,500,590]):''),
 foot:[[0],[s('then')-.1,'Average price of a 50-inch plasma TV, February 2007.','Not adjusted for inflation.'],[s('today')-.1,'Average price of a 55-inch LCD TV in 2026, published in April.'],[s('glass')-.1],[s('three')-.1,'52-inch screens, cut on their own.','About 46% of the glass was left over. Our math.'],[s('six')-.1,'From around 2007. About 19% was left over. Our math.'],[s('extra')-.1,'Such as in 2008, 2011, 2019 and 2022.','By 2022, China shipped about 66% of TV screens.'],[s('make')-.1,'Made-up prices.'],[s('why')-.1],[s('vizio')-.1,'Vizio, 2023: $1.08 billion in sales, $8.6 million short,','before costs like staff and design.'],[s('twenty')-.1,'Our math: $364.9 million left from ads, data and streaming deals,','divided by about 18 million TVs. Before staff and design.'],[s('back')-.1,'The $40 is made up. The $20 is Vizio’s 2023 average.','After all its costs, Vizio kept about $1.60 for each TV in use.'],[s('off')-.1,'Northeastern University, 2026: 12 TVs tested, 8 with tracking.','The suspected data was scrambled. Samsung, Roku and TCL sent some too.'],[s('says')-.1,'Vizio says it was routine data,','like how well the TV is working.'],[s('now')-.1,'US TV prices: up 3.8% from November 2025 to November 2026.'],[s('so')-.1]]});

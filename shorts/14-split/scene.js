// One share is one piece of paper. Walmart's is mint and gets cut into three. Berkshire's original is purple and never does.
const front=d=>{S(40);let b=poly(flat(d,zig()),C.p2);S(41);b+=d<0?cr(74,500,452,54,C.wh,4,'s2'):cr(554,500,452,54,C.wh,4,'s2');
 (d<0?[128,258,388]:[620,750,880]).forEach(X=>b+=cr(X-10,560,92,40,C.wh,3,'s2')+cr(X,596,72,600,C.wh,4,'s2')+cr(X-10,1190,92,44,C.wh,3,'s2'));
 return b+(d<0?cr(470,960,63,300,C.tm,4,'s2')+cr(512,1090,12,70,C.gd,2,''):cr(548,960,63,300,C.tm,4,'s2')+cr(558,1090,12,70,C.gd,2,''))};
// a share, centred on 0,0. lines: [[text,size],...]
const cert=(w,h,c,ink,name,lines,hc=C.pl,hi=C.wh)=>M('cert'+[w,h,c,name,lines],()=>{S(100+w%17+name.length);const H=h*.23,tot=lines.reduce((a,l)=>a+l[1]*.98,0);let y=-h/2+H+12+(h-H-12-tot)/2,b=cr(-w/2,-h/2,w,h,c,4)+cr(-w/2+11,-h/2+11,w-22,H,hc,3,'');
 if(name){const z=Math.min(H*.74,(w-34)/(name.length*.56));b+=T(0,-h/2+11+H/2+z*.35,z,name,hi)}
 lines.forEach(([l,z])=>{y+=z*.98;b+=T(0,y-z*.17,z,l,ink)});return b});
const BIG=n=>cert(450,290,C.mt,C.pl,n,[['1 share',108]]),ONE=(l='1',n='Walmart')=>cert(150,290,C.mt,C.pl,n,[[l,l=='1'?124:84],['share',48]]);
const ORIG=cert(450,290,C.p2,C.gd,'Berkshire Hathaway',[['1 original',78],['share',78]]),SMALL=cert(320,230,C.b2,C.pl,'Berkshire',[['smaller',66],['share',66]]);
const mini=(c,h=C.pl)=>M('mini'+c,()=>{S(120);return cr(-29,-50,58,100,c,3,'s2')+cr(-23,-44,46,24,h,2,'')});
// the i-th of three pieces of a drawing, cut along torn-looking edges
const third=(key,art,w,h,i)=>M('3rd'+key+i,()=>{const ed=j=>{if(j==0||j==3)return[[j?w:-w,-h],[j?w:-w,h]];S(130+j);const z=[];for(let n=0;n<=8;n++)z.push([-w/2+j*w/3+(n%2?5:-5)+jt(2),-h/2-12+n*(h+24)/8]);return z};
 return `<clipPath id="th${key}${i}"><path d="M${[...ed(i),...ed(i+1).reverse()].map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}Z"/></clipPath><g filter="url(#s2)"><g clip-path="url(#th${key}${i})">${art}</g></g>`});
const snips=(t,x,y,k,r)=>G(scis(9+13*Math.abs(Math.sin(t*13)),'#cdbfd6',C.tm,C.pl),x,y,k,r);
const turn=(t,a,f0,f1)=>G(t<a+.18?f0:f1,0,0,flip(t,a),0,1); // flips one drawing over into another
const dash=(w,h)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="none" stroke="${C.b2}" stroke-width="7" stroke-dasharray="20 15"/>`;
// a company as a building made of its shares. sub: how many pieces each share is cut into. gap: 0 solid, 1 cut apart. hole: a piece that is out
const tiles=(w,cols,rows,sub,gap,hole=-1)=>{const tw=w/cols,th=tw/1.55,h=rows*th;let b=M('tb'+w+cols,()=>{S(140);return cr(-w/2,-h,w,h,C.pl,4)});
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){if(r*cols+c==hole)continue;for(let u=0;u<sub;u++)b+=G(M('tl'+w+cols+sub+(r+c)%3,()=>{S(142+(r+c)%3);const W1=tw/sub;return cr(-W1/2,-th/2,W1,th,C.mt,1.5,'')+(sub>1?cr(-W1*.24,-th*.26,W1*.48,th*.5,C.wh,1,''):cr(-tw*.33,-th*.26,tw*.24,th*.5,C.wh,2,'')+cr(tw*.09,-th*.26,tw*.24,th*.5,C.wh,2,''))}),-w/2+(c+(u+.5)/sub)*tw,-h+(r+.5)*th,lp(1.03,sub>1?.86:.92,gap),0,lp(1.03,.92,gap))}return b};
const board=(l,w,h)=>M('bd'+l+w,()=>{S(147);return cr(-w/2,-h-52,w,92,C.wh,4,'s2')+T(0,-h+17,62,l,C.pl)});
// each scene folds just after its last word (F-.2) and the next one starts at F
const sce=(t,a,b,f)=>t>a-.05&&t<b+.12?set(t,a,b-.2,f):'',lv=(t,F)=>1-io(P(t,F-.2,.25));
const FS=W('same',.585)+.14,F1=e('same')+.26,F2=e('workers')+.23,F3=W('feel',.355)+.2,F4=e('feel')+.28,F5=e('buffett')+.23,F6=e('worry')+.24,F7=e('fees')+.24,F8=e('later')+.23,F9=e('still')+.28;

const N1=W('one',.4),CU=W('three',.13),SP=W('three',.385);
function first(t){// a piece comes out of the company, becomes one share, and is cut into three
 let b='';const p=W('share',.42),gone=io(P(t,s('three')-.3,.4)),q=io(P(t,p,.75)),z=.92;
 if(gone<1)b+=G(tiles(650,5,5,1,io(P(t,W('share',.2),.3)),t>p?7:-1)+turn(t,N1,board('a company',420,419),board('Walmart',420,419)),540,GY,z,0,z*(1-gone));
 const mv=io(P(t,s('three')-.3,.5)),k0=lp(.29*z,1,q),X=540,Y=lp(lp(1010,650,q),795,mv),k=k0*lp(1,1.6,mv);
 const cut=t>CU+.72,together=io(P(t,s('same')-.05,.6)),ap=(cut?6:0)+34*io(P(t,SP,.4))-40*together;
 if(t>p&&!cut)b+=G(turn(t,N1,BIG(''),BIG('Walmart')),X,Y,k,q<1?Math.sin(q*Math.PI)*-8:0);
 if(cut)[0,1,2].forEach(i=>b+=G(turn(t,W('three',.46)+i*.12,G(third('w',BIG('Walmart'),450,290,i),150*(1-i),0),ONE()),X+(i-1)*(240+ap),Y,1.6));
 b+=tag('$175',lp(800,540,mv),lp(815,1130,mv),on(t,W('one',.76),SP-.1),250,100,C.pl,C.gd);
 [0,1,2].forEach(i=>b+=tag('$58',540+(i-1)*lp(274,150,together),1130,on(t,W('three',.73)+i*.13,W('same',.2)),190,84,C.pl,C.gd));
 b+=tag('$175',540,1130,on(t,W('same',.24)),250,100,C.pl,C.gd);
 const c=P(t,CU,.72);if(c>0&&c<1)[-1,1].forEach(d=>{const y=lp(1130,560,c);b+=`<path d="M${540+d*120} ${y-90}V1030" stroke="${C.wh}" stroke-width="8"/>`+snips(t+d,540+d*120,y,.85,0)});
 return b}
function level(t){// before and after weigh the same, and the owner is no richer
 const a=12*Math.exp(-3*Math.max(0,t-FS-.35))*Math.cos((t-FS)*7),L=G(BIG('Walmart'),0,-81,.56),R=[0,1,2].map(i=>G(ONE('1',''),(i-1)*88,-81,.56)).join('');
 return G(scales(a,L,R),540,GY)+tag('before',290,570,on(t,FS+.3),220,62,C.wh,C.pl)+tag('after',790,570,on(t,FS+.45),220,62,C.wh,C.pl)+tag('$175',290,985,on(t,W('same',.72)),190,72)+tag('$175',790,985,on(t,W('same',.75)),190,72)
 +G(guy(C.tm,0,t>W('same',.84)?'flat':'happy')+tag('owner',0,-150,1,0,46,C.wh,C.pl),540,GY+14,.98,Math.sin(t*3)*1.2)}
const WK=i=>[178+i*163,1296],WA=i=>W('workers',.24)+i*.12,PC=W('workers',.68);
const store=t=>G(office('Walmart',C.mt,600,610),540,GY)+tag('why?',540,790,on(t,s('workers')+.1,W('workers',.17)),260,110,C.tm,C.wh);
const pay=()=>M('pay',()=>{S(155);return cr(-58,-40,116,80,C.b2,3,'s2')+T(0,14,44,'pay',C.pl)});
function staff(t){// workers' pay turns into shares
 let b='';for(let i=0;i<5;i++){const a=P(t,WA(i),.5),[X,Y]=WK(i);if(a<=0)continue;const o=1-lv(t,F2);b+=G(guy(C.p2,i,'happy','',1),lp(540,X,out(a)),lp(GY,Y,a)-Math.abs(Math.sin(a*9))*14,(1-o)*.86,Math.sin(t*3+i)*1.4)+G(pay(),X,Y-128,on(t,WA(i)+.5,F2-.2),-5+i*3)}
 for(let i=0;i<5;i++){const[X,Y]=WK(i),q=io(P(t,PC+.55+i*.14,.6));b+=fly(t,PC+i*.14,5,.13,.6,[X+81,Y-110],[lp(X+81,540,.12),860],20,28);if(q>0)b+=G(mini(C.mt),X+81,lp(860,Y-225,q),on(t,PC+.55+i*.14,F2-.2)*1.05,lp(-60,8,q))}
 return b+tag('400,000+ workers',540,800,on(t,W('workers',.45),F2-.2),600,78,C.pl,C.gd)}
function sixty(t){// $60 buys a third of the big share, or one whole small one: the same piece of paper
 const b0=W('save',.38),buy=W('save',.56),a0=W('save',.8),same=io(P(t,s('feel')-.05,.7)),off=1-same,wx=540;let b='';
 const kb=on(t,b0,s('feel')-.1),ka=on(t,a0,s('feel')-.1);
 b+=tag('before',lp(330,330,same),548,kb,220,58,C.wh,C.pl)+tag('after',800,548,ka,200,58,C.wh,C.pl);
 if(kb>0)b+=G(dash(450,290),350,745,kb);if(ka>0)b+=G(dash(150,290),800,745,ka);
 b+=tag('$175 each',335,945,kb,230,52)+tag('$58 each',800,945,ka,220,52);
 const m1=back(P(t,buy+.55,.35)),m2=back(P(t,a0+.75,.35));
 b+=G(ONE('1/3'),lp(200,385,same),lp(745,755,same),m1*lp(1,1.24,same))+G(ONE(),lp(800,695,same),lp(745,755,same),m2*lp(1,1.24,same));
 b+=G(M('eq',()=>{S(158);return cr(-34,-26,68,18,C.tm,2,'s2')+cr(-34,10,68,18,C.tm,2,'s2')}),540,755,on(t,s('feel')+.5)*1.35);
 const happy=t>a0+.8,near=io(P(t,b0-.35,.45)),zz=lp(1.5,1,near);b+=G(guy(C.p2,1,happy?'happy':t>buy+.5?'flat':'happy','',1),lp(400,540,near),GY,lp(1.45,.84,near),Math.sin(t*3)*1.4);
 const pil=(t<buy+.05||t>a0-.05&&t<a0+.35)?1:0,pk=t<buy+.1?on(t,W('save',.18),buy-.05):on(t,a0-.3,a0+.35);
 b+=G(tag('$60',0,-168,on(t,W('save',.18),s('feel')-.1),180,82)+[...Array(6)].map((_,i)=>G(coin(i,32),-68+(i%3)*68,-98+Math.floor(i/3)*62,pk)).join(''),lp(760,740,near),GY,zz);
 b+=fly(t,buy,6,.07,.5,[740,1180],[200,760],230,32)+fly(t,a0+.3,6,.05,.42,[740,1180],[800,760],40,32);return b}
// a worker reaching up. up: 0 arms down, 1 up
const reach=(m,up)=>{const arm=d=>G(M('arm'+d,()=>{S(161);return cr(-17,-128,34,132,C.p2,3,'s2')+blob(0,-140,23,SK[1])}),d*58,-238,1,lp(168*d,14*d,up));return arm(-1)+arm(1)+guy(C.p2,1,m,'',1)};
function within(t){// the big share hangs too high. Cut into three, one comes down into reach
 const c=W('feel',.66),d=W('feel',.8),dq=out(P(t,d,.45)),j=t<c?Math.abs(Math.sin((t-F3)*7))*58*P(t,F3+.35,.2):0,got=t>d+.35,cut=t>c;let b='';
 const sw=Math.sin(t*3)*1.2;
 if(!cut)b+=`<path d="M430 470V560M650 470V560" stroke="${C.p2}" stroke-width="7"/>`+G(BIG('Walmart'),540,690,1,sw)+tag('$175',770,835,on(t,F3+.2),190,72);
 else[0,1,2].forEach(i=>{const X=540+(i-1)*(150+70*io(P(t,c,.25))),Y=690+(i==1?dq*95:0);b+=`<path d="M${X} 470V${Y-140}" stroke="${C.p2}" stroke-width="7"/>`+G(ONE(),X,Y,1,sw*(i-1))+(i==1&&got?'':'');b+=tag('$58',X+(i==1?0:(i-1)*0),Y+(i==1?-178:178),on(t,c+.15+i*.08),150,60)});
 return G(reach(got?'happy':t<c?'sad':'o',1),540,GY-j*(1),.86)+b}
// Buffett's hand holds the original share and keeps it away from the scissors
const SL='#f0c39a',holdB=()=>M('hb',()=>{S(165);return cr(-620,-62,470,124,C.tm,5)+cr(-165,-72,50,144,C.wh,4,'s2')+poly([[-120,-52],[-30,-62],[40,-50],[46,54],[-30,60],[-120,48]],SL,'s2')}),holdF=()=>M('hf',()=>{S(166);return poly([[-92,-34],[-20,-46],[56,-30],[64,-4],[50,14],[-16,6],[-88,26]],SL,'s2')});
function keep(t){
 const a=W('buffett',.27),g=out(P(t,F4+.2,.5)),c=[a+.35,a+1.05],dg=c.reduce((v,u)=>v+Math.sin(P(t,u-.1,.62)*Math.PI),0),sx=lp(1300,865,io(P(t,a-.25,.5)))+c.reduce((v,u)=>v-Math.sin(P(t,u-.12,.45)*Math.PI)*45,0)+io(P(t,W('buffett',.58),.6))*620;
 const X=lp(600,560,Math.min(1,dg))-(1-g)*0,Y=700-dg*62,r=-dg*9;
 let b=G(office('Berkshire Hathaway',C.p2,640,230),540,GY);
 b+=G(G(holdB(),-228+(1-g)*-500,20)+G(ORIG,0,0,1.12)+G(holdF(),-228+(1-g)*-500,20),X-dg*25,Y,1,r)+(g>.9?tag('Buffett',X-dg*25-355,Y+20+dg*50,on(t,F4+.55),0,54,C.wh,C.pl):'');
 if(sx<1250&&t>a-.25)b+=snips(t*1.2,sx+170,Y+dg*40,.95,-90);return b}
// what he worried about
const BR=[0,.45,.2,.75,.5,.95,.35,.6,.1,.5,.25,.85,.6,1,.55,.8,.3,.5],WB=W('worry',.52),WS=W('worry',.16);
const prc=t=>{const u=Math.max(0,(t-WB)*4.6),i=Math.min(BR.length-2,Math.floor(u));return[u,lp(BR[i],BR[i+1],cl(u-i)),BR[i+1]>=BR[i]]};
function worry(t){const k=on(t,WB-.2),cut=t>WS;let b=G(office('Berkshire',C.p2,360,330),318,GY);
 if(!cut)b+=G(ORIG,318,700,.72);else[0,1,2].forEach(i=>{const a=io(P(t,WS,.25));b+=G(third('b',ORIG,450,290,i),318+(i-1)*24*a,700+Math.abs(i-1)*8*a,.72,(i-1)*5*a)});
 const c=P(t,WS-.45,.45);if(c>0&&c<1)b+=snips(t,378,lp(960,640,c),.7,0)+snips(t+1,258,lp(960,640,c),.7,0);
 if(k>0){const[u,v]=prc(t);let d='M'+[...Array(Math.min(BR.length,Math.floor(u)+1))].map((_,i)=>[-170+i*21,95-BR[i]*170].join(' ')).join('L');const X=-170+Math.min(u,BR.length-1)*21,Y=95-v*170;d+=`L${X} ${Y}`;
  b+=G(M('pbd',()=>{S(171);return cr(-18,100,36,360,C.pl,3,'s2')+cr(-205,-180,410,330,C.pl,6)+cr(-110,-226,220,84,C.wh,4,'s2')+T(0,-164,62,'price',C.tm)})+`<path d="${d}" fill="none" stroke="${C.gd}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>`+blob(X,Y,19,C.tm,''),738,800,k)}
 return b}
const worriers=t=>[...Array(10).keys()].sort((a,c)=>a%2-c%2).map(i=>{const a=W('worry',.27)+rnd(i)*.45,q=out(P(t,a,.7)),r=io(P(t,WB+.05+rnd(i+20)*.35,.7)),off=1-lv(t,F6),x0=i%2?-120:1200,x1=170+(i%5)*76+(i>4?30:0),x2=560+(i%5)*80+(i>4?34:0);if(q<=0)return'';const mv=(q>0&&q<.97)||(r>0&&r<1),up=prc(t)[2];
 return G(person([C.tm,C.mt,C.gd,C.b2,C.wh][i%5],i,t<WB+.6?'happy':up?'happy':'o'),lp(lp(x0,x1,q),x2,r),1312+(i%2)*46-(mv?Math.abs(Math.sin(t*15+i))*20:t>WB+.6?(up?14:0):0),(1-off)*1.3,mv?Math.sin(t*15+i)*8:0)}).join('');
// 1996: outsiders slice one original share and sell the slices, until Berkshire sells its own smaller one
const ST=W('slices',.62),SC=W('slices',.8),FM=s('fees')-.32,FB=W('fees',.275),GO=W('fees',.82);
const stall=()=>M('stall',()=>{S(180);let b=cr(-228,-420,22,420,C.pl,2,'s2')+cr(206,-420,22,420,C.pl,2,'s2');return b}),awn=()=>M('awn',()=>{S(181);let b='';for(let i=0;i<6;i++)b+=cr(-252+i*84,-482,85,80,i%2?C.wh:C.tm,3,'s2');return b+cr(-190,-566,380,88,C.pl,4,'s2')+T(0,-501,66,'outsiders',C.gd)}),bar=()=>M('bar',()=>{S(182);return cr(-240,-150,480,152,C.tm,5)+cr(-254,-166,508,36,C.td,4,'s2')});
function market(t){let b='';const k1=on(t,F6+.1,ST-.25),dn=io(P(t,ST+.15,.5)),mv=io(P(t,FM,.6)),X=lp(540,375,mv),Z=lp(1.28,.95,mv),sk=on(t,ST,1e9,.45),sad=t>GO+.4,cut=t>SC+.5;
 b+=tag('1996',540,556,on(t,F6+.25,ST-.1),240,84,C.wh,C.pl);
 let st='';if(sk>0){st=stall()+G(guy(C.mt,0,sad?'sad':'happy',C.pl),-105,-20,.88,Math.sin(t*3)*1.5)+G(guy(C.b2,1,sad?'sad':'happy',C.pl),105,-20,.88,Math.sin(t*3+2)*1.5)+awn()+bar();
  if(cut)for(let i=0;i<6;i++){const a=back(P(t,SC+.5+i*.05,.3));st+=G(M('slc'+i,()=>{S(190+i);return cr(-15,-57,30,114,C.p2,1.5,'s2')+cr(-11,-53,22,26,C.pl,1.5,'')}),(i-2.5)*lp(29.5,74,a),-207,1,(i%2?3:-3)*a);
   st+=tag('small slices',0,-100,on(t,SC+.7,s('fees')-.1),300,60,C.wh,C.p2);
   for(let j=0;j<4;j++)st+=tag('fee',(j-1.5)*116,-168+(j%2)*26,on(t,W('fees',.12)+j*.13),104,56,C.gd,C.td)}
  }
 b+=G(st,X,GY,Z*sk);
 if(!cut){const sx=540,sy=lp(810,GY-265,dn);b+=G(ORIG,sx,sy,lp(1.35,.5,dn)*on(t,F6+.1),dn>0&&dn<1?Math.sin(dn*Math.PI)*6:0)+tag('$30,000+',650,1050,on(t,W('slices',.24),ST-.05),400,98);
  const c=P(t,SC-.1,.6);if(c>0&&c<1)b+=snips(t,lp(330,760,c),GY-265,.62,90)}
 // Buffett points at the fees
 const hq=io(P(t,s('fees')-.05,.4))*(1-io(P(t,W('fees',.245),.35)));if(hq>0){const hx=lp(1500,745,hq)+Math.sin(t*9)*8;b+=G(M('pt',()=>{S(201);return cr(120,-62,460,124,C.tm,5)+cr(88,-72,50,144,C.wh,4,'s2')+poly([[-10,-56],[96,-52],[98,52],[-6,60],[-26,20]],SL,'s2')+poly([[-130,-50],[10,-56],[12,-14],[-128,-16]],SL,'s2')+cr(-22,-8,60,22,SK[0],2,'')+cr(-18,22,56,22,SK[0],2,'')}),hx,900,1,-4)+tag('Buffett',hx+205,884,hq>.6?1:0,0,56,C.wh,C.pl)+tag('high fees!',782,726,on(t,W('fees',.13),W('fees',.245)),300,64,C.pl,C.gd)}
 if(t>FB)b+=G(office('Berkshire',C.p2,300,270),790,GY,on(t,FB))+G(SMALL,790,690,on(t,W('fees',.42))*lp(.4,1,io(P(t,W('fees',.42),.5))),Math.sin(t*2.5)*1.5)+tag('$1,100',790,868,on(t,W('fees',.7)),290,82);
 return b}
const shoppers=t=>[...Array(8).keys()].sort((a,c)=>a%2-c%2).map(i=>{const q=out(P(t,ST+.5+rnd(i)*.4,.7)),m=io(P(t,FM,.6)),g=io(P(t,GO+rnd(i+8)*.4,.7)),off=1-lv(t,F7);if(q<=0)return'';const x1=190+i*100,x2=lp(170,540,i/7),x3=lp(610,945,i/7),X=lp(lp(lp(i%2?-150:1230,x1,q),x2,m),x3,g),mv=(q<.97)||(m>0&&m<1)||(g>0&&g<1),Y=1318+(i%2)*46-(mv?Math.abs(Math.sin(t*15+i))*20:0);
 return G(person([C.mt,C.gd,C.wh,C.p2,C.tm][i%5],i,t>W('fees',.17)&&t<GO+.2?'sad':'happy'),X,Y,(1-off)*1.3,mv?Math.sin(t*15+i)*8:0)+(i%2==0?G(mini(C.b2),X+8,Y-205,on(t,GO+.55+i*.07,F7-.2)*.95,6):'')}).join('');
// 50 for 1: ten across and five down. The bottom row goes to ten small investors
const LC=W('later',.2),LG=W('later',.68);
const px=i=>540+(i%10-4.5)*lp(62,80,1);
function fifty(t){let b=tag('2010',540,540,on(t,F7+.3),200,64,C.wh,C.pl);const cut=t>LC+.75,a=io(P(t,LC+.75,.4));
 if(!cut)b+=G(cert(620,400,C.b2,C.pl,'Berkshire',[['1 smaller',116],['share',116]]),540,835,back(P(t,F7+.15,.4)));
 else for(let i=0;i<50;i++){const c=i%10,r=Math.floor(i/10);if(r==4&&t>LG+c*.05)continue;b+=G(M('t50',()=>{S(210);return cr(-31,-40,62,80,C.b2,1.5,'s2')+cr(-26,-35,52,19,C.pl,1.5,'')+T(0,31,46,'1',C.pl)}),540+(c-4.5)*lp(62,80,a),lp(835,835,a)+(r-2)*lp(80,94,a),1,(rnd(i)-.5)*7*a)}
 const c=P(t,LC,.75);if(c>0&&c<1)b+=[.1,.37,.63,.9].map((f,i)=>snips(t+i,230+f*620,lp(1080,600,c),.7,0)).join('');
 return b}
const owners=t=>{let b='';for(let i=0;i<10;i++){const a=W('later',.6)+i*.03,off=lv(t,F8),k=on(t,a),X=px(i),g=LG+i*.05,q=io(P(t,g,.5));if(k<=0)continue;const Y=1330;b+=G(person([C.mt,C.gd,C.tm,C.p2,C.wh][i%5],i,q>.8?'happy':'flat'),X,Y-(q>=1?Math.abs(Math.sin(t*7+i))*14:0),k*off*1.2);if(t>g)b+=G(M('t50',()=>''),X,lp(835+188,Y-186,q)-(q>=1?Math.abs(Math.sin(t*7+i))*14:0),off,(1-q)*8)}return b};
const TD=W('still',.44),TV=W('still',.62);
function whole(t){// the original stays whole, and its price goes from 3 coins to 80, at $10,000 a coin
 const c=W('still',.12),dg=[c+.35,c+.85].reduce((v,u)=>v+Math.sin(P(t,u-.1,.45)*Math.PI),0),sx=lp(1300,800,io(P(t,c-.2,.4)))+io(P(t,W('still',.34),.5))*600;let b='';
 b+=G(ORIG,540-dg*50,675-dg*12,1.1*back(P(t,F8+.1,.4)),-dg*7);if(t>c-.2&&sx<1300)b+=snips(t*1.2,sx+165,690,.9,-90);
 const now=t>TD+.18;b+=G(tag(now?'today':'1996',0,0,1,190,62,C.wh,C.pl),225,893,on(t,F8+.35)*1,0,on(t,F8+.35)*1);
 for(let i=0;i<80;i++){const a=i<3?F8+.5+i*.08:TD+.3+i*.02,q=P(t,a,.3);if(q>0)b+=G(coin(i,19),540+(i%16-7.5)*49,990+Math.floor(i/16)*45-(1-q)*(1-q)*260,Math.min(1,q*4))}
 b+=tag('$30,000+',635,893,on(t,F8+.45,TD),400,92)+tag('$800,000+',635,893,on(t,TV),430,92);
 return b+tag('1 coin = $10,000',540,1223,on(t,F8+.7),300,36,C.wh,C.pl)}
const SN=W('so',.12),CH=W('so',.56),MO=W('so',.74),H4=4*380/3/1.55;
function answer(t){// the same company, in 3 big pieces across or 9 small ones
 let b=G(tiles(380,3,4,1,1)+board('before',250,H4),325,GY);const k=back(P(t,SN,.4));
 if(k>0)b+=G(tiles(380,3,4,t>SN+.75?3:1,1)+board('after',250,H4),755,GY,1,0,k);
 const c=P(t,SN+.35,.5);if(c>0&&c<1)b+=snips(t,690,lp(1200,930,c),.6,0)+snips(t+1,820,lp(1200,930,c),.6,0);
 const e0=P(t,W('so',.27),.4);if(e0>0)b+=`<path d="M135 ${GY-H4-58}H${lp(135,945,e0)}" stroke="${C.tm}" stroke-width="9" stroke-dasharray="26 16"/>`;
 b+=tag('same size',540,792,on(t,W('so',.32),CH-.15),300,76,C.tm,C.wh)+G(BIG('Walmart'),325,612,back(P(t,F9+.2,.4))*.72,-1);
 if(k>0&&t<SN+.75)b+=G(BIG('Walmart'),755,612,k*.72,1);
 if(t>=SN+.75)[0,1,2].forEach(i=>{const a=io(P(t,SN+.75,.3)),d=i==1?0:P(t,CH-.05+i*.05,.45);if(d<1)b+=G(ONE('1',''),755+(i-1)*(108+12*a),612+d*d*160,.72*(1-d),(i-1)*d*40)});
 b+=tag('$175',325,775,on(t,CH+.1),190,72)+tag('$58',755,775,on(t,W('so',.62)),160,72);
 return b}
const buyers=t=>{let b='';const off=1-io(P(t,s('close')-.15,.25)),cel=t>s('both')?Math.abs(Math.sin((t-s('both'))*6)):0;[[245,0],[405,0],...[...Array(8)].map((_,i)=>[585+(i%4)*104+(i>3?44:0),i+1])].sort((p,q)=>(p[1]>4)-(q[1]>4)).forEach(([X,n],i)=>{const a=n?MO+n*.1:W('so',.6)+i*.1,q=out(P(t,a,.55));if(q<=0)return;const Y=1316+(n>4?48:0),y=Y-cel*26*(i%2?1:.7);
 b+=G(person([C.tm,C.gd,C.p2,C.wh,C.b2][i%5],i),lp(n?1250:-150,X,q),y-(q<.97?Math.abs(Math.sin(t*15+i))*20:0),off*1.3,q<.97?Math.sin(t*15)*8:0)+G(n?mini(C.mt):M('mbig',()=>{S(220);return cr(-75,-50,150,100,C.mt,3,'s2')+cr(-69,-44,138,24,C.pl,2,'')}),X,y-(n?200:205),on(t,a+.45)*off*(n?.8:.9),n%2?5:-5)});return b};
const HK=()=>cert(450,290,C.mt,C.pl,'STOCK',[['1 share',112]]);
film({sign:'STOCK',signW:560,cut:[C.wh,C.mt,C.gd],front,room:()=>roomBox(C.pl,C.tm),hookY:830,
 hook:t=>{const a=back(P(t,W('hook',.52),.3));return a<=0?G(HK(),0,0,2,-3):[0,1,2].map(i=>G(third('h',HK(),450,290,i),(i-1)*46*a,[14,-26,18][i]*a,2*lp(1,.95,a),-3+(i-1)*6*a)).join('')},
 body:t=>sce(t,s('cut')+.95,FS,()=>first(t))+sce(t,FS,F1,()=>level(t))+sce(t,F1,F2,()=>store(t))+sce(t,F2,F3,()=>sixty(t))+sce(t,F3,F4,()=>within(t))+sce(t,F4,F5,()=>keep(t))+sce(t,F5,F6,()=>worry(t))+sce(t,F6,F7,()=>market(t))+sce(t,F7,F8,()=>fifty(t))+sce(t,F8,F9,()=>whole(t))+sce(t,F9,1e4,()=>answer(t)),
 over:t=>(t>F1&&t<F2+.1?staff(t):'')+(t>F5&&t<F6?worriers(t):'')+(t>ST&&t<F7?shoppers(t):'')+(t>F7&&t<F8?owners(t):'')+(t>F9&&t<s('close')+.2?buyers(t):''),
 foot:[[0],[s('one')-.1,'Walmart’s share price right before the split: $175.56.'],[s('three')-.1,'$175.56 divided by 3 is $58.52.'],[s('workers')-.1,'Walmart, January 2024. It also looked at how easily its shares trade.'],[s('save')-.1,'A made-up worker, at the prices right before and after the split.','Leaves out the 15% Walmart added on the first $1,800 a year.'],[s('feel')-.1],[s('buffett')-.1,'“Original shares” means Berkshire’s Class A shares.'],[s('worry')-.1,'From Buffett’s 1983 letter to shareholders.'],[s('slices')-.1,'$36,000 when Buffett wrote to shareholders in early 1996.'],[s('fees')-.1,'Class B shares, sold for $1,110 each in 1996.'],[s('later')-.1,'Split 50 for 1, while Berkshire was buying a railroad with shares.','Each is now worth 1/1,500 of an original share.'],[s('still')-.1,'Class A share price, December 2026.'],[s('so')-.1]]});

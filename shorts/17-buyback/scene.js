// Apple is one building made of 100 shares. 45 fall out at the start, and at the end the 55 left grow to fill the same building.
const front=d=>{S(40);let b=poly(flat(d,zig()),C.p2);S(41);(d<0?[92,276]:[646,830]).forEach(X=>{b+=cr(X-12,474,182,700,C.wh,4,'s2')+cr(X,486,158,676,C.mt,3,'');b+=poly([[X+20,700],[X+112,540],[X+140,540],[X+20,752]],C.wh,'')+poly([[X+20,1010],[X+138,810],[X+138,842],[X+20,1044]],C.wh,'')});
 return b+(d<0?cr(462,900,71,360,C.tm,4,'s2')+cr(512,1050,12,80,C.gd,2,''):cr(547,900,71,360,C.tm,4,'s2')+cr(558,1050,12,80,C.gd,2,''))};
// a share, centred on 0,0: mint paper with a plum strip. body: [[text,size],...]
const share=(w,h,hd,body,c=C.mt,ink=C.pl)=>M('shr'+[w,h,hd,body,c],()=>{S(100+w%17+hd.length);const H=h*.24,tot=body.reduce((a,l)=>a+l[1],0);let y=-h/2+H+8+(h-H-8-tot)/2,b=cr(-w/2,-h/2,w,h,c,4,'s2')+cr(-w/2+w*.03,-h/2+w*.03,w*.94,H,C.pl,2,'');
 if(hd){const z=Math.min(H*.78,w*.86/(hd.length*.56));b+=T(0,-h/2+w*.03+H/2+z*.35,z,hd,C.wh)}
 body.forEach(([l,z])=>{y+=z;b+=T(0,y-z*.16,z,l,ink)});return b});
const BIG=share(430,280,'Apple',[['1 share',104]]),MID=share(190,140,'Apple',[['1 share',48]]);
const mini=(c=C.mt)=>M('mini'+c,()=>{S(120);return cr(-31,-50,62,100,c,3,'s2')+cr(-25,-44,50,26,C.pl,2,'')+T(0,36,44,'1',C.pl)});
// a drawing torn in two. q: 0 whole, 1 fallen away
const torn=(key,art,w,h,q)=>{if(q<=0)return art;if(q>=1)return'';return[0,1].map(d=>{const g=M('tn'+key+d,()=>{S(130);const z=[];for(let i=0;i<=8;i++)z.push([(i%2?w*.045:-w*.045)+jt(3),-h/2-14+i*(h+28)/8]);const o=d?w:-w;return`<clipPath id="tn${key}${d}"><path d="M${[...z,[o,h],[o,-h]].map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}Z"/></clipPath><g filter="url(#s2)"><g clip-path="url(#tn${key}${d})">${art}</g></g>`});const m=d?1:-1;return G(g,m*(w*.12*Math.min(1,q*5)+q*w*.3),q*q*900,1,m*(4*Math.min(1,q*5)+q*38))}).join('')};
const dash=(w,h,c=C.b2,n=6)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="${n}" stroke-dasharray="18 13"/>`;
const sce=(t,a,b,f)=>t>a-.05&&t<b+.12?set(t,a,b-.2,f):'',lv=(t,F)=>1-io(P(t,F-.2,.25)); // folds just after its last word, and the next one starts at F
const F1=e('left')+.24,F2=e('gone')+.26,F3=e('why')+.27,F4=e('catch')+.3,F5=W('buffett',.555),F6=e('buffett')+.27,F7=e('tax')+.25,F8=e('workers')+.24,F9=W('critics',.605),F10=e('critics')+.22,F11=e('now')+.2,F12=e('more')+.3;

// ---- Apple, made of 100 shares, ten by ten. The numbers of tiles are the data
const TW=64,TH=55,PI=54,ORD=[...Array(100).keys()].filter(i=>i!=PI).sort((a,b)=>rnd(a*7+3)-rnd(b*7+3)),GONE=ORD.slice(0,45),STAY=[...Array(100).keys()].filter(i=>!GONE.includes(i));
const home=i=>[(i%10-4.5)*TW,-(9.5-Math.floor(i/10))*TH];
const NEW={};for(let r=0;r<11;r++)STAY.slice(r*5,r*5+5).sort((a,b)=>a%10-b%10).forEach((i,c)=>NEW[i]=[(c-2)*TW*2,-(10.5-r)*TH*10/11]);
const tile=(c,v)=>M('tl'+c+v,()=>{S(142+v);return cr(-TW/2+2,-TH/2+2,TW-4,TH-4,c,1.5,'')+cr(-TW*.28,-TH*.25,TW*.22,TH*.46,c==C.mt?C.wh:C.gd,1.5,'')+cr(TW*.06,-TH*.25,TW*.22,TH*.46,c==C.mt?C.wh:C.gd,1.5,'')});
// fall: when each of the 45 drops. grow: when the rest close up. out: the piece that is being shown on its own
const PU=t=>{const a=t-W('so',.84);return a>0&&a<1.4?1+.22*Math.abs(Math.sin(a*4.5)):1};
const wall=(t,D,gap,GR,hide)=>{let b=M('wl',()=>{S(140);return cr(-10*TW/2-12,-10*TH-12,10*TW+24,10*TH+12,C.pl,4)}),f='';
 [...STAY.filter(i=>i!=PI),PI].forEach(i=>{if(i==PI&&hide)return;const q=io(P(t,GR+rnd(i)*.35,.75)),[x,y]=home(i),[X,Y]=NEW[i];b+=G(tile(i==PI?C.tm:C.mt,i%3),lp(x,X,q),lp(y,Y,q),lp(1,2,q)*(i==PI?PU(t):1),0,lp(1,10/11,q)*(i==PI?PU(t):1))});
 GONE.forEach((i,n)=>{const q=P(t,D+n*gap,.75),[x,y]=home(i);if(q>=1)return;const g=G(tile(C.mt,i%3),x+(rnd(i)-.5)*160*q,y-Math.sin(Math.min(1,q*2)*Math.PI)*20+q*q*900,1+.12*Math.min(1,q*6),(rnd(i+50)-.5)*220*q);q>0?f+=g:b+=g});
 return[b+M('wb',()=>{S(147);return cr(-160,-10*TH-94,320,90,C.wh,4,'s2')+T(0,-10*TH-25,70,'Apple',C.pl)}),f]};
const O1=W('share',.38),BK=s('left')-.12,D1=W('left',.62);
function first(t){// one piece comes out of Apple and goes back. Then 45 of the 100 fall away
 const q=io(P(t,O1,.55))*(1-io(P(t,BK,.5))),[hx,hy]=home(PI),[w,f]=wall(t,D1,.02,1e4,q>0);
 let b=G(w,540,GY);if(q>0)b+=G(share(430,370,'Apple',[['1 share',104]],C.tm,C.wh),lp(540+hx,540,q),lp(GY+hy,960,q),lp(TW/430,1,q),Math.sin(q*Math.PI)*-7);
 b+=f?G(f,540,GY):'';const h=D1+.45;
 return b+G(t<h+.18?tag('2012: 100 shares',0,0,on(t,W('left',.12)),0,74,C.pl,C.gd):tag('2026: 55 shares',0,0,1,0,74,C.tm,C.wh),540,556,flip(t,h),0,1)}

// ---- owners hand their shares to Apple for cash, and Apple cancels them
const walk=(t,a,x0,x1,d=.55)=>{const q=out(P(t,a,d));return[lp(x0,x1,q),q>0&&q<.96?Math.abs(Math.sin(t*15+x1))*20:0,q>0&&q<.96?Math.sin(t*15)*7:0,q]};
const COL=[C.tm,C.gd,C.wh,C.p2,C.b2],GX=i=>176+i*182,G0=F1+.25,GC=W('gone',.72);
function cancel(t){let b=G(office('Apple',C.mt,460,330),540,GY);
 const k=on(t,W('gone',.4)),q=P(t,W('gone',.93),.6);
 if(k>0){const a=BIG+G(M('cn',()=>{S(98);return cr(-215,-56,430,112,C.tm,6)+T(0,30,86,'canceled',C.wh)}),0,38,t>GC?1.7-.7*out(P(t,GC,.16)):0,-9);b+=G((q<=0?G(BIG,16,-20,1,4)+G(BIG,-14,-10,1,-3):'')+torn('cn',a,430,280,q),540,665,k)}
 return b}
const sellers=t=>{let b='';for(let i=0;i<5;i++){const[x,j,r,q]=walk(t,F1-.1+Math.abs(i-2)*.03,i<2.5?-120:1200,GX(i),.5);if(q<=0)continue;const off=lv(t,F2),g=G0+.35+i*.13,c=io(P(t,g,.55));b+=G(person(COL[i],i),x,1338-j,off*1.45,r);
  if(c<1)b+=G(mini(),lp(x,540,c),lp(1338-j-225,740,c)-Math.sin(c*Math.PI)*60,off*lp(1,.6,c),(i-2)*4+c*20);
  b+=fly(t,g+.1,3,.07,.5,[540,1160],[x,1125],110,26);[0,1,2].forEach(n=>b+=G(coin(n,24),x+(n-1)*42,1128-(n==1?14:0),on(t,g+.55+n*.07)*off))}return b};

// ---- a jar for what the business needs. When it is full, the rest spills over into the extra
const heapAt=(n,base)=>{let r=0,k=base;while(n>=k&&k>1){n-=k;k--;r++}return[(n-(k-1)/2)*46,-r*35]};
const heap=(base,show)=>{let b='';for(let i=0;i<base*(base+1)/2;i++){const k=show(i);if(k>0){const[x,y]=heapAt(i,base);b+=G(coin(i,25),x,y,k)}}return b};
const JH=430,jar=(t,f,l1,l2)=>{const top=-18-f*(JH-26);let b=M('jr',()=>{S(230);return cr(-160,-JH,320,JH,C.pl,4)});if(f>0){S(231);b+=cr(-140,top,280,-top-14,C.gd,3,'');for(let i=0;i<7;i++)b+=G(coin(i,24),-120+i*40,top+4+Math.sin(t*9+i*2)*(f<1?5:0))}
 return b+M('jf'+l1,()=>{S(232);return cr(-164,-JH-6,22,JH+6,C.p2,3,'s2')+cr(142,-JH-6,22,JH+6,C.p2,3,'s2')+cr(-164,-24,328,26,C.p2,3,'s2')+cr(-128,-385,256,l2?142:86,C.wh,4,'s2')+T(0,l2?-326:-324,l1.length>9?39:50,l1,C.pl)+(l2?T(0,-268,50,l2,C.pl):'')})};
const tray=(w,h,l,z=58)=>M('ty'+w+l,()=>{S(235+w%7);return cr(-w/2,-h,w,h,C.p2,4)+cr(-w/2-10,-h-10,w+20,30,C.pl,3,'s2')+cr(-w*.4,-h+42,w*.8,z*1.35,C.wh,4,'s2')+T(0,-h+42+z*1.02,z,l,C.pl)});
const rain=(t,a,b,x,y0,y1)=>{let g='';for(let n=0;n<(b-a)/.09;n++){const q=P(t,a+n*.09,.38);if(q>0&&q<1)g+=G(coin(n,25),x+(rnd(n)-.5)*150,lp(y0,y1,q*q),Math.min(1,q*8),q*220)}return g};
const JX=522,EX=815,spill=(t,a,n,gap)=>fly(t,a,n,gap,.45,[JX+130,GY-JH-10],[EX,GY-360],70,25);
const Y1=W('why',.12),Y2=W('why',.27),Y3=W('why',.56),EN=i=>Y3+.05+i*.075;
function needs(t){// money pours in, fills what Apple needs, and the rest goes into the extra
 const f=P(t,Y1,Y2-Y1);let b=G(office('Apple',C.mt,210,300),244,GY);
 b+=rain(t,Y1-.3,W('why',.42),JX,470,GY-60-f*(JH-60))+G(jar(t,f,'what it','needs'),JX,GY)+spill(t,Y2,15,.055);
 b+=G(heap(5,i=>on(t,Y2+.4+i*.055,EN(14-i)+.02,.2)),EX,GY-322)+G(tray(250,300,'extra'),EX,GY);
 return b}
const holders=t=>{let b='';for(let i=0;i<5;i++){const X=250+i*150,[x,j,r,q]=walk(t,W('why',.44)+i*.05,1200,X);if(q<=0)continue;const off=lv(t,F3),g=Y3+.25+i*.17,c=io(P(t,g,.6));b+=G(person(COL[i],i),x,1338-j-(t>g+.9?Math.abs(Math.sin(t*7+i))*10:0),off*1.4,r);
  if(c<1)b+=G(mini(),lp(x,248,c),lp(1338-j-218,960,c)-Math.sin(c*Math.PI)*140,off*lp(1,.6,c),(i-2)*4-c*15);
  b+=fly(t,EN(i*3),3,.075,.55,[EX,GY-360],[x,1128],150,25);[0,1,2].forEach(n=>b+=G(coin(n,24),x+(n-1)*42,1128-(n==1?14:0),on(t,EN(i*3+n)+.5)*off))}return b};

// ---- the food truck. It never changes size. Cards on its side are the shares, and $100 of profit is dealt out to them
const A0=s('ana'),A1=W('ana',.3),A2=W('ana',.5),AT=W('ana',.86),Q0=s('four'),WD=W('four',.27),Z0=s('catch'),Z1=W('catch',.45),Z2=W('catch',.74);
const DL=[[s('five')-.05,W('five',.55),.05,5,A0-.15,W('five',.86)],[W('four',.2),W('four',.5),.05,4,Z0-.12,W('four',.88)]]; // [board down, deal starts, gap, cards, cleared, price tags]
const KX=480,slot=(t,i)=>KX+lp((i-2)*130,(i-1.5)*162.5,io(P(t,WD,.6))),cardW=t=>lp(122,152,io(P(t,WD,.6))),FY=1346,CY=GY-300;
const card=w=>{S(70);return cr(-w/2,-100,w,200,C.mt,3,'s2')+cr(-w/2+6,-94,w-12,46,C.pl,2,'')+T(0,-60,lp(29,37,(w-122)/30),'1 share',C.wh)};
const body17=()=>M('ftr',()=>{S(16);let b=cr(258,-430,128,340,C.p2,4)+poly([[282,-400],[352,-400],[384,-270],[282,-270]],C.mt,'')+cr(-392,-645,662,560,C.p2,5)+cr(-398,-112,790,34,C.pl,3,'s2')+cr(372,-190,24,40,C.gd,2,'')+cr(-402,-190,18,40,C.tm,2,'');
 b+=cr(-368,-596,344,176,C.pl,3,'');for(let i=0;i<9;i++)b+=cr(-404+i*76,-652,77,56,i%2?C.wh:C.tm,2,'s2');
 return b+cr(-190,-742,390,86,C.wh,4,'s2')+T(5,-680,64,'food truck',C.pl)}),wheels=()=>M('fwh',()=>{S(19);return[-255,215].map(x=>blob(x,-52,58,C.pl)+blob(x,-52,26,C.wh,'')).join('')});
const strip=i=>M('st'+i%4,()=>{S(240+i%4);return cr(-88,-9,176,19,i%2?C.g2:C.gd,2,'s2')});
const stripY=i=>GY-446-i*20,BX=540+116;
const inBox=(t,i)=>i>=2?t<A2+(5-i)*.09:t<Z1+.25+(1-i)*.12; // 6 stacks of cash: 4 pay for Ana's share, and overpaying takes the last 2
const ANX=t=>{const a=io(P(t,W('ana',.88),.6));return lp(slot(0,4),905,a)};
function truckScene(t){
 const hop=t>Q0&&t<Q0+.6?Math.abs(Math.sin((t-Q0)*10.5))*16:0,rock=Math.sin(t*5)*1.5;
 let u=body17()+G(guy(C.mt,1,t>Z2?'sad':'happy',C.wh,1),-275,-372,.52,Math.sin(t*3)*1.5)+M('cnt',()=>{S(20);return cr(-382,-432,372,26,C.wh,3,'s2')+cr(-392,-406,400,320,C.p2,3,'')+cr(-398,-112,790,34,C.pl,3,'')});
 // the cash box
 const low=t>Z0&&t<W('catch',.36)?1+.05*Math.sin((t-Z0)*14):1;
 u+=G(M('cbx',()=>{S(21);return cr(-122,-606,244,196,C.wh,4,'s2')+cr(-104,-560,208,136,C.pl,3,'')+T(0,-570,34,'extra cash',C.pl)}),116,-508,low,0)+'';
 let b=G(u.replace('translate(116.0 -508.0)',`translate(${116} ${-508*(1-low)})`),540,GY-hop,1,rock*.12)+G(wheels(),540,GY-hop*.3);
 for(let i=0;i<6;i++)if(inBox(t,i))b+=G(strip(i),BX,stripY(i)-hop);else if(t>Z0-.05)b+=G(`<rect x="-86" y="-8" width="172" height="16" fill="none" stroke="${C.b2}" stroke-width="3" stroke-dasharray="9 7"/>`,BX,stripY(i));
 // cards on the side, one for each friend
 const w=cardW(t);
 for(let i=0;i<5;i++){const a=W('truck',.62)+i*.13,k=on(t,a);if(i==4&&t>A0+.12||k<=0)continue;b+=G(card(w),slot(t,i),CY-hop,k)}
 // the shutter with the day's profit, dealt one coin at a time. A coin is $5
 DL.forEach(([a,d,g,n,z,p],m)=>{const k=back(P(t,a,.35))*(1-io(P(t,z,.25)));if(k<=0)return;
  b+=G(M('shu',()=>{S(22);return cr(-190,0,380,196,C.wh,4,'s2')+cr(-180,10,360,176,C.pl,3,'')+T(-90,92,68,'$100',C.gd)+T(-90,148,40,'a day',C.wh)}),344,GY-608-hop,1,0,k);
  for(let c=0;c<20;c++){const o=c%n,r=Math.floor(c/n),x0=344+18+(c%5)*36,y0=GY-608+44+Math.floor(c/5)*36,q=io(P(t,d+c*g,.42)),lay=n==5?[[-25,3],[25,3],[-25,53],[25,53]]:[[-32,0],[32,0],[0,28],[-32,56],[32,56]],x1=slot(t,o)+lay[r][0],y1=CY+lay[r][1];
   const kk=back(P(t,a+.3+c*.03,.2))*(1-io(P(t,z,.2)));if(kk>0)b+=G(coin(c,20),lp(x0,x1,q),lp(y0,y1,q)-Math.sin(q*Math.PI)*70-hop,kk*lp(.82,1.08,q))}
  for(let i=0;i<n;i++)b+=tag(n==5?'$20':'$25',slot(t,i),GY-158-hop,on(t,p+i*.04,z),n==5?104:120,n==5?46:56,C.wh,C.tm)});
 // Ana's share: she holds it up, the truck takes it and tears it up
 if(t>A0+.12){const u1=io(P(t,A0+.12,.4)),v=io(P(t,A1,.6)),q=P(t,AT,.7);if(q<1)b+=G(torn('ana',M('acd',()=>card(122)),122,200,q),lp(lp(slot(0,4),slot(0,4)+48,u1),344,v),lp(lp(CY,FY-330,u1),GY-540,v)-Math.sin(v*Math.PI)*50,lp(1,1.15,v),lp(0,8,u1)*(1-v)+Math.sin(t*9)*2*(u1-v))}
 return b}
const FC=[C.mt,C.gd,C.wh,C.b2,C.tm];
const friends=t=>{let b='';const off=lv(t,F4),lose=t>Z2-.05;for(let i=0;i<5;i++){const X=i<4?slot(t,i):ANX(t),[x,j,r,q]=walk(t,F3+.25+i*.09,i<2?-150:1230,X,.6);if(q<=0)continue;const mv=i==4&&t>W('ana',.88)&&t<W('ana',.88)+.6||i<4&&t>WD&&t<WD+.6,J=j+(mv?Math.abs(Math.sin(t*15))*10:0);
  const m=i<4?(lose?'sad':t>Z1+.3?'o':t>Z0+.2?'flat':'happy'):'happy';
  b+=G(guy(FC[i],i,m),x,FY-J,off*.56,r+Math.sin(t*3+i)*1.3);
  if(i==4){b+=tag('Ana',x,FY-88,on(t,A0+.05)*off,0,48,C.wh,C.pl)}
  else for(let n=0;n<2;n++)b+=fly(t,Z2+i*.1+n*.16,1,0,.6,[x,FY-190],[ANX(t),FY-240],160,25)}
 // the cash that goes to Ana piles up on her
 for(let i=5;i>=0;i--){const a=i>=2?A2+(5-i)*.09:Z1+.25+(1-i)*.12,q=io(P(t,a,.5));if(q<=0)continue;const n=5-i,X=ANX(t);b+=G(strip(i),lp(BX,X,q),lp(stripY(i),FY-228-n*17,q)-Math.sin(q*Math.PI)*70,off*lp(1,.62,q),Math.sin(t*4+n)*1.2)}
 return b};

// ---- Buffett's company buys nothing, but its piece grows a little. The piece is drawn to scale: 5.39% to 5.55%
function bought(t){return tag('2021',540,556,on(t,F4+.2),230,80,C.wh,C.pl)+tag('Warren Buffett’s company',540,702,on(t,W('buffett',.12)),0,56,C.pl,C.gd)+G(office('Berkshire Hathaway',C.p2,680,420),540,GY)
 +G(M('rct',()=>{S(250);const p=[[-190,-190],[190,-190],[190,170]];for(let i=0;i<=10;i++)p.push([190-i*38,i%2?150:178]);return poly(p,C.wh)+T(0,-118,50,'Apple shares',C.pl)+T(0,-64,50,'bought',C.pl)+`<rect x="-150" y="-42" width="300" height="9" fill="${C.b2}"/>`}),540,1082,.9*on(t,W('buffett',.24)))+G(T(0,60,175,'0',C.tm),540,1134,on(t,W('buffett',.36)))}
const B0=539,B1=555,GW=W('buffett',.66),cut12=[7,1,9,3,5];
function grows(t){let b='';for(let i=0;i<12;i++){const n=cut12.indexOf(i),x=205+(i%3)*134,y=712+Math.floor(i/3)*150,k=back(P(t,F5+.1+i*.02,.3)),a=GW+n*.42,q=n<0?0:P(t,a,.6);if(n>=0&&q>0)b+=G(dash(114,124),x,y);if(q<=0)b+=G(share(118,130,'Apple',[['1',74]]),x,y,k);}
 cut12.forEach((i,n)=>{const q=P(t,GW+n*.42,.6);if(q>0&&q<1)b+=G(torn('b'+i,share(118,130,'Apple',[['1',74]]),118,130,q),205+(i%3)*134,712+Math.floor(i/3)*150)});
 b+=tag('other owners',339,572,on(t,F5+.2),0,54,C.wh,C.pl);
 const g=io(P(t,GW,cut12.length*.42)),H=lp(B0,B1,g),X=755;
 b+=G(cr(-160,-H,320,60,C.tm,0,'s2')+M('bpc',()=>{S(251);return cr(-160,-B0,320,B0,C.p2,0,'')+T(0,-350,49,'Berkshire’s',C.gd)+T(0,-285,49,'piece of',C.gd)+T(0,-220,49,'Apple',C.gd)+T(0,-60,34,'zoomed in',C.wh)}),X,GY);
 b+=`<path d="M565 ${GY-B0}H945" stroke="${C.pl}" stroke-width="5" stroke-dasharray="16 11"/>`;
 return b+G(tag(t<GW+.68?'5.39%':'5.55%',0,0,1,0,92,t<GW+.68?C.wh:C.tm,t<GW+.68?C.pl:C.wh),X,618,flip(t,GW+.5),0,1)}

// ---- cash for every owner, and a tax on it. Then only the two who sell
const OX=i=>180+i*180,OY=1346,PAY=W('cash',.13),TK=W('cash',.7),SW=s('tax')-.12,SEL=W('tax',.12),TK2=W('tax',.72),SELL=[1,3],TBX=768,OF=300;
function taxed(t){return G(office('Apple',C.mt,330,430),OF,GY)+(()=>{const d=back(P(t,W('cash',.63),.4));return d<=0?'':G(`<path d="M-110 -260V-70M110 -260V-70" stroke="${C.p2}" stroke-width="7"/>`+M('tbx',()=>{S(260);return cr(-160,-85,320,200,C.tm,5)+cr(-100,-64,200,20,C.pl,2,'')+T(0,72,104,'tax',C.wh)}),TBX,lp(300,740,d))})()}
const owners=t=>{let b='';const off=lv(t,F7);for(let i=0;i<5;i++){const[x,j,r,q]=walk(t,F6+.05+Math.abs(i-2)*.05,i<2.5?-150:1230,OX(i),.5);if(q<=0)continue;const sl=SELL.includes(i),n2=SELL.indexOf(i);
  const m=t<SW?(t>TK+.1+i*.08?'sad':'happy'):sl&&t>TK2+.1?'flat':'happy';b+=G(guy([C.tm,C.gd,C.wh,C.p2,C.mt][i],i,m),x,OY-j,off*.6,r+Math.sin(t*3+i)*1.2);
  const cx=n=>x+(n-1)*46,cy=n=>OY-262-(n==1?14:0);
  for(let n=0;n<3;n++){const a=PAY+i*.12+n*.1;b+=fly(t,a,1,0,.6,[OF,1080],[cx(n),cy(n)],130,28);const tk=n==2?TK+i*.08:SW;b+=G(coin(n,27),cx(n),cy(n),on(t,a+.55,tk)*off);
   if(sl){const z=SEL+.35+n2*.18+n*.08;b+=fly(t,z,1,0,.5,[OF,1080],[cx(n),cy(n)],130,28)+G(coin(n,27),cx(n),cy(n),on(t,z+.45,n==2?TK2+n2*.14:1e9)*off)}}
  b+=fly(t,TK+i*.08,1,0,.55,[cx(2),cy(2)],[TBX,690],60,34);
  if(sl)b+=fly(t,TK2+n2*.14,1,0,.5,[cx(2),cy(2)],[TBX,690],60,34)+tag('sells',x,OY-86,on(t,W('tax',.5)+n2*.1)*off,0,50,C.pl,C.gd);
  const c=sl?io(P(t,SEL+n2*.18,.55)):0;if(c<1)b+=G(mini(),lp(x,OF,c),lp(OY-292,1000,c)-Math.sin(c*Math.PI)*110,on(t,SW+.12+i*.03)*off*lp(1.1,.6,c),(i-2)*3+c*20)}return b};

// ---- one row is all of Apple. New shares for workers squeeze everyone else's. Canceling two makes room again
const N1=W('workers',.17),N2=W('workers',.375),NC=W('workers',.76),NG=W('workers',.86);
const wt=(t,i)=>i>5?io(P(t,N2+(i-6)*.1,.55)):i<2?1-io(P(t,NG,.6)):1;
const row=t=>{const w=[...Array(8).keys()].map(i=>wt(t,i)),tot=w.reduce((a,b)=>a+b,0);let x=150;return w.map(v=>{const u=v/tot*780,c=[x+u/2,u];x+=u;return c})};
const wcard=(w,c)=>{S(80);const v=w-8;return cr(-v/2,-205,v,410,c,3,'s2')+cr(-v/2+6,-199,v-12,58,C.pl,2,'')+T(0,-158,Math.min(38,v/2.9),'Apple',C.wh)+T(0,50,Math.min(130,v*1.05),'1',C.pl)+T(0,108,Math.min(42,v/2.75),'share',C.pl)};
function squeeze(t){const R=row(t);let b=G(M('asg',()=>{S(270);return cr(-400,-52,800,104,C.pl,5)+T(0,28,80,'all of Apple',C.gd)}),540,556);
 for(let i=0;i<8;i++){const[x,w]=R[i];if(i>5){const p=back(P(t,N1+(i-6)*.18,.35)),q=wt(t,i);if(p>0)b+=G(wcard(lp(97,w,q),C.b2),lp(WX(i),x,q),lp(1096,826,q),p*lp(.62,1,q),0,p*lp(.3,1,q))}
  else if(i<2){const q=P(t,NG-.12+i*.1,.65);if(q<1){const cw=Math.max(97,w),X=q>0?150+97.5*(i+.5):x;let a=q>0?M('wcf',()=>wcard(97,C.mt)):wcard(cw,C.mt);const st=t>NC+i*.12?G(M('wcs',()=>{S(99);return cr(-105,-27,210,54,C.tm,3,'s2')+T(0,15,42,'canceled',C.wh)}),0,-60,1.6-.6*out(P(t,NC+i*.12,.15)),-62):'';b+=G(torn('w'+i,a,97,410,q)+(q<.02?st:''),X,826)}}
  else b+=G(wcard(w,C.mt),x,826)}
 return b}
const PX=i=>182+i*102,WX=i=>i==6?792:890;
const staff=t=>{let b='';const off=lv(t,F8),R=row(t),sq=t>N2+.25&&t<NG+.45;for(let i=0;i<6;i++){const gone=i<2?io(P(t,NC+.25+i*.1,.8)):0,X=i<2?lp(PX(i),-140,gone):PX(i),[x,j,r,q]=walk(t,F7+.05+i*.04,-150,X,.5);if(q<=0)continue;const mv=gone>0&&gone<1;
  b+=G(person([C.tm,C.gd,C.wh,C.p2,C.mt,C.gd][i],i,gone>0?'happy':sq?'sad':'happy'),x,1338-j-(mv?Math.abs(Math.sin(t*15+i))*18:0),off*1.3,r+(mv?Math.sin(t*15)*7:0));
  if(i<2){b+=fly(t,NC+.05+i*.08,3,.06,.4,[540,600],[x,1150],40,24);[0,1].forEach(n=>b+=G(coin(n,24),x+(n-.5)*44,1138,on(t,NC+.45+i*.08+n*.05)*off))}}
 for(let i=6;i<8;i++){const[x,j,r,q]=walk(t,F7+.15+(i-6)*.1,1230,WX(i),.55);if(q>0)b+=G(guy(C.tm,i,'happy','',1),x,1350-j,off*.52,r+Math.sin(t*3+i)*1.3)}b+=tag('workers',841,1290,on(t,F7+.7)*off,0,48,C.pl,C.gd);
 return b};

// ---- 86 coins, one for each billion. Critics would move some of them
const BC=W('big',.26),BG=W('big',.8),mvB=t=>io(P(t,s('critics')-.2,.6)),CW=W('critics',.26),CI=W('critics',.41);
const bulb=()=>M('blb',()=>{S(280);let b='';for(let i=0;i<7;i++)b+=G(cr(-5,-98,10,28,C.tm,2,''),0,-34,1,-90+i*30);return b+cr(-22,18,44,46,C.pl,2,'s2')+blob(0,-22,50,C.wh)+`<path d="M-13 14V-14Q0 -44 13 -14V14" stroke="${C.tm}" stroke-width="6" fill="none"/>`});
const want=(l,art)=>G(M('wn'+l,()=>{S(285+l.length);return cr(-140,-125,280,250,C.b2,5)+cr(-150,62,300,76,C.pl,4,'s2')+T(0,117,50,l,C.gd)})+art);
function spend(t){const m=mvB(t),kb=lp(1,.92,m),bx=lp(400,372,m),by=838;let b='';
 let g=M('b86',()=>{S(290);return cr(-262,-245,524,490,C.pl,5)});
 for(let i=0;i<86;i++){const a=BC+i*.0175,c=i%10,r=Math.floor(i/10),x=(c-4.5)*49,y=(r-4)*51,q=P(t,a,.3);if(q<=0)continue;let k=1,z=85-i;
  if(z<24){const o=z<12?0:1,u=io(P(t,(o?CI:CW)+(z%12)*.03,.45));if(u>0){if(u<1)b+=`<!--f-->`;k=0;FL.push([i,bx+x*kb,by+y*kb,o,u])}}
  if(k)g+=G(coin(i,20),x,y-(1-q)*(1-q)*300,Math.min(1,q*4))}
 b+=G(g,bx,by,kb)+tag('2026',400,556,on(t,F8+.2),0,64,C.wh,C.pl)+tag('$86 billion',400,1158,on(t,W('big',.6)),480,88,C.tm,C.wh)+tag('1 coin = $1 billion',400,1233,on(t,BC+.1),0,34,C.wh,C.pl);
 for(let i=0;i<3;i++){const a=W('big',.34)+i*.4,q=P(t,e('big')-.45+i*.12,.6);if(q<1&&t<s('critics')+.4)b+=G(torn('m'+i,MID,190,140,q),815,650+i*185,on(t,a),(i%2?3:-3))}
 b+=G(want('workers',G(guy(C.tm,0,t>CW+.4?'happy':'flat','',1),-0,66,.47)+''),800,640,on(t,s('critics')+.25))+G(want('inventions',G(bulb(),0,0,.95)),800,945,on(t,s('critics')+.4));
 b+=FL.map(([i,x,y,o,u])=>{const n=(85-i)%12,X=800+(n%2?1:-1)*(98-(n>7?0:0)),Y=(o?945:640)+30-Math.floor(n/2)*26;return G(coin(i,20),lp(x,X,u),lp(y,Y,u)-Math.sin(u*Math.PI)*90,.92)}).join('');FL.length=0;
 return b}
const FL=[];
const critics=t=>[0,1,2].map(i=>{const X=690+i*115,[x,j,r,q]=walk(t,s('critics')-.1+i*.08,1230,X,.5);return q<=0?'':G(person([C.gd,C.mt,C.wh][i],i,'o'),x,1350-j-(t>s('critics')+.5?Math.abs(Math.sin(t*8+i))*10:0),lv(t,F9)*1.35,r)}).join('')+tag('critics',805,1330,on(t,s('critics')+.35)*lv(t,F9),0,50,C.pl,C.gd);
const X1=F9+.35,X2=W('critics',.86);
function business(t){// Apple's answer: the same jar fills first, then the rest buys shares
 const f=P(t,X1,X2-X1);return G(office('Apple',C.mt,210,300),244,GY)+rain(t,X1-.3,e('critics')+.2,JX,470,GY-60-f*(JH-60))+G(jar(t,f,'the',''.concat('business')),JX,GY)
 +tag('first',JX,1100,on(t,W('critics',.9)),0,80,C.tm,C.wh)+spill(t,X2,8,.06)+G(heap(5,i=>back(P(t,X2+.4+i*.06,.2))),EX,GY-322)+G(tray(250,300,'extra'),EX,GY)}

// ---- the goal of emptying the pile falls down, and the pile stays
const GO1=W('now',.13),US=W('now',.3),GO2=W('now',.68),KP=W('now',.8);
function goal(t){const n0=36;let b=G(heap(10,i=>i<n0?Math.max(on(t,F10+.05,US+(n0-1-i)*.036,.25),on(t,KP+i*.018,1e9,.2)):on(t,KP+i*.018,1e9,.2)),540,GY-222);
 for(let i=0;i<n0;i++){const[x,y]=heapAt(i,10),q=P(t,US+(n0-1-i)*.036,.5);if(q>0&&q<1)b+=G(coin(i,25),lp(540+x,1180,q),lp(GY-222+y,930,q)-Math.sin(q*Math.PI)*120,1)}
 for(let i=0;i<55;i++){const[x,y]=heapAt(i,10),a=KP-.25+i*.018,q=P(t,a,.26);if(q>0&&q<1)b+=G(coin(i,25),540+x+(1-q)*60,GY-222+y-(1-q)*380,1)}
 return b+G(tray(600,200,'extra cash',80),540,GY)}
const goalSign=t=>{const k=back(P(t,F10+.05,.35)),q=P(t,GO2,.7);if(k<=0||q>=1||t>F11)return'';const d=t-GO1,a=d<0?0:13+9*Math.exp(-3*d)*Math.cos(d*11)*-1*Math.min(1,d*8+.2)*1,L=540-285,sg=M('gsg',()=>{S(300);return cr(0,-95,640,190,C.tm,6)+T(320,-22,58,'goal',C.gd)+T(320,58,82,'use it all up',C.wh)});
 return (d<0?`<path d="M790 484V${lp(400,540,k)}" stroke="${C.p2}" stroke-width="8"/>`:`<path d="M790 484V515" stroke="${C.p2}" stroke-width="8"/>`)+`<path d="M290 484V${q>0?515:lp(400,540,k)}" stroke="${C.p2}" stroke-width="8"/>`+G(sg,220+q*30,lp(330,620,k)+q*q*1500,1,(d<0?0:a)+q*30)};

// ---- up to 100 billion more: 100 empty rings, because it is allowed and not spent
function approve(t){let b=G(M('apd',()=>{S(310);let g=cr(-340,-355,680,690,C.wh,6)+cr(-318,-334,636,104,C.pl,3,'')+T(-190,-256,76,'Apple',C.wh);return g}),540,870,back(P(t,F11+.08,.35)));
 b+=G(T(0,0,64,'for buying its shares',C.pl),540,712,on(t,F11+.25));const k=on(t,W('more',.27));if(k>0){b+=G(M('rgb',()=>{S(311);return cr(-306,-92,612,184,C.p2,4,'s2')}),540,842,k);for(let i=0;i<100;i++){const q=back(P(t,W('more',.3)+i*.009,.2));if(q>0)b+=`<circle cx="${540+(i%20-9.5)*29.5}" cy="${842+(Math.floor(i/20)-2)*32}" r="${(11*q).toFixed(1)}" fill="none" stroke="${C.gd}" stroke-width="4.5"/>`}}
 b+=tag('1 coin = $1 billion',540,966,k,0,32,C.b2,C.pl)+G(T(0,0,54,'up to',C.pl),540,1040,on(t,W('more',.23)))+G(T(0,0,104,'$100 billion',C.tm),540,1136,on(t,W('more',.3)));
 return b+stamp('approved',t>W('more',.2)?(1.7-.7*out(P(t,W('more',.2),.16)))*.9:0,700,590,8,400,84,C.mt)}

const D2=W('so',.1),ST=W('so',.42),GR=W('so',.66);
function answer(t){const[w,f]=wall(t,D2,.022,GR,false);let b=G(w,540,GY)+(f?G(f,540,GY):'');const h=W('so',.24),g=io(P(t,GR+rnd(PI)*.35,.75)),[hx,hy]=home(PI),[X,Y]=NEW[PI];
 b+=G(t<h+.18?tag('100 shares',0,0,on(t,F12+.3),0,74,C.pl,C.gd):tag('55 shares',0,0,1,0,74,C.tm,C.wh),540,556,flip(t,h),0,1);
 b+=stamp('canceled',t>ST&&t<GR?1.7-.7*out(P(t,ST,.16)):t>=GR?1-io(P(t,GR,.25)):0,540,985,-7,560,112);
 return b}
// the front of the hook: 20 shares, and 9 of them (45%) drop away
const HG=[6,13,2,16,9,0,18,11,4],HA=W('hook',.3);
const hook17=t=>{let b=M('hb',()=>{S(320);return cr(-440,-385,880,770,C.pl,8)+`<text x="0" y="360" font-family="NP" font-weight="600" font-size="29" text-anchor="middle" fill="${C.wh}">Compared with October 2012.</text>`}),f='';
 for(let i=0;i<20;i++){const x=(i%5-2)*168,y=-278+Math.floor(i/5)*174,n=HG.indexOf(i),q=n<0?0:P(t,HA+n*.075,.7),c=share(152,158,'Apple',[['1',68],['share',40]]);if(q>0)b+=G(dash(140,146,C.p2,6)+T(0,34,96,'?',C.b2),x,y,n<0?0:1);if(q<1){const g=G(c,x+(rnd(i)-.5)*200*q,y+q*q*1300,1+.1*Math.min(1,q*6),(rnd(i+9)-.5)*150*q);q>0?f+=g:b+=g}}
 return b+f};
film({sign:'APPLE',signW:560,cut:[C.wh,C.gd,C.pl],front,room:()=>roomBox(C.pl,C.mt),hookY:855,hook:hook17,
 body:t=>sce(t,s('cut')+.95,F1,()=>first(t))+sce(t,F1,F2,()=>cancel(t))+sce(t,F2,F3,()=>needs(t))+sce(t,F3,F4,()=>truckScene(t))+sce(t,F4,F5,()=>bought(t))+sce(t,F5,F6,()=>grows(t))+sce(t,F6,F7,()=>taxed(t))+sce(t,F7,F8,()=>squeeze(t))+sce(t,F8,F9,()=>spend(t))+sce(t,F9,F10,()=>business(t))+sce(t,F10,F11,()=>goal(t))+(t>F10&&t<F11?goalSign(t):'')+sce(t,F11,F12,()=>approve(t))+sce(t,F12,1e4,()=>answer(t)),
 over:t=>(t>F1-.2&&t<F2+.1?sellers(t):'')+(t>F2&&t<F3+.1?holders(t):'')+(t>F3&&t<F4+.1?friends(t):'')+(t>F6&&t<F7+.1?owners(t):'')+(t>F7&&t<F8+.1?staff(t):'')+(t>s('critics')-.2&&t<F9+.1?critics(t):''),
 foot:[[0],[s('hook')-.1,'Compared with October 2012.'],[s('cut')-.1],[s('left')-.1,'October 2012 to October 2026, adjusted for two stock splits.','New shares given to workers are counted.'],[s('why')-.1],[s('truck')-.1,'A made-up example.'],[s('buffett')-.1,'Berkshire Hathaway: from 5.39% to 5.55% of Apple.','It later sold most of its Apple shares.'],[s('cash')-.1,'Apple paid owners $15.7 billion in cash in its 2026 year.'],[s('tax')-.1,'U.S. tax, if they sell for more than they paid.','Apple also pays a 1% tax on the shares it buys back.'],[s('workers')-.1,'2026: about 1 new share for every 5 Apple bought back.','When the plan was announced in 2012, this was its main goal.'],[s('big')-.1,'The year that ended in September 2026. In 2025, it was $91 billion.'],[s('critics')-.1,'Economist William Lazonick, 2026, and Ralph Nader, 2018.','Apple spent a record $46 billion on research in its 2026 year.'],[s('now')-.1,'Dropped in April 2026. The goal was to hold only about as much cash','as it owes.'],[s('more')-.1,'Announced in April 2026.'],[s('so')-.1]]});

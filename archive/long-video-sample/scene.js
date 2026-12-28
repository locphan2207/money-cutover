const Y='#f7b91c',D='#d9960c',E='#17382f',E2='#112b24',K='#0b1c17',W='#fffdf4',R='#d8401f',R2='#a82d13',M='#b9c5b8',S='#f2c9a0';
const L=TL.lines,s=i=>L[i].s,e=i=>L[i].e;
const cl=x=>Math.max(0,Math.min(1,x)),P=(t,a,d)=>cl((t-a)/d),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3);
const back=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
const lp=(a,b,x)=>a+(b-a)*x,rnd=i=>{let v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};
const T=(x,y,z,l,c=E,a='middle',w=800,x2='')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${c}" text-anchor="${a}" ${x2}>${l}</text>`;
const G=(b,x=0,y=0,k=1,r=0,o=1)=>o<=0||k<=0?'':`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" opacity="${o}">${b}</g>`;
const RC=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${c}"/>`;
const coin=(x,y,r,o=1)=>`<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${r}" fill="${D}"/><circle cx="${x}" cy="${y-r*.08}" r="${r*.9}" fill="${Y}"/><circle cx="${x}" cy="${y-r*.08}" r="${r*.62}" fill="none" stroke="${D}" stroke-width="${r*.12}"/></g>`;
const flat=(x,y,w,h,f=1)=>RC(x-w/2,y-h*f,w,h*f,D,h*.25*f)+RC(x-w/2,y-h*f,w,h*f*.62,'#ffd35a',h*.25*f);
const kern=(x,y,k,i)=>`<g transform="translate(${x} ${y}) rotate(${rnd(i)*360}) scale(${k})"><circle cx="-9" cy="2" r="12" fill="#fff6d8"/><circle cx="8" cy="-5" r="13" fill="${W}"/><circle cx="6" cy="9" r="11" fill="#ffe9a8"/><circle cx="0" cy="1" r="4" fill="${Y}"/></g>`;
// truck, facing left, 420 wide, wheels at 0
const truck=(lab,t,mv)=>`${RC(110,-52,330,22,E)}<path d="M0-30V-92q0-10 10-14l34-52q6-8 16-8h50V-30Z" fill="${R}"/><path d="M26-104l28-42h36v42Z" fill="${W}"/>${T(56,-52,24,lab,W)}${[62,350].map(c=>`<circle cx="${c}" cy="-26" r="27" fill="${K}"/><g transform="rotate(${mv} ${c} -26)"><circle cx="${c}" cy="-26" r="13" fill="${M}"/><path d="M${c-10}-26h20" stroke="${E}" stroke-width="5"/></g>`).join('')}`;
function person(x,y,k,c,hat,arm=0,skin=S){return G(`<path d="M-44 0V-70q0-40 44-40t44 40V0Z" fill="${c}"/><rect x="-11" y="-128" width="22" height="26" fill="${skin}"/><circle cx="0" cy="-152" r="34" fill="${skin}"/>${hat?`<path d="M-36-166h72l-6-34h-60Z" fill="${W}"/><path d="M-20-166l3-34h12v34ZM8-166v-34h12l2 34Z" fill="${R}"/><rect x="-40" y="-170" width="80" height="10" rx="4" fill="${R}"/>`:`<path d="M-35-154q0-36 35-36t35 36q-20-14-35-14t-35 14Z" fill="${K}"/>`}<circle cx="-12" cy="-148" r="4" fill="${K}"/><circle cx="12" cy="-148" r="4" fill="${K}"/><path d="M-9-134q9 8 18 0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M38-80Q${70}-${70+arm*30} ${66}-${60+arm*90}" stroke="${c}" stroke-width="22" fill="none" stroke-linecap="round"/>`,x,y,k)}
// ticket: $10 = 460 wide
const TW=460,cut=TW*.568;
const tkt=(a,b,lab,lx)=>{let z='';const n=8;if(a>0)for(let i=0;i<=n;i++)z+=`L${a+(i%2?12:-4)} ${i*180/n}`;let zr='';if(b<TW)for(let i=n;i>=0;i--)zr+=`L${b+(i%2?12:-4)} ${i*180/n}`;
 return `<path d="M${b<TW?b:TW} 0${''}L${a>0?a:0} 0${z}${a>0?'':`L0 60A30 30 0 0 1 0 120L0 180`}L${b<TW?b:TW} 180${b<TW?zr:`L${TW} 120A30 30 0 0 1 ${TW} 60L${TW} 0`}Z" fill="${W}" stroke="${E}" stroke-width="7" stroke-linejoin="round"/>`};
const bucket=()=>`<path d="M-125-290H125L98 0H-98Z" fill="${W}"/>${[-2,-1,0,1,2].map(i=>`<path d="M${i*50-14}-290h28L${i*39+11} 0h-22Z" fill="${R}"/>`).join('')}<path d="M-125-290H125L98 0H-98Z" fill="none" stroke="${E}" stroke-width="7" stroke-linejoin="round"/>`;
function cinema(t){let b='';const flip=P(t,s(8)+.55,.55),pop=P(t,s(8)+1.0,.5);
 // roof sign
 const sy=Math.abs(Math.cos(flip*Math.PI));const nm=flip<.5?'MOVIES':'POPCORN';
 b+=RC(1000,120,20,80,E)+RC(1300,120,20,80,E);
 if(pop>0)for(let i=0;i<46;i++){const q=t-(s(8)+1.0)-rnd(i)*.5;if(q<0)continue;const vx=(rnd(i+50)-.5)*900,vy=-650-rnd(i+90)*500;const X=1160+vx*q,Yy=190+vy*q+900*q*q;if(Yy>1100)continue;b+=kern(X,Yy,1.5+rnd(i),i)}
 b+=G(RC(-330,-85,660,150,R,14)+[...Array(12)].map((_,i)=>`<circle cx="${-302+i*55}" cy="-70" r="7" fill="${(i+Math.floor(t*3))%2?Y:W}"/><circle cx="${-302+i*55}" cy="50" r="7" fill="${(i+Math.floor(t*3))%2?W:Y}"/>`).join('')+T(0,26,104,nm,W),1160,75).replace('scale(1)',`scale(1 ${Math.max(.02,sy)})`);
 b+=(flip>=1?RC(1012,143,296,44,W,8)+T(1160,175,30,'also shows movies',E):'');
 b+=RC(560,190,1200,630,W)+RC(560,190,1200,34,E)+RC(1732,190,28,630,E)+RC(560,190,28,240,E);
 // interior: film poster & screen glow
 b+=RC(640,260,150,150,'#f3e3b5',6)+`<circle cx="715" cy="335" r="48" fill="${E}"/>`+[0,72,144,216,288].map(a=>`<circle cx="${715+28*Math.cos(a/57.3)}" cy="${335+28*Math.sin(a/57.3)}" r="9" fill="#f3e3b5"/>`).join('');
 const sw=Math.sin(t*2)*3+(P(t,s(6),1)&&t<e(6)?Math.sin(t*9)*2:0);
 b+=[1010,1480].map(x=>G(`<path d="M0 0V60" stroke="${E}" stroke-width="6"/><path d="M-46 92Q-40 56 0 56T46 92Z" fill="${R}"/><circle cx="0" cy="96" r="16" fill="${Y}"/>`,x,222,1,sw)).join('');
 b+=person(1178,690,1.08,E,true,t<s(5)?0:P(t,s(5),.4)*(1+.2*Math.sin(t*8)));
 b+=RC(620,640,1090,30,R,6)+RC(640,670,1050,150,R2)+[...Array(13)].map((_,i)=>RC(652+i*80,684,56,122,R,6)).join('');
 // ticket
 const d=back(P(t,s(0)+.5,.6)),tear=io(P(t,s(3)+.1,.45)),go=io(P(t,s(3)+.6,1.0)),tx=650,ty=lp(-500,460,d);
 if(d>0){if(tear<=0)b+=G(tkt(0,TW)+T(TW/2,122,96,'$10',R)+T(TW/2,160,26,'ADMIT ONE',E),tx,ty);
  else{b+=G(tkt(cut,TW)+T((cut+TW)/2-8,108,46,'$4.30',E),tx+tear*10-io(P(t,s(6)+2.2,.6))*235,ty);
   const dr=io(P(t,s(3)+1.7,1.5));b+=G(tkt(0,cut)+T(cut/2,112,66,'$5.70',R),lp(tx-tear*18,155-0,go)-dr*1300,lp(ty,580,go)-Math.sin(go*Math.PI)*60,1,-tear*(1-go)*5)}}
 // popcorn
 const bd=back(P(t,s(1)+.55,.6)),by=lp(-400,640,bd),scoop=P(t,s(4)+1.15,.5);
 if(bd>0){for(let i=0;i<24;i++){const bx=1365-105+(i%8)*30+rnd(i)*10,yy=by-292-Math.floor(i/8)*22+rnd(i+9)*12;b+=kern(bx,yy,1.25,i)}
  b+=G(bucket()+(scoop>0?`<path d="M-109-58H109" stroke="${E}" stroke-width="5" stroke-dasharray="12 9" opacity="${scoop}"/>`:'')+RC(-64,-212,128,74,W,12)+T(0,-156,62,scoop>=1?'$8':'$10',R),1365,by);
  for(let i=0;i<10;i++){const q=t-s(1)-1.05-i*.03;if(q>0&&q<1.1)b+=kern(1365+(rnd(i)-.5)*520*q,340-(500+rnd(i+4)*200)*q+900*q*q,1.2,i)}}
 // supplies scoop
 if(scoop>0){const g2=io(P(t,s(4)+1.3,.9)),dr=io(P(t,s(4)+2.35,1.3));b+=G(`<path d="M-62-56H62L52 0H-52Z" fill="${W}" stroke="${E}" stroke-width="6"/>${[-1,0,1].map(i=>`<path d="M${i*38-9}-56h18l-3 56h-12Z" fill="${R}"/>`).join('')}`+[-40,-14,14,40].map((x,i)=>kern(x,-62,1.05,i)).join('')+RC(-32,-46,64,36,W,8)+T(0,-18,32,'$2',R),lp(1365,250,g2)-dr*1300,lp(620,768,g2)-Math.sin(g2*Math.PI)*330)}
 // coins
 const stack=(x,n,t0,l)=>{let q='';for(let i=0;i<Math.ceil(n);i++){const pr=out(P(t,t0+i*.09,.3));if(pr>0)q+=flat(x,640-i*34-(1-pr)*260,104,34,Math.min(1,n-i))}const o=P(t,t0+n*.09+.2,.25);return q+G(T(0,0,50,l,E),x,640-n*34-20,o)};
 b+=stack(980,4.3,s(6)+2.9,'$4.30')+stack(1575,8,s(5)+.35,'$8');
 // tags
 if(t>s(6)&&t<s(7)+.3)['staff','rent','lights'].forEach((w,i)=>{const o=back(P(t,s(6)+1.0+i*.42,.3))*(1-P(t,s(6)+3,.3));b+=G(RC(-75,-36,150,58,E,12)+T(0,6,36,w,W),[1190,1370,1480][i],[430,240,395][i],o)});
 // wallet
 const w=back(P(t,s(1)+1.75,.4))*(1-P(t,s(2)+.1,.3));b+=G(`<path d="M-90-10L-70-90H70L90-10Z" fill="${E2}"/>${RC(-95,-55,190,115,E,18)}<circle cx="-28" cy="-6" r="8" fill="${W}"/><circle cx="28" cy="-6" r="8" fill="${W}"/><path d="M-22 32q22-20 44 0" stroke="${W}" stroke-width="7" fill="none" stroke-linecap="round"/>`,1180,750,w*1.1);
 return b}
function trucks(t){let b='';const a=lp(-700,0,out(P(t,s(2)+.2,1.2)))-io(P(t,s(3)+1.7,1.5))*1300;const X=40+a;
 b+=G(truck('FILM',t,a*1.2),X,820);const a2=lp(-700,0,out(P(t,s(4),1.1)))-io(P(t,s(4)+2.35,1.3))*1300;if(t>s(4)-.1)b+=G(truck('FOOD',t,a2*1.2),40+a2,820);return b}
function crowd(x0,x1,y,t,n,c){let b='';for(let i=0;i<n;i++){const x=lp(x0,x1,(i+.5)/n),h=Math.abs(Math.sin(t*5+i*1.7))*16;b+=`<circle cx="${x}" cy="${y-52-h}" r="22" fill="${[S,'#c98d5e','#8a5a3a'][i%3]}"/><path d="M${x-30} ${y}v-${14+h}q0-20 30-20t30 20V${y}Z" fill="${c}"/>`}return b}
function stadium(t){let b='';// 2600..5200
 b+=`<path d="M2600 820V360Q3900 60 5200 360V820Z" fill="${W}"/><path d="M2560 380Q3900 40 5240 380L5240 320Q3900-30 2560 320Z" fill="${E}"/>`+RC(2600,340,44,480,E)+RC(5156,340,44,480,E);
 b+=RC(2720,430,900,390,E2)+RC(2760,470,820,230,'#24584a');
 [2850,3050,3290,3490].forEach((x,i)=>{const a=Math.sin(t*1.6+i)*120;b+=`<path d="M${x} 430L${x-90+a} 740H${x+90+a}Z" fill="${Y}" opacity=".32"/>`});
 b+=RC(2700,740,960,80,R);b+=person(3170,740,1.35,R,false,1+.3*Math.sin(t*7))+G(RC(-4,-150,8,150,K)+`<circle cx="0" cy="-156" r="15" fill="${K}"/>`,3105,740);
 b+=person(2900,740,1.05,Y,false,.3)+person(3440,740,1.05,Y,false,.5);
 [[3760,700],[3740,760],[3720,820]].forEach(([x,y],i)=>{b+=RC(x,y-10,5140-x,820-y+10,['#2f6b5a','#245548',E][i]);});
 b+=crowd(3780,5130,690,t,20,R)+crowd(3750,5110,752,t+1,20,D)+crowd(3730,5130,820,t+2,20,E2);
 b+=RC(4080,420,620,130,R,14)+T(4390,512,92,'CONCERTS',W);
 return b}
function booth(t){let b=RC(5560,560,240,260,R)+RC(5590,620,180,110,E2)+person(5680,730,.62,Y,false,.4+.3*Math.sin(t*6))+RC(5575,728,210,18,W)+`<path d="M5530 570L5560 500H5800L5830 570Z" fill="${W}"/>`;
 for(let i=0;i<5;i++)b+=`<path d="M${5530+i*60} 570L${5560+i*48} 500h24L${5560+i*60} 570Z" fill="${R}"/>`;
 b+=RC(5575,425,210,66,E,10)+T(5680,473,44,'TICKETS',Y)+RC(5670,488,20,14,E);
 [5880,5960,6040].forEach((x,i)=>b+=person(x,820,.72,[E,R,E2][i],false,0,[S,'#8a5a3a','#c98d5e'][i]));return b}
// grid of 100 coins; keep k
function grid(x,y,g,t,t0,t1,k){let b=G(RC(-g*5.4,-g*5.4,g*10.8,g*10.8,E,g*.4),x,y-g*4.5,back(P(t,t0-.15,.35)));for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),a=back(P(t,t0+(c+r)*.03,.3));if(a<=0)continue;const kept=i>=100-k,q=t-t1-rnd(i)*.45;let X=x+(c-4.5)*g,Yy=y+(r-9)*g,o=1;if(!kept&&q>0){X+=(rnd(i+7)-.5)*g*12*q;Yy-=q*q*g*26;o=1-cl(q*1.3)}if(o>0)b+=G(coin(0,0,g*.44,o),X,Yy,a)}return b}
function vault(x,w,h,t,t0,lab,sub){const op=io(P(t,t0,.6));if(op<=0)return'';let b=RC(x-w/2-14,818,w+28,(h+14)*op,K,8)+RC(x-w/2,818,w,h*op,'#24584a');const f=io(P(t,t0+.5,1.6))*h,rh=24;const n=Math.floor(h/rh);
 for(let i=0;i<n;i++){const yy=820+h-(i)*rh;if(820+h-yy>f)break;for(let j=0;j<4;j++)b+=flat(x-w/2+w*(j+.5)/4,yy,w/4-6,rh-3)}
 const o=P(t,t0+1.9,.3);return b+G(RC(-190,-74,380,164,W,16)+T(0,4,84,lab,R)+T(0,62,46,sub,E),x+w/2+215,820+h/2,back(o))}
const shop=(x,w,h,c,lab,ic,t,i)=>{const f=P(t,s(16)+1.0+i*.45,.4),sy=Math.max(.03,Math.abs(Math.cos(f*Math.PI)));return RC(x,820-h,w,h,c)+RC(x-20,820-h-24,w+40,30,E)+RC(x+w*.36,820-150,w*.28,150,E2)+RC(x+40,820-h+60,w-80,h-250>90?h-260:90,W,8)+ic+`<g transform="translate(${x+w/2} ${820-h-90}) scale(1 ${sy})">${RC(-w*.42,-66,w*.84,120,f<.5?R:E,12)}${T(0,24,82,f<.5?lab:'?',f<.5?W:Y)}</g>`};
function street(t){return shop(6700,560,520,'#e9ddb4','GYM',G(RC(-110,-8,220,16,K)+RC(-120,-50,28,100,R,6)+RC(92,-50,28,100,R,6)+RC(-150,-32,24,64,E,6)+RC(126,-32,24,64,E,6),6980,490),t,0)+shop(7420,560,430,'#dfe6cf','BURGERS',G(`<path d="M-80-6q0-52 80-52t80 52Z" fill="${D}"/>${RC(-86,-4,172,14,'#5e9c4a',6)}${RC(-80,12,160,18,'#5a2f1c',6)}${RC(-80,32,160,22,D,8)}`,7700,498),t,1)+shop(8140,620,600,'#e9ddb4','AIRLINE',G(`<path d="M-170 10q-10-26 20-26H90q60 0 90 30-20 18-70 18H-120q-40 0-50-22Z" fill="${M}"/><path d="M-20 4L-70 74h34L50 8ZM-150-14l-26-52h30l40 52Z" fill="${R}"/>`,8450,440),t,2)}
const tree=(x,h)=>`<path d="M${x} ${822-h}l${h*.2} ${h*.38}h-${h*.09}l${h*.17} ${h*.34}h-${h*.1}l${h*.12} ${h*.28}H${x-h*.3}l${h*.12}-${h*.28}h-${h*.1}l${h*.17}-${h*.34}h-${h*.09}Z" fill="${E}"/>`;
const cloud=(x,y,k)=>G(`<path d="M-120 0a40 40 0 0 1 30-66 66 66 0 0 1 120-14 52 52 0 0 1 84 80Z" fill="#ffd35a"/>`,x,y,k);
// camera: time, cx, cy, width
const C=[[0,1130,530,1500],[s(1)-.1,1130,530,1500],[s(2),1090,520,1560],[s(2)+1.2,880,500,1920],[s(4)+3.4,880,500,1920],[s(5)+.3,1330,530,1250],[s(6)+2.1,1330,530,1250],[s(6)+3.2,1190,530,1420],[s(7),1190,530,1420],[s(8),1160,440,1900],[e(8)+.9,1160,440,1900],[s(9)+2.2,1700,200,3500],[s(10)+2.3,3900,236,3300],[s(12)+2.4,3900,236,3250],[s(13)+1.6,5720,600,1300],[e(13),5720,600,1250],[s(14)+.7,5720,430,1900],[e(14)+.3,5720,430,1900],[s(15)+1.4,5350,950,3000],[e(15)+.5,5350,950,2960],[s(16)+1.1,7730,500,2700],[TL.dur,7730,500,2500]];
function cam(t){let i=0;while(i<C.length-2&&t>C[i+1][0])i++;const a=C[i],b=C[i+1],q=io(P(t,a[0],b[0]-a[0]));const w=Math.exp(lp(Math.log(a[3]),Math.log(b[3]),q));return[lp(a[1],b[1],q),lp(a[2],b[2],q),w]}
function caption(t){let i=L.findIndex((l,j)=>t>=l.s-.08&&t<(L[j+1]?Math.min(L[j+1].s-.08,l.e+.6):l.e+1));if(i<0)return'';const l=L[i],ws=l.cap.split(' ');
 // chunks <= 7 words, broken at sentence ends
 let ch=[],c=[];ws.forEach((w,j)=>{c.push(j);if(/[.?!]$/.test(w)||(c.length>=5&&/,$/.test(w))||c.length>=8&&ws.length-j>3){ch.push(c);c=[]}});if(c.length)ch.push(c);
 const tot=ws.reduce((a,w)=>a+w.length+2.2+(/[.?,]$/.test(w)?4:0)+(/\d/.test(w)?6:0),0);let acc=0;const st=ws.map(w=>{const r=l.s+acc/tot*(l.e-l.s);acc+=w.length+2.2+(/[.?,]$/.test(w)?4:0)+(/\d/.test(w)?6:0);return r});
 let k=ch.length-1;while(k>0&&t<st[ch[k][0]]-.05)k--;const g=ch[k],txt=g.map(j=>`<tspan fill="${t>=st[j]-.03&&(j==ws.length-1||t<st[j+1]-.03)?Y:W}">${ws[j]}</tspan>`).join(' ');
 const w=g.map(j=>ws[j]).join(' ').length*27+90;return RC(960-w/2,920,w,92,K,16)+`<text x="960" y="983" font-size="54" font-weight="700" text-anchor="middle" xml:space="preserve">${txt}</text>`}
function foot(t){const f=t>s(3)&&t<e(8)?'Cinemark, 2025. Film costs include advertising. Snack cost is supplies only.':t>s(11)&&t<e(15)+.4?'Live Nation, 2025. Profit = adjusted operating income, before some costs.':'';return T(960,1052,25,f,'#c4d2c8','middle',500)}
window.draw=t=>{const[cx,cy,w]=cam(t),k=1920/w;let b='';
 b+=[[300,150,1],[1900,120,1.3],[2500,-200,2],[3300,-650,2.4],[4700,-500,2.2],[5500,-300,2],[6300,-250,2.4],[7300,-200,2],[8700,-350,2.4]].map(([x,y,z],i)=>cloud(x+t*6,y,z)).join('');
 b+=RC(-3000,818,14000,3000,E)+RC(-3000,1200,14000,2600,E2);
 b+=[[-150,260],[420,190],[1900,300],[2050,220],[2330,340],[2470,240],[5330,300],[6250,260],[6420,340],[7345,220],[8060,250],[8900,330],[9050,240]].map(a=>tree(...a)).join('');
 if(cx-w/2<1900)b+=cinema(t)+trucks(t);
 b+=stadium(t)+booth(t)+street(t);
 if(t>s(12)-.3&&t<s(13)+1.4){b+=grid(3750,-60,60,t,s(12)-.2,s(12)+1.35,3);b+=G(T(0,0,170,'$3',R)+T(0,64,50,'kept from every $100',E,'middle',700),4480,-330,back(P(t,s(12)+2.0,.4)))}
 if(t>s(14)-.2&&t<s(15)+.9){const o=1-P(t,s(15)+.3,.5);b+=`<g opacity="${o}">`+grid(5680,370,40,t,s(14)-.1,s(14)+1.4,37)+G(T(30,0,140,'$37',R)+T(30,54,38,'kept from every $100',E,'middle',700),6080,190,back(P(t,s(14)+2.3,.4)))+'</g>'}
 if(t>s(15)&&t<s(16)+1.2)b+=vault(4640,420,412,t,s(15)+.7,'$687M','from concerts')+vault(5680,420,660,t,s(15)+1.0,'$1.1B','from tickets');
 if(t>s(11)+3&&t<s(12)+.0)b+=G(T(0,0,190,'$20.9 billion',E)+T(0,72,60,'from concerts in 2025',E,'middle',700),3900,-120,back(P(t,s(11)+3.1,.4)));
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" font-family="NP"><rect width="1920" height="1080" fill="${Y}"/><g transform="translate(960 540) scale(${k}) translate(${-cx} ${-cy})">${b}</g>${caption(t)}${foot(t)}</svg>`};

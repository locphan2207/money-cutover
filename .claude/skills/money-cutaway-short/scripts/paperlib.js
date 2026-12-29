// Money Cutaway paper toolkit. Loaded before every shorts/<name>/scene.js. See references/toolkit.md
const C={bg:'#f59ab0',b2:'#ee7f9b',b3:'#d9617f',pl:'#3a1850',p2:'#5b2a78',tm:'#f04a2a',td:'#c5301a',mt:'#8fd6c2',gd:'#ffc52e',g2:'#ffb013',wh:'#fff9f5'};
const L=TL.lines,at=i=>{if(typeof i!='string')return L[i];const l=L.find(l=>l.id==i);if(!l)throw Error('no line called '+i);return l},s=i=>at(i).s,e=i=>at(i).e;
const cl=x=>Math.max(0,Math.min(1,x)),P=(t,a,d)=>cl((t-a)/d),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3);
const back=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2),lp=(a,b,x)=>a+(b-a)*x;
const rnd=i=>{let v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};let sd=1;const jt=a=>(rnd(sd++)-.5)*2*a,S=n=>{sd=n*97};
const poly=(p,c,f='sh')=>`<polygon points="${p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="${c}" ${f?`filter="url(#${f})"`:''}/>`;
const cr=(x,y,w,h,c,j=6,f='sh')=>{let p=[];const g=(x1,y1,x2,y2)=>{const n=Math.max(1,Math.round(Math.hypot(x2-x1,y2-y1)/170));for(let i=0;i<n;i++)p.push([lp(x1,x2,i/n)+jt(j),lp(y1,y2,i/n)+jt(j)])};g(x,y,x+w,y);g(x+w,y,x+w,y+h);g(x+w,y+h,x,y+h);g(x,y+h,x,y);return poly(p,c,f)};
const blob=(x,y,r,c,f='s2')=>{let p=[];for(let i=0;i<9;i++){const a=i/9*6.283,R=r*(.82+rnd(sd++)*.36);p.push([x+Math.cos(a)*R,y+Math.sin(a)*R])}return poly(p,c,f)};
const T=(x,y,z,l,c,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}">${l}</text>`;
const G=(b,x=0,y=0,k=1,r=0,ky=k)=>k<=0?'':`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${k} ${ky})">${b}</g>`;
const hill=(y,c,a,k)=>{let p=[[-40,1980],[-40,y]];for(let x=0;x<=1140;x+=60)p.push([x,y+Math.sin(x/190+k)*a+jt(6)]);p.push([1140,1980]);return poly(p,c)};
const pop=(r,i)=>{S(500+i);return blob(0,0,r,i%4?C.wh:'#ffe6a3')};
const tagW={},tag=(l,x,y,k,w,sz,c=C.pl,tc=C.gd)=>{if(k<=0)return'';const n=tagW[l+sz]??(mx.font=`${sz}px "Bagel Fat One"`,tagW[l+sz]=mx.measureText(l).width+sz*.7);w=Math.max(w,n);S(l.length*7+3);return G(cr(-w/2,-sz*.72,w,sz*1.3,c,4,'s2')+T(0,sz*.36,sz,l,tc),x,y,k)};
// The channel name. MONEY is cut in two, centred on 0,0, and the cut rises to the right.
const wmMoney=(ink=C.wh)=>{const z=[[-740,37],[-390,22],[-140,-3],[160,-25],[460,-48],[740,-73]],d=u=>`M${u?'-740 -500H740':'-740 500H740'}L${z.slice().reverse().map(p=>p.join(' ')).join('L')}Z`,m=T(0,87,255,'MONEY',ink);
 return [[1,26,-16],[0,-14,14]].map(([u,x,y])=>`<clipPath id="z${u}"><path d="${d(u)}"/></clipPath><g filter="url(#sh)"><g transform="translate(${x} ${y})"><g clip-path="url(#z${u})">${m}</g></g></g>`).join('')};
const wmCut=()=>{S(21);return cr(-372,-98,744,192,C.tm,8)+T(0,50,150,'CUTAWAY',C.gd)};
// The end card that lands on the closed building in every short. start = when it lands.
const nameCard=(t,start,x=540,y=835)=>{const k=back(P(t,start,.4));if(k<=0)return'';S(33);return G(cr(-385,-225,770,450,C.wh,9)+G(wmMoney(C.pl),0,-82,.7)+G(wmCut(),0,112,.7,-3),x,y,k,-2)};
const DEFS=`<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="3" dy="9" stdDeviation="6" flood-color="#2a0f3a" flood-opacity=".38"/></filter><filter id="s2" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="1" dy="4" stdDeviation="2" flood-color="#2a0f3a" flood-opacity=".4"/></filter><pattern id="grp" width="1080" height="1920" patternUnits="userSpaceOnUse"><image href="GRAIN" width="1080" height="1920" opacity=".2"/></pattern></defs>`;
const mx=document.createElement('canvas').getContext('2d');
function caption(t){let i=L.findIndex((l,j)=>t>=l.s-.07&&t<(L[j+1]?Math.min(L[j+1].s-.07,l.e+.5):l.e+1.3));if(i<0)return'';const l=L[i],ws=l.cap.split(' '),big=i==0,z=big?86:62;mx.font=`${z}px "Bagel Fat One"`;
 const wt=ws.map(w=>w.replace(/[^\w$]/g,'').length+2.2+(/[.?,]$/.test(w)?4:0)+(/\d/.test(w)?5:0)),tot=wt.reduce((a,b)=>a+b);let acc=0;const st=wt.map(w=>{const r=l.s+acc/tot*(l.e-l.s);acc+=w;return r});
 let ch,c=[];const wid=c=>mx.measureText(c.map(j=>ws[j]).join(' ')).width,ph=[];ws.forEach((w,j)=>{c.push(j);if(/[.?!,]$/.test(w)){ph.push(c);c=[]}});if(c.length)ph.push(c);
 for(const mw of big?[640,760,880]:[800]){ch=[];for(const p of ph){let best=[p];for(let n=1;n<=4;n++){const go=(st,n)=>{if(n==1)return[[p.slice(st)]];let r=[];for(let q=st+1;q<=p.length-n+1;q++)for(const z of go(q,n-1))r.push([p.slice(st,q),...z]);return r};const ok=go(0,n).filter(o=>o.length==n&&o.every(g=>g.length&&wid(g)<=mw));if(ok.length){const sc=o=>Math.max(...o.map(wid))-Math.min(...o.map(wid));best=ok.sort((a,b)=>sc(a)-sc(b))[0];break}}ch.push(...best)}if(ch.length<4)break}
 let k=ch.length-1;while(k>0&&t<st[ch[k][0]]-.04)k--;const lines=big?ch:[ch[k]];
 return lines.map((g,n)=>{const w=wid(g)+70;S(200+i*9+(big?n:k));const y=big?1322+n*108:1445,sp=g.map(j=>`<tspan fill="${t>=st[j]-.03&&(j==ws.length-1||t<st[j+1]-.03)?C.gd:C.wh}">${ws[j]}</tspan>`).join(' ');return cr(540-w/2,y-z*.62,w,z*1.24,C.pl,4,'s2')+`<text x="540" y="${y+z*.33}" font-size="${z}" text-anchor="middle">${sp}</text>`}).join('')}

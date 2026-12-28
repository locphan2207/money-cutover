// Profile pictures. Run from the repo root: node brand/logo.js   (after setup.sh)
const {chromium}=require('playwright'),fs=require('fs'),K='.claude/skills/money-cutaway-short/',b64=f=>fs.readFileSync(f).toString('base64');
const page=()=>{
 const disc=(cx,cy,r,c,n,w,f='sh',a0=0,a1=6.2832)=>{const p=[];for(let i=0;i<(a1-a0>6.28?n:n+1);i++){const a=a0+(a1-a0)*i/n;p.push([cx+Math.cos(a)*(r+jt(w)),cy+Math.sin(a)*(r+jt(w))])}return poly(p,c,f)};
 const sc=(op,bl,hd,k)=>`<g transform="scale(${k})">`+[-1,1].map(d=>`<g transform="rotate(${d*op})">${poly([[-13*d,4],[19*d,-20],[6*d,-215],[-8*d,-170]],bl)}${poly([[-10*d,-8],[16*d,-10],[-28*d,92],[-54*d,80]],hd,'s2')}<circle cx="${-58*d}" cy="128" r="46" fill="none" stroke="${hd}" stroke-width="30" filter="url(#s2)"/></g>`).join('')+`<circle r="13" fill="${C.gd}"/></g>`;
 const wrap=(bg,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" font-family="Bagel Fat One">${DEFS}<rect width="1080" height="1080" fill="${bg}"/>${b}<rect width="1080" height="1080" fill="url(#grp)"/></svg>`;
 const coin=(cx,cy,r)=>{S(4);return disc(cx,cy,r,C.g2,26,7)+disc(cx,cy,r*.86,C.gd,24,6,'s2')};
 return {
 // A: one slice of a coin lifted out, deeper paper layers under it
 a:()=>{const R=405,H=Math.PI/2,sl=(r,c,f,sd,w)=>{S(sd);const p=[[0,0]];for(let i=0;i<=7;i++){const a=-H+H*i/7;p.push([Math.cos(a)*(r+(i&&i<7?jt(w):0)),Math.sin(a)*(r+(i&&i<7?jt(w):0))])}return poly(p,c,f)};
  const rest=(r,c,f,sd)=>{S(sd);const p=[[0,0]];for(let i=0;i<=20;i++){const a=3*H*i/20;p.push([Math.cos(a)*(r+jt(5)),Math.sin(a)*(r+jt(5))])}return poly(p,c,f)};
  const cx=515,cy=565,D=T(0,178,500,'$',C.pl);
  return wrap(C.bg,(S(2),disc(540,545,520,C.b2,20,14))+G(sl(R,C.pl,'s2',21,5)+sl(R*.8,C.tm,'s2',22,5)+sl(R*.57,C.mt,'s2',23,5)+sl(R*.32,C.wh,'s2',24,4),cx,cy)
  +`<clipPath id="k1"><path d="M0 0H600V600H-600V-600H0Z"/></clipPath><clipPath id="k2"><path d="M0 0V-600H600V0Z"/></clipPath>`
  +`<g transform="translate(${cx} ${cy})">${rest(R,C.g2,'sh',25)}${rest(R*.85,C.gd,'s2',26)}<g clip-path="url(#k1)">${D}</g></g><g transform="translate(${cx+88} ${cy-88}) rotate(7)">${sl(R,C.g2,'sh',27,5)}${sl(R*.85,C.gd,'s2',28,5)}<g clip-path="url(#k2)">${D}</g></g>`)},
 // B: scissors cutting a coin
 b:()=>{let b=(S(2),disc(540,560,520,C.b2,20,14))+(S(9),disc(540,510,350,C.tm,22,6));const half=d=>{S(30);const z=[];for(let i=0;i<=8;i++)z.push([(i%2?14:-14),-390+i*97.5]);const rim=(r,c,f)=>{const p=[];for(let i=0;i<=14;i++){const a=-1.5708+Math.PI*i/14;p.push([d*Math.cos(a)*(r+jt(5)),Math.sin(a)*(r+jt(5))])}return poly([...p,...z.slice().reverse().map(q=>[q[0],q[1]*r/390])],c,f)};return rim(390,C.g2,'sh')+rim(330,C.gd,'s2')};
  const id='h',h=(d,x,r)=>`<g transform="translate(${540+x} 560) rotate(${r} 0 -390)">${half(d)}<clipPath id="${id}${d}"><rect x="${d<0?-420:0}" y="-420" width="420" height="840"/></clipPath><g clip-path="url(#${id}${d})">${T(0,165,460,'$',C.pl)}</g></g>`;
  return wrap(C.bg,b+`<g transform="translate(0 -45)">${h(-1,-3,8)}${h(1,3,-8)}</g>`+G(sc(13,C.wh,C.pl,1.5),540,775))},
 // C: a building cut open, full of money
 c:()=>{let b=(S(2),disc(540,560,520,C.b2,20,14));S(5);b+=cr(250,300,580,560,C.pl,8);for(let c=0;c<3;c++){const n=[4,6,5][c];for(let i=0;i<n;i++){S(60+c*20+i);b+=cr(312+c*158+jt(7),800-i*62,142,60,i%2?C.gd:C.g2,4,'s2')}}
  const f=d=>{S(40);const z=[];for(let i=0;i<=10;i++)z.push([d*(i%2?-14:12),-300+i*60]);let q=poly([...z,[d*300,302],[d*306,0],[d*300,-304]],C.mt);S(44+d);return q+cr(d*165-70,-190,140,150,C.pl,5,'s2')+cr(d*165-70,40,140,150,C.pl,5,'s2')};
  b+=G(f(-1),292,590,1,-9)+G(f(1),788,590,1,9);S(3);return wrap(C.bg,b+G(cr(-150,-135,300,270,C.tm,9)+T(0,92,260,'$',C.wh),540,232,1,-4))}
 }};
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));
 const lib=fs.readFileSync(K+'scripts/paperlib.js','utf8').replace('GRAIN',()=>'data:image/png;base64,'+b64('.cache/grain.png'));
 const font=`<style>@font-face{font-family:'Bagel Fat One';src:url(data:font/woff2;base64,${b64(K+'assets/fonts/bagel-fat-one-latin-400-normal.woff2')})}*{margin:0}svg,img{display:block}</style>`;
 await p.setContent(`${font}<div id=x></div><script>const TL={lines:[]};${lib};window.L0=(${page})()</script>`);await p.evaluate(()=>document.fonts.load('20px "Bagel Fat One"'));
 const im={};for(const k of['a','b','c']){await p.evaluate(k=>{x.innerHTML=L0[k]()},k);await p.screenshot({path:`brand/profile-${k}.png`});im[k]='data:image/png;base64,'+b64(`brand/profile-${k}.png`)}
 const q=await br.newPage({viewport:{width:1500,height:1010}});const c=(k,s)=>`<img src="${im[k]}" style="width:${s}px;height:${s}px;border-radius:50%">`;
 await q.setContent(`${font}<body style="background:#fff;font-family:'Bagel Fat One'"><div style="display:flex">${['a','b','c'].map((k,i)=>`<div style="width:500px;display:flex;flex-direction:column;align-items:center"><div style="font-size:44px;color:#3a1850;padding:24px 0 20px">${i+1}. ${['The Slice','Snip','Open Building'][i]}</div>${c(k,420)}${['#fff','#111'].map(g=>`<div style="background:${g};width:500px;height:215px;display:flex;align-items:center;justify-content:center;gap:42px">${c(k,150)}${c(k,80)}${c(k,40)}</div>`).join('')}</div>`).join('')}</div></body>`);
 await q.screenshot({path:'brand/options.png'});await br.close()})()

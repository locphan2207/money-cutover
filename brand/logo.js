// Draws the brand files. Run from the repo root: node brand/logo.js
//   profile.png   1080x1080   profile picture ("Layers")
//   wordmark.png  transparent name ("Cut Wordmark")
//   wordmark-dark.png  the same, for light backgrounds
//   banner.png    2560x1440   YouTube banner; words stay inside the 1546x423 middle that every device shows
const {chromium}=require('playwright'),fs=require('fs'),K='.claude/skills/money-cutaway-short/',b64=f=>fs.readFileSync(f).toString('base64');
const page=()=>{
 const wrap=(w,h,bg,b,grain=1)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" font-family="Bagel Fat One">${DEFS}${bg?`<rect width="${w}" height="${h}" fill="${bg}"/>`:''}${b}${grain?`<rect width="${w}" height="${h}" fill="url(#grp)"/>`:''}</svg>`;
 const disc=(cx,cy,r,c,n,w,f)=>{const p=[];for(let i=0;i<n;i++){const a=i/n*6.2832;p.push([cx+Math.cos(a)*(r+jt(w)),cy+Math.sin(a)*(r+jt(w))])}return poly(p,c,f)};
 const RINGS=[C.b3,C.tm,C.gd,C.mt,C.pl];
 const profile=()=>{let b='';[470,405,335,268,205].forEach((r,i)=>{S(30+i);const p=[];for(let k=0;k<26;k++){const a=k/26*6.283,q=r+(k%2?13:-13);p.push([540+i*9+Math.cos(a)*(q+jt(6)),540+i*12+Math.sin(a)*(q+jt(6))])}b+=poly(p,RINGS[i])});
  S(39);return wrap(1080,1080,C.bg,b+disc(588,600,138,C.g2,20,3,'s2')+disc(588,600,113,C.gd,18,3,'')+T(588,658,166,'$',C.pl))};
 // MONEY cut in two, centred on 0,0. The cut rises to the right.
 const money=(ink=C.wh)=>{const z=[[-740,37],[-390,22],[-140,-3],[160,-25],[460,-48],[740,-73]],d=(up)=>`M${up?'-740 -500H740':'-740 500H740'}L${z.slice().reverse().map(p=>p.join(' ')).join('L')}Z`,m=T(0,87,255,'MONEY',ink);
  return [[1,26,-16],[0,-14,14]].map(([u,x,y])=>`<clipPath id="z${u}"><path d="${d(u)}"/></clipPath><g filter="url(#sh)"><g transform="translate(${x} ${y})"><g clip-path="url(#z${u})">${m}</g></g></g>`).join('')};
 const cut=()=>{S(21);return cr(-372,-98,744,192,C.tm,8)+T(0,50,150,'CUTAWAY',C.gd)};
 const banner=()=>{let b='';RINGS.forEach((c,i)=>{S(60+i);const X=95+i*92,Y=70+i*92,p=[],e=(x1,y1,x2,y2,n)=>{for(let k=0;k<n;k++){const u=k/n,o=k%2?15:-15,h=y1==y2;p.push([lp(x1,x2,u)+(h?0:o)+jt(7),lp(y1,y2,u)+(h?o:0)+jt(7)])}};
   e(X,Y,2560-X,Y,24);e(2560-X,Y,2560-X,1440-Y,14);e(2560-X,1440-Y,X,1440-Y,24);e(X,1440-Y,X,Y,14);b+=poly(p,c)});
  return wrap(2560,1440,C.bg,b+G(money(),925,672,.8)+G(cut(),1680,672,.84,-3)+T(1280,862,62,'See where the money really goes.',C.bg))};
 return {profile:[1080,1080,profile],wordmark:[1000,620,()=>wrap(1000,620,'',G(money(),500,200)+G(cut(),500,440,1,-4),0)],'wordmark-dark':[1000,620,()=>wrap(1000,620,'',G(money(C.pl),500,200)+G(cut(),500,440,1,-4),0)],banner:[2560,1440,banner]}};
(async()=>{const br=await chromium.launch(),p=await br.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});
 const lib=fs.readFileSync(K+'scripts/paperlib.js','utf8').replace('GRAIN',()=>'data:image/png;base64,'+b64('.cache/grain.png'));
 await p.setContent(`<style>@font-face{font-family:'Bagel Fat One';src:url(data:font/woff2;base64,${b64(K+'assets/fonts/bagel-fat-one-latin-400-normal.woff2')})}*{margin:0}html,body{background:transparent}svg{display:block}</style><div id=x></div><script>const TL={lines:[]};${lib};window.LG=(${page})()</script>`);await p.evaluate(()=>document.fonts.load('20px "Bagel Fat One"'));
 for(const k of['profile','wordmark','wordmark-dark','banner']){const [w,h]=await p.evaluate(k=>LG[k].slice(0,2),k);await p.setViewportSize({width:w,height:h});await p.evaluate(k=>{x.innerHTML=LG[k][2]()},k);await p.screenshot({path:`brand/${k}.png`,omitBackground:k.startsWith('wordmark')})}
 await br.close()})();

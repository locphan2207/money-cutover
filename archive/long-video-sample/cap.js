const {chromium}=require('playwright'),fs=require('fs');const [,,mode,a,b]=process.argv;
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1920,height:1080}});
const f=fs.readFileSync('package/files/national-park-latin-wght-normal.woff2').toString('base64');
p.on('pageerror',e=>console.log('ERR',e.message));
await p.setContent(`<style>@font-face{font-family:NP;src:url(data:font/woff2;base64,${f});font-weight:200 800}*{margin:0}svg{display:block}</style><b style="font-family:NP">a</b><div id=x></div><script>const TL=${fs.readFileSync('t.json')};${fs.readFileSync('scene.js')}</script>`);
await p.evaluate(()=>document.fonts.ready.then(()=>document.querySelector('b').remove()));
const list=mode=='still'?a.split(',').map(Number):Array.from({length:b-a},(_,i)=>(+a+i)/30);
for(let i=0;i<list.length;i++){await p.evaluate(t=>{document.getElementById('x').innerHTML=draw(t)},list[i]);await p.screenshot({path:mode=='still'?`st_${String(i).padStart(2,'0')}.jpg`:`fr/${String(+a+i).padStart(5,'0')}.jpg`,type:'jpeg',quality:mode=='still'?70:94})}
await br.close()})()

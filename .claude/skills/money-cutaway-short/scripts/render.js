// Draw a short. Run from the repo root:
//   node render.js shorts/<name> stills [t1,t2,...]   -> build/<name>/stills.jpg (contact sheet) + stills/NN.jpg
//   node render.js shorts/<name> video                -> build/<name>/<name>.mp4 (needs mix.wav)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn,execFileSync}=require('child_process');
const [,,ep,mode,a,b]=process.argv,name=path.basename(ep),B=path.join('build',name),A=path.join(__dirname,'../assets/fonts'),GR='.cache/grain.png',FPS=15;
const b64=f=>fs.readFileSync(f).toString('base64'),ff=(...x)=>execFileSync('ffmpeg',['-y','-loglevel','error',...x],{stdio:'inherit'});
const clean=d=>{fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true})};
async function grain(br){if(fs.existsSync(GR))return;const p=await br.newPage({viewport:{width:1080,height:1920}});
 await p.setContent(`<style>*{margin:0}body{background:transparent}</style><svg width="1080" height="1920"><filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .2 0 0 0 0 .1 0 0 0 0 .2 0 0 0 1.1 -.5"/></filter><rect width="1080" height="1920" filter="url(#g)"/></svg>`);
 fs.mkdirSync('.cache',{recursive:true});await p.screenshot({path:GR,omitBackground:true});await p.close()}
async function shoot(times,file,q){const br=await chromium.launch();let bad=0;try{await grain(br);const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{bad++;console.error('PAGE ERROR',e.message)});
 const code=[path.join(__dirname,'paperlib.js'),path.join(__dirname,'props.js'),path.join(ep,'scene.js')].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace('GRAIN',()=>'data:image/png;base64,'+b64(GR));
 await p.setContent(`<style>@font-face{font-family:'Bagel Fat One';src:url(data:font/woff2;base64,${b64(A+'/bagel-fat-one-latin-400-normal.woff2')})}@font-face{font-family:NP;src:url(data:font/woff2;base64,${b64(A+'/national-park-latin-wght-normal.woff2')});font-weight:200 800}*{margin:0}svg{display:block}</style><div id=x></div><script>const TL=${fs.readFileSync(B+'/timing.json')};${code}</script>`);
 await p.evaluate(()=>Promise.all([document.fonts.load('20px "Bagel Fat One"'),document.fonts.load('600 20px NP')]));
 for(let i=0;i<times.length;i++){await p.evaluate(t=>{document.getElementById('x').innerHTML=draw(t)},times[i]);await p.screenshot({path:file(i),type:'jpeg',quality:q})}}finally{await br.close()}if(bad)throw Error(bad+' page error(s)')}
const pad=(i,n)=>String(i).padStart(n,'0');
(async()=>{const TL=JSON.parse(fs.readFileSync(B+'/timing.json')),N=Math.ceil(TL.dur*FPS);
if(mode=='stills'){const d=B+'/stills';clean(d);const ts=a?a.split(',').map(Number):TL.lines.flatMap(l=>[l.s+.35*(l.e-l.s),l.e-.05]);
 await shoot(ts,i=>`${d}/${pad(i,2)}.jpg`,80);ff('-i',d+'/%02d.jpg','-frames:v','1','-vf',`scale=340:-1,tile=6x${Math.ceil(ts.length/6)}`,B+'/stills.jpg');console.log(B+'/stills.jpg  times:',ts.map(t=>t.toFixed(2)).join(' '))}
else if(mode=='part')await shoot(Array.from({length:b-a},(_,i)=>(+a+i)/FPS),i=>`${B}/frames/${pad(+a+i,5)}.jpg`,94);
else if(mode=='video'){const W=4;clean(B+'/frames');
 await Promise.all([...Array(W)].map((_,i)=>new Promise((ok,no)=>spawn(process.execPath,[__filename,ep,'part',Math.floor(N*i/W),Math.floor(N*(i+1)/W)],{stdio:'inherit'}).on('exit',c=>c?no(Error('frames failed')):ok()))));
 const o=`${B}/${name}.mp4`; // must stay under the Drive connector's ~7.5 MB limit
 const enc=(...v)=>['-framerate',''+FPS,'-i',B+'/frames/%05d.jpg','-i',B+'/mix.wav','-af','loudnorm=I=-14:TP=-1.5','-ar','48000','-r','30','-c:v','libx264','-preset','slow',...v,'-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart'];
 ff(...enc('-crf','19','-maxrate','4000k','-bufsize','8000k'),o);
 // longer videos: a second copy that fits, with the bits spread over the whole video by a first pass
 if(fs.statSync(o).size>7.3e6){const r=Math.floor(7.1e6*8/TL.dur/1000-132)+'k',l=B+'/pass';fs.renameSync(o,`${B}/${name}-full.mp4`);ff(...enc('-b:v',r,'-pass','1','-passlogfile',l),'-f','null','/dev/null');ff(...enc('-b:v',r,'-pass','2','-passlogfile',l),o)}
 ff('-i',o,'-vf',`fps=${24/TL.dur},scale=255:-1,tile=8x3`,'-frames:v','1',B+'/video-check.jpg');
 console.log(o,(fs.statSync(o).size/1e6).toFixed(1)+' MB');execFileSync('ffprobe',['-v','error','-show_entries','format=duration:stream=codec_name,width,height','-of','csv',o],{stdio:'inherit'})}
else throw Error('mode must be stills or video')})().catch(e=>{console.error(e.message);process.exit(1)});

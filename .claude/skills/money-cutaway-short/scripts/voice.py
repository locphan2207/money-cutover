"""Speak the script. Usage: python3 voice.py shorts/<name>  ->  build/<name>/voice.wav + timing.json"""
import json,os,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
EP=sys.argv[1].rstrip('/');B=os.path.join('build',os.path.basename(EP));os.makedirs(B,exist_ok=True)
k=Kokoro('.cache/kokoro-v1.0.onnx','.cache/voices-v1.0.bin')
sr=24000;t=.15;out=[np.zeros(int(.15*sr))];meta=[]
for l in json.load(open(EP+'/script.json')):
    a,_=k.create(l['say'],voice='af_heart',speed=1.08,lang='en-us')  # the channel's voice: keep it
    i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500]
    meta.append(dict(id=l.get('id'),s=round(t,3),e=round(t+len(a)/sr,3),cap=l['cap']))
    out+=[a,np.zeros(int(l['gap']*sr))];t+=(len(a)+int(l['gap']*sr))/sr
sf.write(B+'/voice.wav',np.concatenate(out),sr);json.dump(dict(dur=t,lines=meta),open(B+'/timing.json','w'))
print(f'{t:.1f}s total');[print(i,m['id'],m['s'],m['e'],m['cap']) for i,m in enumerate(meta)]

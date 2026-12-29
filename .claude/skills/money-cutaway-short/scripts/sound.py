"""Build voice + music + effects. Usage: python3 sound.py shorts/<name>  ->  build/<name>/mix.wav"""
import json,sys,os,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,lfilter
EP=sys.argv[1].rstrip('/');B=os.path.join('build',os.path.basename(EP))
sr=48000;J=json.load(open(B+'/timing.json'));L=J['lines'];at=lambda i:next(l for l in L if l['id']==i) if isinstance(i,str) else L[i];s=lambda i:at(i)['s'];e=lambda i:at(i)['e'];W=lambda i,f:s(i)+(e(i)-s(i))*f;N=int(J['dur']*sr)
v,_=sf.read(B+'/voice.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v/=abs(v).max()
rg=np.random.default_rng(1);f=lambda m:440*2**((m-69)/12);tt=lambda d:np.arange(int(d*sr))/sr
def add(b,t,x,g):
    i=int(t*sr)
    if i<N: n=min(len(x),N-i); b[i:i+n]+=x[:n]*g
mar=lambda m,d=.5:(np.sin(2*np.pi*f(m)*tt(d))+.3*np.sin(2*np.pi*f(m)*4*tt(d))*np.exp(-30*tt(d)))*np.exp(-9*tt(d))
bas=lambda m:(np.sin(2*np.pi*f(m)*tt(.45))+.35*np.sin(4*np.pi*f(m)*tt(.45)))*np.exp(-6*tt(.45))*np.minimum(1,tt(.45)*200)
hp=lambda x,c:lfilter(*butter(2,c/(sr/2),'high'),x);bp=lambda x,a,b:lfilter(*butter(2,[a/(sr/2),b/(sr/2)],'band'),x)
shk=hp(rg.normal(size=int(.06*sr)),6000)*np.exp(-70*tt(.06))
x=np.zeros(N)
thud=np.sin(2*np.pi*(55*tt(.3)+3.5*(1-np.exp(-20*tt(.3)))))*np.exp(-13*tt(.3))
pop=lambda p:np.sin(2*np.pi*p*tt(.07)*(1+3*tt(.07)))*np.exp(-55*tt(.07))
def wh(d): n=int(d*sr);return bp(rg.normal(size=n),900,5000)*np.sin(np.pi*np.arange(n)/n)**2
def rip(d): n=int(d*sr);return hp(rg.normal(size=n),1800)*(.35+.65*(np.sin(2*np.pi*41*np.arange(n)/sr+3*np.sin(np.arange(n)/sr*17))>0))*np.linspace(.4,1,n)*np.minimum(1,np.linspace(12,0,n))
snip=lambda:np.concatenate([hp(rg.normal(size=int(.05*sr)),3500)*np.linspace(.2,.7,int(.05*sr)),hp(rg.normal(size=int(.04*sr)),5000)*np.exp(-90*tt(.04))*1.6])
pap=lambda:bp(rg.normal(size=int(.09*sr)),700,5000)*np.exp(-45*tt(.09))
eng=lambda d:bp(np.sign(np.sin(2*np.pi*(48*tt(d)+6*tt(d)**2))),60,420)*np.sin(np.pi*tt(d)/d)
land=lambda t,v=.5:(add(x,t,thud,v),add(x,t,pap(),v*.8))
def coins(t,n=6,gap=.1,v=.25):
    for i in range(n): add(x,t+i*gap,pop(480+(i%7)*45),v)
def scenes(*ts):  # one paper scene folds away and the next unfolds
    for t in ts: add(x,t-.25,wh(.5),.32);land(t+.25,.4)
cheer=lambda d:bp(rg.normal(size=int(d*sr)),500,2600)*(np.sin(np.pi*tt(d)/d)**.7)*(1+.3*np.sin(2*np.pi*5*tt(d)))
steps=lambda t,d=1,v=.12:[add(x,t+i*.07,pop(230+rg.random()*140),v) for i in range(int(d/.07))]
def tear(t): add(x,t,rip(.55),.55);add(x,t+.2,wh(.5),.35)
def gavel(t,v=.95): add(x,t,thud,v);add(x,t,pop(170),v*.7);add(x,t,pap(),.6);add(x,t+.24,thud,v*.4)
exec(open(EP+'/sound.py').read(),globals())  # defines stops() and sfx()
# the theme tune: the same in every short
m=np.zeros(N);bt=60/112;ch=[(41,[60,65,69,72]),(43,[62,67,71,74]),(45,[60,64,69,72]),(48,[60,64,67,72])];pat=[0,None,2,3,None,1,2,None]
stop=stops()
for k in range(int(J['dur']/(bt/2))):
    t=k*bt/2
    if t>J['dur']-1.3 or any(a<t<b for a,b in stop): continue
    r,n=ch[(k//8)%4];p=pat[k%8]
    if p is not None: add(m,t,mar(n[p]),.24)
    if k%8 in(0,3,6): add(m,t,bas(r),.42)
    add(m,t+(.025 if k%2 else 0),shk,.11 if k%4==2 else .05)
for n in[48,60,64,67,72]: add(m,J['dur']-1.1,mar(n,1.1),.22)
# the signature opening: hook thud, snips, rip
add(x,0,thud,.6);add(x,s(1)-.1,wh(.5),.35)
for i in range(5): add(x,s(1)+.1+i*.24,snip(),.22)
add(x,e(1)+.05,rip(.6),.2);add(x,e(1)+.2,wh(.8),.35)
sfx()
env=lfilter(np.ones(4800)/4800,1,(abs(v)>.02).astype(float));env=np.clip(np.roll(env,-2400)*2,0,1)
mix=v*.85+m*(.62-.34*env)+x*(.75-.2*env)
mix=np.tanh(mix*1.05);st=np.stack([mix,mix],1);sf.write(B+'/mix.wav',st*.95,sr)

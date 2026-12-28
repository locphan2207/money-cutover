import json,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,lfilter
sr=48000;J=json.load(open('t.json'));L=J['lines'];s=lambda i:L[i]['s'];N=int(J['dur']*sr)
v,_=sf.read('voice.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v/=abs(v).max()
rg=np.random.default_rng(1);f=lambda m:440*2**((m-69)/12);tt=lambda d:np.arange(int(d*sr))/sr
def add(b,t,x,g):
    i=int(t*sr)
    if i<N: n=min(len(x),N-i); b[i:i+n]+=x[:n]*g
mar=lambda m,d=.5:(np.sin(2*np.pi*f(m)*tt(d))+.3*np.sin(2*np.pi*f(m)*4*tt(d))*np.exp(-30*tt(d)))*np.exp(-9*tt(d))
bas=lambda m:(np.sin(2*np.pi*f(m)*tt(.45))+.35*np.sin(4*np.pi*f(m)*tt(.45)))*np.exp(-6*tt(.45))*np.minimum(1,tt(.45)*200)
hp=lambda x,c:lfilter(*butter(2,c/(sr/2),'high'),x);bp=lambda x,a,b:lfilter(*butter(2,[a/(sr/2),b/(sr/2)],'band'),x)
shk=hp(rg.normal(size=int(.06*sr)),6000)*np.exp(-70*tt(.06))
m=np.zeros(N);bt=60/104;ch=[(48,[60,64,67,71]),(45,[60,64,67,69]),(50,[60,65,69,72]),(43,[59,62,65,71])];pat=[0,2,1,3,None,2,1,None]
stop=[(s(3)-.3,s(3)+.05),(s(8)-.35,s(8)+1.0),(s(15)-.6,s(15)+.7)]
for k in range(int(J['dur']/(bt/2))):
    t=k*bt/2
    if t>J['dur']-1.6 or any(a<t<b for a,b in stop): continue
    r,n=ch[(k//8)%4]
    p=pat[k%8]
    if p is not None: add(m,t,mar(n[p]),.22)
    if k%8 in(0,3,6): add(m,t,bas(r-12 if r>45 else r),.42)
    if t>s(2): add(m,t+(.03 if k%2 else 0),shk,.10 if k%2 else .05)
for n in[48,60,64,67,72]: add(m,J['dur']-1.5,mar(n,1.4),.22)
x=np.zeros(N)
thud=np.sin(2*np.pi*(55*tt(.3)+35*(1-np.exp(-20*tt(.3)))/20*2))*np.exp(-13*tt(.3))
pop=lambda p:np.sin(2*np.pi*p*tt(.07)*(1+3*tt(.07)))*np.exp(-55*tt(.07))
def wh(d): n=int(d*sr);return bp(rg.normal(size=n),400,2200)*np.sin(np.pi*np.arange(n)/n)**2
ding=lambda p:(np.sin(2*np.pi*p*tt(.35))+.5*np.sin(2*np.pi*p*2.76*tt(.35)))*np.exp(-14*tt(.35))
eng=lambda d:bp(np.sign(np.sin(2*np.pi*(48*tt(d)+6*tt(d)**2))),60,420)*np.sin(np.pi*tt(d)/d)
add(x,s(0)+.85,thud,.8);add(x,s(1)+.9,thud,.8)
for i in range(9): add(x,s(1)+1.05+i*.06,pop(500+rg.random()*500),.3)
n=int(.4*sr);rip=hp(rg.normal(size=n),1800)*(np.sin(2*np.pi*38*np.arange(n)/sr)>0)*np.linspace(.4,1,n);add(x,s(3)+.1,rip,.13)
add(x,s(2)+.1,eng(1.4),.22);add(x,s(3)+1.6,eng(1.6),.28);add(x,s(4),eng(1.1),.18);add(x,s(4)+2.3,eng(1.4),.24)
add(x,s(3)+.6,wh(.9),.3);add(x,s(4)+1.3,wh(.8),.25)
for i in range(8): add(x,s(5)+.5+i*.09,ding(1200+i*70),.12)
for i in range(5): add(x,s(6)+3.1+i*.09,ding(1200+i*70),.10)
for i in range(3): add(x,s(6)+1.05+i*.42,pop(420+i*90),.4)
add(x,s(8)+.5,wh(.6),.45)
for i in range(40): add(x,s(8)+1.0+rg.random()**1.6*1.3,pop(400+rg.random()*700),.28)
add(x,s(9)+.1,wh(2.1),.35);add(x,s(10)+.1,wh(2),.3)
n=int(3*sr);cr=bp(rg.normal(size=n),500,2500)*np.sin(np.pi*np.arange(n)/n)*(1+.4*np.sin(2*np.pi*5*np.arange(n)/sr));add(x,s(10)+1.2,cr,.22)
for a,b,k in((12,1.35,97),(14,1.4,63)):
    for i in range(20): add(x,s(a)-.1+i*.027,ding(1000+i*30),.05)
    for i in range(26): add(x,s(a)+b+i*.03,ding(2100-i*40),.05)
add(x,s(12)+2.0,thud,.6);add(x,s(14)+2.3,thud,.8);add(x,s(13)-.2,wh(1.5),.3)
n=int(.9*sr);rum=lfilter(*butter(2,140/(sr/2)),rg.normal(size=n))*np.sin(np.pi*np.arange(n)/n);add(x,s(15)+.65,rum/abs(rum).max(),.6)
for i in range(34): add(x,s(15)+1.3+i*.048,ding(900+i*26),.07)
add(x,e:=s(16)-.1,wh(1.2),.35)
for i in range(3): add(x,s(16)+1.2+i*.45,pop(380+i*110),.45)
env=lfilter(np.ones(4800)/4800,1,(abs(v)>.02).astype(float));env=np.clip(np.roll(env,-2400)*2,0,1)
mix=v*.85+m*(.62-.34*env)+x*(.75-.2*env)
mix=np.tanh(mix*1.05);st=np.stack([mix,mix],1);sf.write('mix.wav',st*.95,sr)

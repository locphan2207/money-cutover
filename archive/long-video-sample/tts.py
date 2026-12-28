import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
L=[("You buy a ten dollar movie ticket.","You buy a $10 movie ticket.",.15),
("Then you buy ten dollars of popcorn. And you feel robbed.","Then you buy $10 of popcorn. And you feel robbed.",.45),
("But watch what happens to the ticket.","But watch what happens to the ticket.",.25),
("More than half of it leaves the building, to pay for the movie.","More than half of it leaves the building, to pay for the movie.",.7),
("Now the popcorn. About two dollars pays for the snacks.","Now the popcorn. About $2 pays for the snacks.",.35),
("The other eight stays right here.","The other $8 stays right here.",.5),
("It still has to cover staff, rent and the lights. But it's almost twice what the ticket left behind.","It still has to cover staff, rent and the lights. But it's almost twice what the ticket left behind.",.5),
("So maybe this isn't a movie theater that sells popcorn.","So maybe this isn't a movie theater that sells popcorn.",.25),
("Maybe it's a popcorn stand, that shows movies.","Maybe it's a popcorn stand that shows movies.",1.0),
("And once you see it, you'll see it everywhere.","And once you see it, you'll see it everywhere.",.5),
("Take a concert. Same trick. Much bigger building.","Take a concert. Same trick. Much bigger building.",.5),
("In twenty twenty-five, Live Nation's concerts brought in about twenty-one billion dollars.","In 2025, Live Nation’s concerts brought in about $21 billion.",.35),
("But out of every hundred dollars, it kept about three.","But out of every $100, it kept about $3.",.8),
("Now look at the little booth out front. The one selling the tickets.","Now look at the little booth out front. The one selling the tickets.",.35),
("Out of every hundred dollars there, it kept about thirty-seven.","Out of every $100 there, it kept about $37.",.7),
("So cut the ground open. The booth is about one seventh the size. And it made more profit than all those concerts.","So cut the ground open. The booth is about one seventh the size. And it made more profit than all those concerts.",1.0),
("So, what else is selling you one thing, and making its money on another?","So what else is selling you one thing, and making its money on another?",1.8)]
sr=24000;t=.5;out=[np.zeros(int(.5*sr))];meta=[]
for say,cap,gap in L:
    a,_=k.create(say,voice='af_heart',speed=1.04,lang='en-us')
    i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500]
    meta.append(dict(s=round(t,3),e=round(t+len(a)/sr,3),cap=cap));out+=[a,np.zeros(int(gap*sr))];t+=(len(a)+int(gap*sr))/sr
sf.write('voice.wav',np.concatenate(out),sr)
json.dump(dict(dur=t,lines=meta),open('t.json','w'))
print(t);[print(i,m['s'],m['e'],m['cap'][:45]) for i,m in enumerate(meta)]

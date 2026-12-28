# Timed to the script: s(i) and e(i) are the start and end of line i.
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(s(6)-.15,s(6)+1.5),(s(9)-.1,s(9)+1.15)]

def dig(t0,n):  # ground opens, coins stack up, label lands
    add(x,t0,bp(rg.normal(size=int(.6*sr)),50,300)*np.sin(np.pi*tt(.6)/.6),.8)
    for i in range(n): add(x,t0+.45+i*1.1/n,pop(300+i*18),.2);add(x,t0+.45+i*1.1/n,pap(),.14)
    add(x,t0+1.5,thud,.7);add(x,t0+1.5,pap(),.5)

def sfx():
    add(x,s(2)+.25,wh(.4),.3)
    for i in range(16): add(x,s(2)+.4+i*.025,pop(420+i*30),.14)
    for i in range(48): add(x,s(2)+2.25+i*.0225,pap(),.16)
    add(x,s(2)+3.4,thud,.7);add(x,s(2)+3.4,pap(),.5)
    for t0 in(s(3)+1.0,s(3)+3.0):
        add(x,t0,pap(),.5);add(x,t0,thud,.4)
        for j in range(4): add(x,t0+.75+j*.13,pop(620-j*50),.3)
    add(x,s(4),wh(1.0),.4);add(x,s(4)+1.35,thud,.7)
    for i in range(18): add(x,s(4)+1.8+i*.03,pop(400+i*35),.18)
    dig(s(5)+.1,36);dig(s(6)+.1,39);dig(s(7)+.1,25)
    add(x,s(8)-.2,wh(.9),.4)
    add(x,s(9)+.7,wh(.5),.45);add(x,s(9)+1.1,thud,.7)
    for i in range(38): add(x,s(9)+1.15+rg.random()**1.6*1.2,pop(400+rg.random()*700),.26)
    add(x,s(10)+.1,wh(.9),.35);add(x,s(10)+.9,thud,.6);add(x,s(10)+1.0,pap(),.6)

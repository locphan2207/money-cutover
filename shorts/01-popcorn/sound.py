# Timed to the script: s(i) and e(i) are the start and end of line i.
FL=s(7)+(e(7)-s(7))*.72
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(s(3)+1.4,s(3)+2.0),(FL-.35,FL+.4)]

def sfx():
    for t in(s(2)+1.0,s(2)+2.4): add(x,t,thud,.75);add(x,t,pap(),.4)
    add(x,s(3)+.6,eng(1.0),.18);add(x,s(3)+1.55,rip(.5),.24);add(x,s(3)+2.3,wh(.8),.35);add(x,s(3)+3.05,thud,.5);add(x,s(3)+3.3,eng(1.4),.28)
    add(x,s(4)+.15,eng(.9),.16);add(x,s(4)+1.65,wh(.7),.3);add(x,s(4)+2.3,thud,.4);add(x,s(4)+2.45,eng(1.2),.24)
    for t0,n in((s(4)-.35,5),(s(5)+.25,9)):
        for i in range(n): add(x,t0+.2+i*.09,pap(),.35);add(x,t0+.2+i*.09,pop(330+i*55),.3)
    for i in range(3): add(x,s(6)+1.05+i*.42,pap(),.5)
    add(x,s(7)+.4,pap(),.4);add(x,FL-.4,pap(),.5)
    add(x,FL-.05,wh(.5),.45);add(x,FL+.35,thud,.6)
    for i in range(42): add(x,FL+.4+rg.random()**1.6*1.2,pop(400+rg.random()*700),.28)
    add(x,s(8)+.1,wh(.9),.35);add(x,s(8)+.9,thud,.6);add(x,s(8)+1.0,pap(),.6)

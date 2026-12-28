# Timed to the script: s(i) and e(i) are the start and end of line i.
W=lambda i,f:s(i)+(e(i)-s(i))*f
FL=W(7,.86)
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(s(3)+.25,s(3)+.8),(FL-.35,FL+.4)]

def sfx():
    for t in(s(2)+.7,W(5,.8)+.25): add(x,t,thud,.75);add(x,t,pap(),.4)
    add(x,s(3)-.45,eng(.9),.16);add(x,s(3)+.35,rip(.5),.24);add(x,s(3)+1.1,wh(.8),.35);add(x,s(3)+1.8,thud,.5);add(x,s(3)+2.0,eng(1.4),.28)
    for f in(.62,.76,.9): add(x,W(4,f)+.05,pap(),.5)
    q=W(6,.42);add(x,s(6)-.25,eng(.9),.16);add(x,q+.1,wh(.7),.3);add(x,q+.75,thud,.4);add(x,q+.95,eng(1.2),.24)
    for t0,n in((s(4)-.1,5),(W(6,.7),9)):
        for i in range(n): add(x,t0+.2+i*.09,pap(),.35);add(x,t0+.2+i*.09,pop(330+i*55),.3)
    for i in range(3):
        for n in range(4): add(x,s(7)+.9+i*.45+n*.07,pop(480+i*120+n*40),.3)
        add(x,s(7)+1.05+i*.45,pap(),.5)
    add(x,FL-.05,wh(.5),.45);add(x,FL+.35,thud,.6)
    for i in range(42): add(x,FL+.4+rg.random()**1.6*1.2,pop(400+rg.random()*700),.28)
    add(x,s(8)+.1,wh(.9),.35);add(x,s(8)+.9,thud,.6);add(x,s(8)+1.0,pap(),.6)

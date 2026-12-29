# Timed to the script: s(i) and e(i) are the start and end of line i.
W=lambda i,f:s(i)+(e(i)-s(i))*f
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(W(3,.62)-.1,W(3,.62)+.7),(W(5,.5)-.15,W(5,.5)+1.2)]

def sfx():
    add(x,s(2)-.35,wh(.4),.3)
    for i in range(16): add(x,s(2)-.15+i*.025,pop(420+i*30),.14)
    for i in range(38): add(x,W(2,.35)+.05+i*.02,pap(),.16)
    a=W(2,.35)+.8;add(x,a,thud,.6);add(x,a,pap(),.5)
    f=W(3,.62);add(x,f,wh(.35),.4);add(x,f+.2,pop(300),.5);add(x,f+.3,pop(620),.4);add(x,f+.35,pap(),.5)
    add(x,s(4)-.2,wh(.8),.35);add(x,s(4)+.85,thud,.75);add(x,s(4)+.87,pap(),.5)
    u=W(5,.5)
    for i in range(9): add(x,s(5)+i*.11,pap(),.2)
    add(x,u-.1,rip(.7),.6);add(x,u+.05,wh(1.0),.5);add(x,u+.42,thud,.6)
    for i in range(5): add(x,e(5)+.6+i*.2,pap(),.22)
    d=s(6)-.35;add(x,d,wh(.7),.4);add(x,d+.68,thud,.75);add(x,d+.7,pap(),.5)
    add(x,s(6)+.95,thud,.6);add(x,s(6)+1.0,pap(),.6)

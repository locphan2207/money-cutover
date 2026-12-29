# Timed to the script: s(i) and e(i) are the start and end of line i.
W=lambda i,f:s(i)+(e(i)-s(i))*f
RIP=W(7,.86);UP=RIP+.35;DN=s(9)-.3
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(W(5,.84)-.1,W(5,.84)+.9),(RIP-.1,UP+1.3)]

def sfx():
    land=lambda t,v=.5:(add(x,t,thud,v),add(x,t,pap(),v*.8))
    add(x,s(2)-.35,wh(.4),.3)
    for i in range(16): add(x,s(2)-.15+i*.025,pop(420+i*30),.14)
    for i in range(38): add(x,W(2,.66)+.05+i*.02,pap(),.16)
    land(W(2,.66)+.8,.6)
    for t in(s(3)+.45,W(3,.66)+.1,W(3,.92)+.1): add(x,t,pap(),.45);add(x,t,pop(520),.3)
    add(x,s(4)-.1,wh(.7),.35);land(W(4,.24)+.3,.75);land(W(4,.3)+.3,.4)
    for i in range(9): add(x,W(4,.72)+.6+i*.11,pop(480+i*35),.28)
    add(x,s(5)-.45,wh(.7),.35)
    f=W(5,.84);add(x,f,wh(.35),.4);add(x,f+.2,pop(300),.5);add(x,f+.3,pop(620),.4);add(x,f+.35,pap(),.5)
    add(x,s(6)-.4,wh(.7),.35);land(W(6,.12)+.1,.45);land(W(6,.62)+.1,.45);add(x,W(6,.86)+.15,rip(.6),.65)
    land(s(7)+.45,.45);add(x,RIP,rip(.6),.7)
    add(x,UP+.05,wh(1.0),.5);add(x,UP+.42,thud,.65)
    for i in range(6): add(x,e(8)+.2+i*.2,pap(),.22)
    add(x,DN,wh(.7),.4);land(DN+.68,.75);add(x,W(9,.8)+.1,pop(620),.3);add(x,W(9,.8)+.3,pop(760),.3)
    add(x,s(10)+.1,wh(.9),.35);land(s(10)+.95,.65)

# Timed to the script: s(i) and e(i) are the start and end of line i.
W=lambda i,f:s(i)+(e(i)-s(i))*f
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(s(3)-.1,s(3)+.5),(e(5)-.3,e(5)+.15)]

def sfx():
    for t in(s(2)-.05,s(2)+.1): add(x,t,thud,.6);add(x,t,pap(),.4)
    for i in range(10): add(x,s(2)-.1+i*.04,pop(400+i*40),.14)
    for i,f in enumerate((.5,.68,.86)): add(x,W(2,f)+.1,pap(),.5);add(x,W(2,f)+.1,pop(420+i*140),.35)
    add(x,s(3)+.25,wh(1.1),.35)
    for i in range(18): add(x,s(3)+.3+i*.065,pop(240+rg.random()*140),.13)
    add(x,W(4,.3)+.1,thud,.6);add(x,W(4,.3)+.1,pap(),.5)
    for i in range(14): add(x,W(4,.3)+.2+i*.05,pop(260+rg.random()*160),.13)
    for i,f in enumerate((.7,.82,.94)): add(x,W(4,f)+.1,pap(),.5);add(x,W(4,f)+.1,pop(420+i*140),.35)
    add(x,s(5)-.6,wh(.6),.45);add(x,s(5)-.05,thud,.6);add(x,s(5)+.3,pap(),.4)
    for j in range(3):
        a=W(5,.5)+j*.42
        for i in range(5): add(x,a+.45+i*.05,pop(460+j*120+i*40),.26)
        add(x,a+.6,pap(),.45)
    for i in range(42): add(x,e(5)+.15+rg.random()**1.6*1.2,pop(400+rg.random()*700),.28)
    add(x,s(6)+.1,wh(.9),.35);add(x,s(6)+.9,thud,.6);add(x,s(6)+1.0,pap(),.6)

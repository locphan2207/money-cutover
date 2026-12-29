# Timed to the script: s(i) and e(i) are the start and end of line i.
W=lambda i,f:s(i)+(e(i)-s(i))*f
A0,A1,HB=W(5,.2),e(5)-.1,e(5)+1.3
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(W(3,.42),s(4)-.2)]

def sfx():
    add(x,s(2)-.25,wh(.7),.4);add(x,s(2)+.5,pap(),.6);add(x,W(2,.62)+.05,pop(620),.5);add(x,W(2,.62)+.05,thud,.4)
    add(x,W(3,.12),pap(),.4)
    for i in range(7): add(x,W(3,.5)+i*.09,pap(),.18)
    for i in range(5): add(x,W(3,.72)+i*.11,pop(900-i*90),.16)
    add(x,e(3)+.2,wh(.7),.45)
    for i in range(3): add(x,s(4)-.05+i*.1,pap(),.5);add(x,s(4)-.02+i*.1,thud,.35)
    for i in range(10): add(x,s(4)+.1+i*.035,pop(420+i*40),.16)
    add(x,W(4,.2)+.05,thud,.5)
    for m in(W(4,.36),W(4,.72)):
        add(x,m-.1,wh(.5),.35)
        for i in range(14): add(x,m+.05+i*.045,pop(260+rg.random()*160),.14)
    add(x,W(4,.72)+.2,thud,.5)
    add(x,s(5)-.55,pap(),.5);add(x,s(5)+.05,thud,.8)
    for i in range(56): add(x,A0+(A1-A0)*(i/56),pap(),.2);add(x,A0+(A1-A0)*(i/56),pop(240+i*14),.12)
    add(x,W(5,.6)+.05,thud,.6);add(x,W(5,.6)+.05,pap(),.5)
    add(x,W(5,.6),wh(2.6),.4);add(x,e(5)+.15,pap(),.4)
    add(x,HB,wh(1.0),.55);add(x,HB+.85,thud,.5)
    add(x,s(6)+.1,wh(.9),.35);add(x,s(6)+.9,thud,.6);add(x,s(6)+1.0,pap(),.6)

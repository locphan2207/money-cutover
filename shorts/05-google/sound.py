# Timed to the script: s(i) and e(i) are the start and end of line i.
W=lambda i,f:s(i)+(e(i)-s(i))*f
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(s(6)-.1,W(6,.32)),(W(7,.55),s(8)-.1)]

def sfx():
    for i in range(9): add(x,s(2)+.35+i*.11,pap(),.3)
    for i in range(3): add(x,W(2,.42)+i*.13,pap(),.5);add(x,W(2,.42)+i*.13,thud,.25)
    for i in range(24): add(x,W(2,.62)+.1+i*.04,pop(420+i*30),.2)
    add(x,W(2,.72),pap(),.5)
    for i in range(30): add(x,W(3,.25)+.4+rg.random()*.5,pop(300+rg.random()*400),.22)
    add(x,W(3,.3),thud,.6);add(x,W(3,.3),pap(),.5)
    a=s(4)+.3;b=W(5,.62)
    for i in range(56): add(x,a+(b-a)*(i/56),pap(),.2);add(x,a+(b-a)*(i/56),pop(240+i*14),.12)
    add(x,W(4,.62),thud,.6);add(x,W(4,.62),pap(),.5);add(x,W(5,.3),pap(),.4)
    add(x,W(5,.45),wh(2.6),.45);add(x,W(5,.72),pap(),.4)
    add(x,s(6)-.55,wh(1.0),.6);add(x,s(6)+.4,thud,.5)
    add(x,s(6)+1.5,pop(520),.4)
    add(x,s(7)+.35,pap(),.6);add(x,W(7,.6),pap(),.5);add(x,W(7,.6)+.2,thud,.4)
    add(x,s(8)-.1,wh(.8),.35)
    for f in(.5,.64,.86): add(x,W(8,f)+.1,thud,.7);add(x,W(8,f)+.1,pap(),.6)
    add(x,s(9)-.25,wh(.5),.35)
    for i in range(36): add(x,s(9)+.85+i*.05,pop(320+i*14),.16)
    for i in range(6): add(x,s(9)+.55+i*.36,pap(),.35);add(x,s(9)+.55+i*.36+1.3,pop(620+i*70),.4)
    add(x,s(10)+.1,wh(.9),.35);add(x,s(10)+.9,thud,.6);add(x,s(10)+1.0,pap(),.6)

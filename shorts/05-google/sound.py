# Timed to the script: s(i) and e(i) are the start and end of line i.
W=lambda i,f:s(i)+(e(i)-s(i))*f
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(s(6)-.1,W(6,.3)),(W(8,.45),W(8,.6))]

def sfx():
    add(x,s(2)+.1,wh(.7),.4)
    for i in range(9): add(x,s(2)+.75+i*.1,pap(),.3)
    for i in range(3): add(x,s(2)+1.6+i*.1,pap(),.4)
    add(x,W(2,.78)+.05,thud,.6);add(x,W(2,.78)+.05,pap(),.5);add(x,s(3)-.35,wh(.6),.35)
    for i in range(26): add(x,W(3,.3)+.55+i*.05,pop(320+i*18),.22)
    a=s(4)+.3;b=W(5,.62)
    for i in range(56): add(x,a+(b-a)*(i/56),pap(),.2);add(x,a+(b-a)*(i/56),pop(240+i*14),.12)
    add(x,W(4,.62),thud,.6);add(x,W(4,.62),pap(),.5);add(x,W(5,.3),pap(),.4)
    add(x,W(5,.45),wh(2.6),.45);add(x,W(5,.72),pap(),.4)
    add(x,s(6)-.55,wh(1.0),.6);add(x,s(6)+.4,thud,.5)
    for i in range(3): add(x,W(6,.6)+i*.13,pap(),.5);add(x,W(6,.6)+i*.13,thud,.25)
    for i in range(24): add(x,W(6,.72)+.1+i*.04,pop(420+i*30),.2)
    add(x,s(7)+.2,pap(),.5)
    for i in range(30): add(x,W(7,.3)+.4+rg.random()*.5,pop(300+rg.random()*400),.22)
    add(x,W(7,.42),thud,.6);add(x,W(7,.42),pap(),.5);add(x,W(7,.76),thud,.6);add(x,W(7,.76),pap(),.5)
    for i in range(10): add(x,W(8,.5)+i*.06,pop(420+i*45),.3)
    add(x,s(9)+.1,wh(.9),.35);add(x,s(9)+.9,thud,.6);add(x,s(9)+1.0,pap(),.6)

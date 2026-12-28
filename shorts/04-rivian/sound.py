# Timed to the script: s(i) and e(i) are the start and end of line i.
W=lambda i,f:s(i)+(e(i)-s(i))*f
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(s(6)-.1,W(6,.46)+.5),(s(8)-.1,s(9)-.05)]

def sfx():
    add(x,s(1)-.2,eng(.8),.45);add(x,s(1)-.15,wh(.6),.35)
    a=W(2,.42)
    add(x,a-.15,bp(rg.normal(size=int(.5*sr)),50,300)*np.sin(np.pi*tt(.5)/.5),.7)
    add(x,a+.36,thud,.95);add(x,a+.36,pap(),.6);add(x,W(2,.55),pap(),.5)
    add(x,W(3,.22),pap(),.5);add(x,W(3,.22),thud,.35)
    for i in range(14): add(x,W(3,.52)+.25+i*.1,pop(320+i*32),.3);add(x,W(3,.52)+.25+i*.1,pap(),.25)
    add(x,W(3,.68),pap(),.5);add(x,W(4,.62),thud,.5);add(x,W(4,.62),pap(),.6)
    for i in range(26): add(x,W(5,.55)+rg.random()*.5,pop(500+rg.random()*900),.24)
    for i in range(3): add(x,W(5,.55)+i*.12,mar(72+[0,4,7][i]),.35)
    for i,f0 in enumerate((.24,.35,.46)): add(x,W(6,f0)-.28,wh(.3),.35);add(x,W(6,f0),thud,1.2);add(x,W(6,f0),rip(.22),.35)
    add(x,W(6,.66),thud,.6);add(x,W(6,.66),pap(),.6)
    add(x,s(7)+.35,pap(),.6);add(x,s(8)-.2,wh(.6),.45)
    add(x,W(8,.12),pop(520),.5);add(x,W(8,.12)+.15,pap(),.4)
    for i in range(44): add(x,s(9)-.05+i*.04,pop(300+i*16),.17);add(x,s(9)-.05+i*.04,pap(),.1)
    add(x,s(9)+.55,pap(),.5);add(x,s(9)+1.7,thud,.6)
    add(x,e(9)+.3,wh(.8),.35);add(x,s(10)+.1,wh(.9),.35);add(x,s(10)+.9,thud,.6);add(x,s(10)+1.0,pap(),.6)

# Timed to the script: s(i) and e(i) are the start and end of line i.
def stops():  # where the music drops out
    return [(e(1)-.1,s(2)-.1),(s(3)+1.5,s(3)+2.3),(s(6)-.1,s(6)+.55)]

def sfx():
    cheer=lambda d:bp(rg.normal(size=int(d*sr)),500,2600)*(np.sin(np.pi*tt(d)/d)**.7)*(1+.3*np.sin(2*np.pi*5*tt(d)))
    add(x,e(1)+.3,cheer(2.2),.16);add(x,s(2)+2.9,thud,.7);add(x,s(2)+2.9,pap(),.5)
    def drop(t0,t1,n,tag):
        add(x,t0,wh(.4),.3)
        for i in range(14): add(x,t0+.12+i*.03,pop(420+i*40),.16)
        for i in range(26): add(x,t1+rg.random()*.6,pop(900-rg.random()*500),.17)
        add(x,t1,wh(.9),.4);add(x,tag,thud,.7);add(x,tag,pap(),.5)
    drop(s(3)+.25,s(3)+1.65,3,s(3)+2.32)
    add(x,s(4),wh(1.0),.35);add(x,s(4)+1.97,thud,.6);add(x,s(4)+1.97,pap(),.5)
    drop(s(5)+.2,s(5)+1.5,37,s(5)+2.47)
    add(x,s(6),wh(1.0),.4);add(x,s(6)+.5,bp(rg.normal(size=int(.8*sr)),50,300)*np.sin(np.pi*tt(.8)/.8),.8)
    for i in range(31): add(x,s(6)+.98+i*.0486,pop(300+i*22),.2);add(x,s(6)+.98+i*.0486,pap(),.16)
    add(x,s(6)+2.02,thud,.4);add(x,s(6)+2.72,thud,.75)
    add(x,s(7),cheer(1.6),.17)
    for i in range(18): add(x,s(7)+1.75+rg.random()*.9,pop(700+rg.random()*600),.24)
    add(x,s(8)-.4,wh(.8),.4);add(x,s(8)+.3,wh(.8),.3);add(x,s(8)+.95,thud,.6);add(x,s(8)+1.0,pap(),.6)

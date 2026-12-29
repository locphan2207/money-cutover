# Timed to the script by line id: s('raise'), e('cut'), W('raise',.45). stops(): where the music drops out.
A0=W('twenty',.42);FL=W('lose',.45);HIT=W('judge',.7);BO=W('out',.5);BR=s('free')+.55
def stops(): return [(e('cut')-.1,s(2)-.1),(W('never',.05),W('never',.7)),(A0+.1,e('twenty')+.75),(W('lose',.12),FL+.7),(W('judge',.55),HIT+.75)]
def sfx():
    land(s('ads')-.8,.4)
    for i in range(6): add(x,s('ads')+i*.07,pap(),.2)
    for i in range(3): add(x,s('ads')+.7+i*.08,pap(),.3);add(x,W('ads',.8)+i*.16+.15,pop(460+i*110),.35)
    coins(s('firms')+.4,15,.12,.24);scenes(s('wants')-.35);steps(s('wants')+.2,2.6,.11)
    scenes(s('picks')-.35)
    for i,f in enumerate((0,.32,.6)): add(x,W('picks',f)+(.2 if i==0 else 0),pop(420+i*110),.4);add(x,W('picks',f)+(.2 if i==0 else 0),pap(),.3)
    add(x,s('never')+.1,wh(.7),.25);add(x,s('never')+.5,pop(260),.25)
    scenes(s('pays')-.4);coins(s('pays')+.75,9,.17,.26);land(W('pays',.62)+.1,.4);coins(s('part')+.5,13,.13,.24)
    scenes(s('cut36')-.3);coins(s('cut36')+.05,18,.025,.14);add(x,W('cut36',.62),wh(.7),.4);coins(W('cut36',.62)+.1,20,.03,.14);land(W('cut36',.62)+.65,.55)
    scenes(s('twenty')-.35);add(x,A0,wh(1.7),.5)
    for i in range(34): add(x,A0+.05+i*.045,pop(260+i*24),.16);add(x,A0+.05+i*.045,pap(),.1)
    land(W('twenty',.7)+.15,.6);add(x,W('twenty',.6),bp(rg.normal(size=int(1.6*sr)),80,420)*np.sin(np.pi*tt(1.6)/1.6),.5);add(x,e('twenty')+.7,wh(.8),.4)
    scenes(s('whymuch'));land(W('keeps',.6)+.1,.5);add(x,W('lose',.2),wh(.36),.35);add(x,W('lose',.2)+.18,pop(320),.45)
    for i in range(40): add(x,FL+.35+rg.random()*1.3,pop(260+rg.random()*380),.18)
    scenes(s('judge')-.4);gavel(HIT);scenes(s('out')+.5)
    for i in range(2):
        for j in range(3): land(BO+i*.18+j*.13+.17,.45)
    land(s('still')-.05,.4);coins(s('still')+.6,8,.15,.26)
    for i in range(2): add(x,BR+i*.3,rip(.25),.25);land(BR+i*.3+.6,.35);add(x,BR+.95+i*.12,pop(560+i*90),.35)
    steps(BR+.7,1.2);scenes(s('so')-.35);coins(s('so')+.6,10,.13,.24)
    scenes(s('better')-.25);coins(s('better')+.1,16,.03,.14);land(W('better',.2),.45)
    for i in range(44): add(x,W('better',.62)+.3+rg.random()*1.1,pop(240+rg.random()*360),.18)
    land(W('better',.62)+.05,.5)

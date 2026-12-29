# Timed to the script by line id: s('raise'), e('cut'), W('raise',.45). stops(): where the music drops out.
LND=W('ln',.3);SW=W('switch',.55);TK=W('take',.3);BK=W('stay',.08);HIT=W('jury',.68);CUT=W('split',.72);NEW=W('then',.3);JOIN=s('now')+.05
def stops(): return [(e('cut')-.1,s(2)-.1),(s('take')-.1,s('stay')-.1),(W('jury',.55),HIT+.8),(CUT-.1,CUT+.8)]
def sfx():
    land(s('own')+.1,.4);land(W('need',.42)+.1,.5);add(x,W('need',.42),pop(520),.35);land(W('need',.78)+.1,.5);add(x,s('tm')+.1,pop(560),.4);add(x,s('tm')+.1,pap(),.4)
    add(x,LND-.3,wh(.5),.45);land(LND+.12,.8);steps(W('ln',.6),.5);add(x,W('ln',.6),cheer(1.7),.15)
    add(x,SW-.05,wh(.5),.35);add(x,SW+.15,wh(.5),.35);land(SW+.6,.5)
    add(x,TK-.1,wh(1.5),.55);add(x,TK,pop(260),.4);land(TK+1.35,.75);land(s('fewer')+.2,.4);steps(s('fewer')+.2,1.3)
    add(x,BK,wh(.5),.35);add(x,BK+.35,wh(.5),.4);land(BK+.75,.75);steps(BK+.6,.8);add(x,BK+.7,cheer(1.0),.13)
    scenes(s('same')-.3)
    for i in range(9): add(x,s('same')+i*.05,pap(),.22);add(x,W('same',.42)+i*.07,pop(400+i*45),.28);add(x,W('same',.42)+i*.07,pap(),.25)
    land(s('fan')+.05,.4);scenes(s('orno')+.02);add(x,W('orno',.55),pop(440),.35);land(W('orno',.68)+.15,.5);add(x,W('orno',.68)+.1,pop(230),.4)
    scenes(s('jury')-.4);gavel(HIT);land(HIT+.2,.6)
    scenes(s('over')-.2);land(W('over',.18)+.1,.4);add(x,W('over',.42),wh(.3),.3);land(W('over',.42)+.15,.75);coins(W('over',.42)+.2,4,.08,.25)
    scenes(s('wrong')-.4);land(W('wrong',.3)+.1,.5);add(x,W('wrong',.3)+.1,pop(300),.4);land(W('wrong',.5)+.1,.4)
    for i in range(3): add(x,W('wrong',.5)+.3+i*.95,wh(.6),.14)
    scenes(s('split')-.35)
    for i in range(3): add(x,CUT-.65+i*.22,snip(),.3)
    tear(CUT+.02);land(CUT+.45,.5);add(x,NEW-.05,wh(.5),.35);add(x,NEW+.15,wh(.5),.35);land(NEW+.6,.5);add(x,W('then',.6),cheer(1.6),.15)
    add(x,JOIN,wh(.5),.4);land(JOIN+.5,.8);land(JOIN+.65,.4);add(x,W('why',.3),cheer(1.5),.12)

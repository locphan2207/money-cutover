# Drawing toolkit

`scene.js` must define `window.draw(t)`, which returns one complete SVG string for time `t` in seconds. `paperlib.js` and `props.js` are loaded first, so everything below is already there. **Use `film({...})`, which defines `window.draw` for you.**

## Time

- Every line in `script.json` has an `id`. `s('raise')` and `e('raise')` are its start and end, and `W('raise',.45)` is a point inside it. **Tie every movement to these, never to a fixed second,** so changing a line doesn't break the animation.
- `P(t,start,length)`: progress from 0 to 1. Wrap it in `io` (smooth), `out` (slows down) or `back` (small bounce when landing).
- `lp(a,b,x)`: a value between a and b. `cl(x)`: limits to 0..1.

## Paper

- `S(n)`: sets the wobble seed. **Call it before drawing each object.** Without it, edges flicker because the shape changes every frame.
- `cr(x,y,w,h,color,wobble,shadow)`: a cut rectangle. Shadow `'sh'` is deep, `'s2'` is small.
- `blob(x,y,r,color)`: a rough circle, for coins, heads and popcorn.
- `poly(points,color,shadow)`: any shape. `hill(y,color,height,offset)`: background layers.
- `T(x,y,size,text,color)`: lettering. `tag(text,x,y,scale,width,size,paper,ink)`: a label on paper.
- `G(shape,x,y,scale,rotate,scaleY)`: move, size and turn. Draw a shape around 0,0 and place it with `G`. Scale 0 hides it.
- `rnd(i)`: a repeatable random number, for scattering.
- `caption(t)`: the captions. Put it last, above everything. `DEFS` goes first inside the SVG.
- `nameCard(t,start)`: the end card with the channel name. Use it in every short, landing about 0.95 s into the last line.
- `wmMoney(ink)`, `wmCut()`: the two halves of the name, if you need it elsewhere.
- Final paper grain: `<rect width="1080" height="1920" fill="url(#grp)"/>`, just before the caption.

## The film

`film({...})` draws everything that is the same in every short: the hook, scissors, the front opening and closing, the sign, the name card, captions and small print. You give it:

- `sign`, `signW`, `cut` (three scissor colors), `room:t=>roomBox(a,b)`, `front(side)` (each half of the shop front, start it with `poly(flat(side,zig()),color)`), `hook(t)` and `hookY`
- `body(t)`: everything inside the room. The ground covers its feet.
- `over(t)`: people and things in front of the shop
- `ui(t)`: labels that ignore the camera
- `cam`: `[[time,x,floor on screen,zoom],...]`, and `foot`: `[[time,line1,line2],...]` for the small print. `[time]` alone clears it.
- `ink(t)`: small print color. Use white when the camera is zoomed out, because the ground is darker there.
- Rarely needed: `sky`, `ground`, `lift`

The room is x 128 to 952, y 490 to 1256. `GY` (1258) is the floor. Show one idea at a time: give each its own scene with `set(t,start,end,()=>...)`, which unfolds from the floor and folds flat. Leave about 0.4 s between the end of one line and the next scene, and don't fold a scene while its line is still being spoken.

Names in `scene.js` must not repeat ones from `paperlib.js` or `props.js` (`pop`, `set`, `on`, `flat`, `at`), or nothing draws.

## Props

All stand on 0,0. Place them with `G`.

- People: `guy(color,skin,mood,hat,apron)` (moods `happy`, `sad`, `o`, `flat`), `person(color,k,mood)` for crowds
- Money: `coin`, `pile` (coins in a grid you can move one by one), `fly` (coins going from one place to another)
- Places: `office(name,color,w,h)`
- Paper: `sheet` (can tear), `checklist`, `calendar`, `stamp`, `tag`
- Things: `scales`, `gavel`, `truck`, `suv`, `sedan`
- Moving: `on(t,a,b)` pops in and out, `flip(t,a)` turns over (change the value at `a+.18`), `at3(t,list)` is the latest value reached
- `M(key,fn)` draws a shape once and reuses it. The key must be different for each different shape.

## Worth copying

| Need | Where |
|---|---|
| A ticket tearing into shares, a price going up while people leave, bills getting paid | `01-popcorn` |
| One company holding two things on ropes, a band carried to another place, a sign cut in two | `02-concert` |
| 100 little shops changing color, a hand lifting the building away, a couple and a calendar | `03-mcdonalds` |
| Two companies trading, a factory sharing a cost between cars, a podium, scales tipping | `04-rivian` |
| Search results turning into ads, 100 coins splitting 64 and 36, a stack rising past planes, boarded-up doors | `05-google` |
| The older videos (vault of coins, hole drawn to scale, cinema seats from behind) | `git show bff482c:shorts/NN-name/scene.js` |

## Before you export

Look at the contact sheet, then at 25 to 40 moving moments. What went wrong last time: labels wider than their paper (`tag` now grows to fit), a crowd standing in front of the word that matters, a label covering another label, and a scene folding before its last word.

Anything sized by a number must be to scale: coin counts and pile heights are the data.

## Sound

`sound.py` in each short defines two functions. `stops()` returns the `(start,end)` times when the music drops out, best used just before a reveal. `sfx()` adds effects with `add(x,time,effect,volume)`.

Use line ids here too. Helpers: `land(t,v)` (thud and paper), `coins(t,n,gap,v)`, `scenes(t,...)` (one scene folding into the next), `steps(t,sec)`, `cheer(sec)`, `tear(t)`, `gavel(t)`.

Effects: `thud` (landing), `pap()` (paper tap), `pop(pitch)` (coin or kernel), `wh(sec)` (whoosh), `rip(sec)`, `snip()`, `eng(sec)` (truck). `thud` has no brackets. Volumes run from about 0.15 to 0.75. The opening sounds and the theme tune are added for you. The voice automatically lowers everything else.

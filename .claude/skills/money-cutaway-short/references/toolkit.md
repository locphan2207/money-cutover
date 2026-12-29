# Drawing toolkit

`scene.js` must define `window.draw(t)`, which returns one complete SVG string for time `t` in seconds. `paperlib.js` is loaded first, so everything below is already there. Start by rounding time: `t=Math.floor(t*15+.001)/15`.

## Time

- `s(i)`, `e(i)`: start and end of script line `i`, counting from 0. **Tie every movement to these, never to a fixed second,** so changing a line doesn't break the animation.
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

## Worth copying

| Need | Where |
|---|---|
| Building that is cut open and closes (`facade`, `scissors`) | both |
| Price tags that click up and down (`step`), a crowd that leaves and comes back | `01-popcorn` |
| Cinema seats from behind, heads that turn around, popcorn burst | `01-popcorn` |
| Ticket tearing in two, trucks, coin stacks, a sign that flips | An older popcorn: `git show c176404:shorts/01-popcorn/scene.js` |
| 100 coins, most of them falling (`card`) | `02-concert` |
| Camera moving between places (`K`, `cam`) | `02-concert` |
| Money stored underground (`vault`) | `02-concert` |
| Crowd, stage, stall, queue | `02-concert` |
| 100 little shops changing color | `03-mcdonalds` |
| A giant hand lifting the whole building away, an owner left on the empty lot, one food turning into another | `03-mcdonalds` |
| A calendar running through the years, an inspection list filling with crosses, a judge's gavel | `03-mcdonalds` |
| Papers that tear in two (`sheet`), "yours" and "not yours" labels, a fryer | `03-mcdonalds` |
| `$100` as 100 coins, three piles compared underground | An older McDonald's: `git show 9f9f145:shorts/03-mcdonalds/scene.js` |
| Object falling into a hole drawn to scale, weights landing on it, people lifting it out | `04-rivian` |
| Car, showroom, confetti | `04-rivian` |
| Something enormous rising past clouds and planes, camera pulling far back or zooming in | `05-google` |
| Phone settings list, spider web, a crowd running between doors | `05-google` |
| 100 coins split two ways, search results that turn into ads | An older Google: `git show c176404:shorts/05-google/scene.js` |

`M(key,fn)` in `02-concert` draws a shape once and reuses it. Use it when there are many objects. The key must be different for each different shape: two shapes sharing a key once put a pink hill where a burger should be.

Anything sized by a number must be to scale: coin counts and pile heights are the data.

## Sound

`sound.py` in each short defines two functions. `stops()` returns the `(start,end)` times when the music drops out, best used just before a reveal. `sfx()` adds effects with `add(x,time,effect,volume)`.

Effects: `thud` (landing), `pap()` (paper tap), `pop(pitch)` (coin or kernel), `wh(sec)` (whoosh), `rip(sec)`, `snip()`, `eng(sec)` (truck). `thud` has no brackets. Volumes run from about 0.15 to 0.75. The opening sounds and the theme tune are added for you. The voice automatically lowers everything else.

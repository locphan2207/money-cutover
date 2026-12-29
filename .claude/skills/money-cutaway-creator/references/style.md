# Style

How to draw it, and how to set the words on screen. How to write the script is in `writing.md`.

## The words on screen

- Every short opens with the question and "Let's cut it open.", and closes with "What should we cut open next?" Those two lines never change.
- `say` is for the voice: spell numbers out, and add a comma where it should breathe. `cap` is what appears on screen: use digits, `$` and curly apostrophes. The words must match.
- Long lines are fine in the script, but split them into several captions so the screen never fills up with text.
- `gap` is the pause after a line, in seconds: 0.2 to 0.6 normally, about 1.0 after "Let's cut it open." while the building opens, and 0.8 or more before the close.

## Being fair with numbers

- Small print stays on screen while numbers are shown: company, year, and what is left out. Say when prices are made-up examples or our own math.
- Call something profit only if it is. Money coming in is not profit. If a measure is adjusted, say so in the small print.
- Company-wide averages are not one product: say "snacks", not "popcorn".
- If a story is disputed, use "reportedly" or drop it.

## Pictures that explain

The picture acts out the line while it is being said. With the sound off and the captions covered, the story should still make sense.

- **Draw the reason, not the number.** Live Nation holds the band and the ticket booth on two ropes. You switch the booth, and the band is carried away to another hall. No chart explains it better.
- **One idea on screen at a time.** Give each its own small scene that unfolds from the floor and folds flat, instead of crowding one room.
- **Keep the same object for the same thing.** The $10 ticket that tears in the first scene is the ticket that goes up to $15 later.
- **Show what would happen, then undo it.** The price goes up and people leave. It goes back down and they return. That is how a viewer sees the reason.
- **Put "you" in it** when the script says "you": one person, labeled, whose face changes.
- **End on the comparison** that answers the question: 64 coins next to an empty board, a few coins against a whole restaurant.
- Make the thing the line is about the largest thing there, and keep crowds away from it.

| Line | On screen |
|---|---|
| "But then fewer people would come." | The ticket says $15 and most of the crowd walks off |
| "And most people never change it." | A spider builds a web over the settings |
| "If it builds 10 cars, each one only has to cover $10." | The $100 on one car becomes ten $10 tags on ten cars |
| "Then you lose the name, and the building you rent." | The sign falls off, and a hand lifts the building away and leaves you standing there |

## The look: Paper Cut

- Cut paper with wobbly edges, layered with soft shadows and light grain. No gradients, outlines, or realistic 3D.
- Colors live in `C` in `paperlib.js`: pink background, plum, tomato, mint, gold, warm white. Gold means money, so avoid it for large scenery. Don't add colors without asking.
- Lettering is Bagel Fat One. Only the small print uses National Park.
- 15 drawings a second on purpose: it should feel like stop-motion.
- Things drop, tear, slide, fold and stack, as paper would. They don't fade or glow.
- People are simple paper figures, never a real person. Company names can appear as plain lettering. Don't copy logos.

## Always the same

- The building with a tomato sign on top, and the hook object huge in front of it
- Scissors cut upward during "Let's cut it open.", then the front swings open
- The front closes at the end, and the name card lands on it (`nameCard`)
- The voice (`af_heart`, speed 1.08) and the theme tune, both set in the scripts

## Layout (1080 x 1920)

| Area | y |
|---|---|
| Sign | about 350 |
| Building | 400 to 1260 |
| Hook caption | from 1322 |
| Captions | 1445 |
| Small print | 1526 and 1558 |
| Keep empty | below 1600 |

## The post caption

Two short lines with the surprise, then "What should we cut open next?", then the source, what the number leaves out, and "Educational only, not financial advice."

## Brand files

In `brand/`, drawn by `brand/logo.js`. The user chose these two from 13 options:

- **Layers** (`profile.png`): the profile picture. Torn paper rings going down to a coin.
- **Cut Wordmark** (`wordmark.png`, and `wordmark-dark.png` for light backgrounds): the name. Too small to read as a profile picture, so keep it for banners, covers and end cards.
- `banner.png`: the YouTube banner, both together. Keep words inside the middle 1546 x 423, the part every device shows.

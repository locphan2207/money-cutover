# Style

**What these videos are for:** the kind of thing people keep watching on YouTube at night. They explain something interesting that people don't know. Pick the surprising fact first. If there isn't one, don't make the video.

## The writing

Shape of every short (9 or 10 lines, 30 to 36 seconds):

| Part | Job | Popcorn |
|---|---|---|
| 1. Hook | A question everyone has already wondered | "Why does movie popcorn cost so much?" |
| 2. Signature | Always the same words | "Let's cut it open." |
| 3 to 4. The problem | One simple situation, with small round numbers | "You pay $10 for a movie ticket. About $6 of that goes to the movie studio." |
| 5 to 7. The reason | Each line follows from the one before | "So it needs to make money another way. Snacks." |
| 8. The answer | Starts with "That's why" and answers the hook in plain words | "That's why popcorn costs so much. It helps keep the theater open." |
| 9. Close | Always the same words | "What should we cut open next?" |

- Use short spoken sentences, one idea each. Dry and a little funny, never hype.
- **One point per video, and say it out loud.** Before writing, finish this sentence: "[Hook question]? Because ___." Every line must help that answer. Cut the rest, even good facts. The user found earlier versions hard to understand because they gave numbers and left the viewer to work out the answer.
- Read the script to the end as a stranger. Each line should lead to the next with "so", "but" or "because".
- No riddles, advice, lessons or finance terms at the end. The user turned them all down.
- Turn billions into $10 or $100. Say "about" when rounding.
- Two or three numbers at most. A viewer remembers one.
- `say` is for the voice: spell numbers out, and add a comma where it should breathe. `cap` is what appears on screen: use digits, `$` and curly apostrophes. The words must match.
- `gap` is the pause after a line, in seconds: 0.2 to 0.6 normally, about 1.0 after "Let's cut it open." while the building opens, and 0.8 or more before the close.

## Being fair with numbers

- Small print stays on screen while numbers are shown: company, year, and what is left out.
- Call something profit only if it is. Money coming in is not profit. If a measure is adjusted, say so in the small print.
- Company-wide averages are not one product: say "snacks", not "popcorn".
- If a story is disputed, use "reportedly" or drop it.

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

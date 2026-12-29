# Style

The point comes first: see "Get the point right first" in `SKILL.md`. This file is about how to write and draw it.

## The writing

Shape of every short (8 to 13 lines, up to about 60 seconds). Take the time the explanation needs. Longer is for explaining, never for extra facts.

| Part | Job | Example |
|---|---|---|
| 1. Hook | A question everyone has already wondered | "Why does movie popcorn cost so much?" |
| 2. Signature | Always the same words | "Let's cut it open." |
| 3. How it works | Who pays whom, and for what | "When you search on Google, you see ads. Companies pay Google for those ads." |
| 4. The deal | What each side wants and gets | "So Google pays Apple to choose Google." |
| 5. Why it's worth it | The surprising part, with one easy number | "Because Google still keeps $64." |
| 6. Who loses, and what's happening now | The other side | "A judge said Google broke the law, because its deals kept other search engines out." |
| 7. The answer | Answers the hook and closes the story | "Because keeping $64 is better than losing the whole $100." |
| 8. Close | Always the same words | "What should we cut open next?" |

The model to copy is the Google script in `scripts.md`.

- Use short spoken sentences, one idea each. Dry and a little funny, never hype.
- Don't skip steps. Read it as someone who knows nothing: is every thing you mention introduced before it matters?
- For anything with a deal or a system in it, put the viewer inside: "Say you're one of them. You pay for the kitchen." Then walk through what happens to them. `shorts/03-mcdonalds` does this.
- Every line must help the point. Cut the rest, even good facts.
- Link the lines with "so", "but", "because" or "which means". If two lines could swap places, the story isn't connected yet.
- Talk about the viewer when it's true: "your iPhone", "your seat".
- A made-up example can explain how something works, but it can't prove it. Follow it with something that really happened, and look for that case before writing a clever line.
- The last line before the close answers the opening question directly.
- End on the answer and stop. No riddle, advice, lesson, summary or finance term: the user turned them all down.
- Turn billions into $10 or $100. Say "about" when rounding.
- Two or three easy numbers at most, and none is fine. Say when prices are made-up examples.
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

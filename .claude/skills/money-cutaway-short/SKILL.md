---
name: money-cutaway-short
description: Makes Money Cutaway videos, the faceless paper-cut channel that explains where money goes, from story to finished vertical short with voice, music and captions. Use this whenever the user asks to make, write, change, fix, re-export or upload a short, reel or story for the channel ("make the McDonald's short", "do the next one", "the coins are too slow"), asks for new story ideas or a post caption, or wants the monthly long video, even if they don't say "Money Cutaway".
---

# Money Cutaway short

One question, one surprising reason, one picture. It should feel like the videos people keep watching on YouTube at night: something interesting they didn't know.
The company is the example, never the topic, because famous companies run out and money questions don't.

Educational only. Never pick stocks, suggest buying or selling, or predict a price.

## Before you start

- Run `bash .claude/skills/money-cutaway-short/scripts/setup.sh` once per machine. It downloads the voice model (about 350 MB) into `.cache/`.
- Look at `assets/look.jpg` for the style, and `assets/example-popcorn.jpg` and `assets/example-google.jpg` for how a whole story is told in pictures. New shorts must look like the same channel.
- Read `references/stories.md` for the queue, and `references/style.md` before writing or drawing.
- Read `references/toolkit.md` before writing `scene.js`. The closest existing short is the best starting point: copy it, don't start blank.

## Files

```
shorts/NN-name/script.json   the words: what is said, what is shown, the pause after
shorts/NN-name/scene.js      the drawing: defines window.draw(t)
shorts/NN-name/sound.py      effects timed to the words
shorts/NN-name/sources.md    every number, its source, and whether the user has checked it
build/                       output, not committed
```

## Get the point right first

This is where the first videos went wrong. They looked good and had true numbers, but the user found them unclear, then boring. Popcorn and Google were each remade several times because the point was never settled. A script takes minutes to change and a video takes much longer, so settle this before drawing anything.

Many scripts were turned down for being unclear, too narrow, one-sided or open-ended. The cause was always the same: starting from research and squeezing facts into short, neat lines. Do it in this order instead.

**1. Explain it to a friend, with no notes.** Write what you'd actually say. If you can't, you don't understand it yet.

**2. Tell the whole story, not one side of it.** Before writing lines, answer all of these:
- Who pays whom, how much, and what for?
- What does **each** side get out of it? Why does the one paying think it's worth it?
- Who loses?
- What is happening with it now?
- Is it fair? Look up the newest results, not only last year's. If a company is losing money, say why, and what is getting better. The user caught a Rivian script that used old numbers and left out the main reason, which made the company look worse than it is.

**3. Make every line say who does what, and why.** This is the most common failure:

| Too vague | Clear |
|---|---|
| "So they split the money." | "So Google pays Apple to choose Google. It gives Apple part of its ad money." |
| "Those searches are worth a fortune." | "When you search on Google, you see ads. Companies pay Google for those ads." |
| "People who skip popcorn get a cheaper ticket." (Cheaper than what? Everyone pays the same.) | "The ticket stays at $10. If popcorn was cheap, it might be $15, for everyone." |
| "Deals like this." | "Its deals kept other search engines out." |

**4. End by closing the story.** The last line answers the opening question, using what the viewer just learned: "So Google keeps paying. Because keeping $64 is better than losing the whole $100." If the viewer would ask "so what happened?" or "but what do they get?", it isn't finished.

**5. Then check every fact.** If a line needs a long footnote to be fair, change the line.

`references/scripts.md` has the two scripts the user approved, Google and Popcorn. Read both before writing: they are the model. Both use one easy number example all the way through, and give the reason for every step.

**Edit it yourself before the user sees it.** The user got tired of fixing scripts line by line. Read each line and ask: who is this about, compared to what, and why? Do things happen in the right order? If the user does point at one line, rewrite the whole script around the problem instead of patching that line.

It also has to be:
- **Not guessable.** If a kid could answer the question before watching, find a better reason. Asking "why don't they just do the obvious thing instead?" often finds one.
- **Easy to follow.** One or two company names. No list of people, places and dates to remember.
- **About the interesting part.** If the most surprising fact is sitting in your notes to the user instead of the script, the script is about the wrong thing. This happened with the Ticketmaster monopoly verdict.

Turned down before: riddles ("the priciest rectangle on your phone"), finance terms, clever jokes posing as explanations ("left with a fryer, and nowhere to put it" was "way too bs"), and filler ("a pretty good reason not to mess with the fries").

**Show the user the full script and get a yes before drawing.** Keep the message short.

## Steps

1. **Check the facts first.** Look up each claim again, even ones in `stories.md`, because years roll over and companies change. Prefer the company's annual report, court documents or the study itself. Search excerpts are not the document: if you could only read excerpts, say so in `sources.md` and to the user. Also check anything the script states as current, since news can break it.
2. **Settle the point** (above), then **write `script.json`,** up to about 60 seconds, following `style.md`.
3. **Find the picture for the reason.** Each line should be something happening, clear with the sound off: a spider moving into settings nobody opens, a crowd leaving when the ticket price goes up. Coins and piles with labels explain a number, not a reason.
4. **Draw `scene.js`** and run `make.sh shorts/NN-name` for the voice and a contact sheet at `build/NN-name/stills.jpg`. Look at it, and fix what is wrong. Then shoot the moments where things move with `node .../render.js shorts/NN-name stills 12.3,12.6,12.9`: most mistakes hide there.
5. **Write `sound.py`,** then run `make.sh shorts/NN-name final`. It takes one to two minutes. Two videos can export at the same time.
6. **Check the result:** open `build/NN-name/video-check.jpg`, and confirm the length, 1080x1920, sound present, and file size under 7.5 MB.
7. **Write `sources.md`** with the post caption, and update the status in `references/stories.md`.
8. **Deliver:** show the video in chat, then upload it to the user's Google Drive folder `short_videos` as `NN-name.mp4`. Find the folder by name and don't make a second one. The Drive connector carries about 7.5 MB at most. It can't replace a file's contents, so for a new version, rename the old one `NN-name-OLD-do-not-post.mp4` (OLD2, OLD3 if that exists) and upload the new one. If something interrupts an upload, search the folder before trying again, so there are no duplicates. Don't delete files from Drive unless asked.
9. **Tell the user** in a short, plain message: the link, the script, what to check before posting (sources, and any news that could break it), and one question. Say that you can't hear the sound, so they should watch it once with the volume up.
10. **Commit** the short's folder. Videos stay out of the repo and live in Drive.

## Look for these on the contact sheet

Each of these has happened before:

- An object the same color as what is behind it (red scissors on red doors, a pale ticket on a white wall)
- Labels overlapping each other or sitting under the caption
- Something passing in front of a number while it is being read
- Anything important below y=1600, where Reels and Shorts put their buttons
- Light beams or crowds spilling outside the building
- Leftover objects behind the closing card
- Labels that get too small when the camera pulls back: aim for at least 26 pixels on screen
- A big empty wall: fill it with something that belongs there, or make the objects larger

- People or feet showing below the building after it closes
- A background edge running through the small print, most often when the camera pulls back
- Something in front hiding the person or thing the line is about

## When the user gives feedback

If the point is agreed but the video "needs work", look for a step the script skips. The first McDonald's remake said "break the rules" without ever saying there were rules, and named the landlord without saying why that mattered. The user's answer was that a video can be longer to explain things better.

"I don't get it" or "it's boring" is about the point, not the wording. Don't swap the last line: go back to "Get the point right first" and rewrite the whole script. Changing only endings cost several rounds.

Fix the short, then ask whether the lesson applies to every short. If it does, add it to `style.md` or to the list above, so it never has to be said twice.

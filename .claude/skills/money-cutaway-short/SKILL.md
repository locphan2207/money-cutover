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

Write the point as one sentence that answers the question:

> **Google pays Apple billions because most people never change their phone's settings.**
> **Popcorn is expensive so the ticket can be cheaper.**

It is ready when all of these are true:

1. **One short sentence,** in words you'd use with a friend. If it needs explaining, it isn't ready.
2. **Not guessable.** If a kid could answer the question before watching, find a better reason or drop the story.
3. **It answers why,** not how much. A number is proof, not the point.
4. **True,** with a source, including the "because".

| The same question | Why it failed or worked |
|---|---|
| "Maybe it's the priciest rectangle on your phone." | A riddle. The viewer says "what?" |
| "There's a name for this: traffic acquisition cost." | A vocabulary lesson |
| "Google keeps $64 of every $100, more than it gives away." | True of any deal, so it isn't interesting |
| "Popcorn helps pay for staff, rent and lights." | Clear, but a kid could guess it |
| "You could be left with a fryer, and nowhere to put it." | A joke pretending to be an explanation. The user called it "way too bs" |
| "That's a pretty good reason not to mess with the fries." | Filler. It says nothing |
| "This really happened. A couple in Florida ran their McDonald's for more than 20 years." | Better: a true story proves the point |
| "Most people never change the setting." | Worked: short, surprising, and about the viewer |

To find a better reason, ask "why don't they just do the obvious thing instead?" Why not raise the ticket price? Why pay, if people would pick Google anyway?

**Show the user the point and the 4 or 5 middle lines, and get a yes before drawing.** If they already approved that point, go ahead and make it. Send one idea, not a menu, and keep the message short: long tables of options wore the user out.

## Steps

1. **Check the facts first.** Look up each claim again, even ones in `stories.md`, because years roll over and companies change. Prefer the company's annual report, court documents or the study itself. Search excerpts are not the document: if you could only read excerpts, say so in `sources.md` and to the user. Also check anything the script states as current, since news can break it.
2. **Settle the point** (above), then **write `script.json`,** 20 to 50 seconds, following `style.md`.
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

---
name: money-cutaway-short
description: Makes Money Cutaway videos, the faceless paper-cut channel that explains where money goes, from story to finished vertical short with voice, music and captions. Use this whenever the user asks to make, write, change, fix, re-export or upload a short, reel or story for the channel ("make the McDonald's short", "do the next one", "the coins are too slow"), asks for new story ideas or a post caption, or wants the monthly long video, even if they don't say "Money Cutaway".
---

# Money Cutaway short

One question, explained so well that anyone gets it. It should feel like the videos people keep watching on YouTube at night: something interesting they didn't know.
The company is the example, never the topic, because famous companies run out and money questions don't.

Educational only. Never pick stocks, suggest buying or selling, or predict a price.

## Before you start

- Run `bash .claude/skills/money-cutaway-short/scripts/setup.sh` once per machine. It downloads the voice model (about 350 MB) into `.cache/`.
- Look at `assets/look.jpg` for the style, and `assets/example-popcorn.jpg` and `assets/example-google.jpg` for how a whole story is told in pictures. New shorts must look like the same channel.
- Read `references/stories.md` for the queue, `references/writing.md` before researching or writing, and `references/style.md` before drawing.
- Read `references/toolkit.md` before writing `scene.js`. The closest existing short is the best starting point: copy it, don't start blank.

## Files

```
shorts/NN-name/script.json   the words: a short id for each line, what is said, what is shown, the pause after
shorts/NN-name/scene.js      the drawing: defines window.draw(t)
shorts/NN-name/sound.py      effects timed to the words
shorts/NN-name/sources.md    every number, its source, and whether the user has checked it
build/                       output, not committed
```

## What matters most

1. **Deep research.** Understand how it really works, from both sides, up to today, from the real documents.
2. **Good explanation.** One simple example from start to finish, with the reason for every step.
3. **Clear and easy to understand.** Plain words. Every line says who does what, and why.

Good drawings never saved a weak script, and a script takes minutes to change while a video takes much longer. So follow `references/writing.md` from top to bottom, including its check at the end, and get the user's yes on the full script before drawing anything.

## Steps

1. **Research, write and check the script** with `references/writing.md`. Research again even for stories in `stories.md`, because years roll over and companies change.
2. **Show the user the script.** After a yes, write `script.json` and save the approved words in `references/scripts.md`.
3. **Find the picture for the reason.** Each line should be something happening, clear with the sound off: a spider moving into settings nobody opens, a crowd leaving when the ticket price goes up. Coins and piles with labels explain a number, not a reason.
4. **Draw `scene.js`** with `film({...})` and the ready-made props in `references/toolkit.md`, and run `make.sh shorts/NN-name` for the voice and a contact sheet at `build/NN-name/stills.jpg`. Look at it, and fix what is wrong. Then shoot the moments where things move with `node .../render.js shorts/NN-name stills 12.3,12.6,12.9`: most mistakes hide there.
5. **Write `sound.py`,** then run `make.sh shorts/NN-name final`. It takes one to two minutes. Two videos can export at the same time.
6. **Check the result:** open `build/NN-name/video-check.jpg`, and confirm the length, 1080x1920, sound present, and file size under 7.5 MB (the export makes a smaller copy by itself, and keeps the sharper one as `NN-name-full.mp4`).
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

About the script: follow "When the user points at a line" in `references/writing.md`.

About the video: fix it, then ask whether the lesson applies to every short. If it does, work it into `writing.md`, `style.md` or the list above. Merge it with what is there instead of adding another line, so the rules stay short enough to follow.

---
name: money-cutaway-short
description: Makes Money Cutaway videos, the faceless paper-cut channel that explains where money goes, from story to finished vertical short with voice, music and captions. Use this whenever the user asks to make, write, change, fix, re-export or upload a short, reel or story for the channel ("make the McDonald's short", "do the next one", "the coins are too slow"), asks for new story ideas or a post caption, or wants the monthly long video, even if they don't say "Money Cutaway".
---

# Money Cutaway short

One money question, one number, one picture. The promise: **"See where the money really goes."**
The company is the example, never the topic, because famous companies run out and money questions don't.

Educational only. Never pick stocks, suggest buying or selling, or predict a price.

## Before you start

- Run `bash .claude/skills/money-cutaway-short/scripts/setup.sh` once per machine. It downloads the voice model (about 350 MB) into `.cache/`.
- Look at `assets/look.jpg` and `assets/example-concert.jpg`. New shorts must look like the same channel.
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

## Steps

1. **Check the facts first.** Look up each number again, even ones in `stories.md`, because years roll over and companies change. Prefer the company's annual report. Search excerpts are not the document: if you could only read excerpts, say so in `sources.md` and to the user. Also check anything the script states as current ("same company"), since news can break it.
2. **Find the picture.** The number must be visible as an object: 3 coins left out of 100, a money pile deeper than the building. If the picture needs explaining, find another one.
3. **Write `script.json`,** 30 to 36 seconds, following `style.md`.
4. **Draw `scene.js`** and run `make.sh shorts/NN-name` for the voice and a contact sheet at `build/NN-name/stills.jpg`. Look at it, and fix what is wrong. Then shoot the moments where things move with `node .../render.js shorts/NN-name stills 12.3,12.6,12.9`: most mistakes hide there.
5. **Write `sound.py`,** then run `make.sh shorts/NN-name final`. It takes about two minutes.
6. **Check the result:** open `build/NN-name/video-check.jpg`, and confirm the length, 1080x1920, sound present, and file size under 7.5 MB.
7. **Write `sources.md`** with the post caption, and update the status in `references/stories.md`.
8. **Deliver:** show the video in chat, then upload it to the user's Google Drive folder `short_videos` as `NN-name.mp4`. Find the folder by name and don't make a second one. The Drive connector carries about 7.5 MB at most. It can't replace a file's contents, so for a new version, rename the old one `NN-name-OLD-do-not-post.mp4` and upload the new one. Don't delete files from Drive unless asked.
9. **Tell the user** which numbers to check, with the filing link and the exact line names. Say plainly that you can't hear the sound or judge the pacing, so they should watch it once with the volume up.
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

## When the user gives feedback

Fix the short, then ask whether the lesson applies to every short. If it does, add it to `style.md` or to the list above, so it never has to be said twice.

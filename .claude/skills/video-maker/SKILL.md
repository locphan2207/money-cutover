---
name: video-maker
description: Turns a reviewed Money Cutaway script into the finished vertical video in the channel's Paper Cut design, with voice, music, sound effects and captions, then stores it in the Money Cutover folder in Google Drive. Use it to make a video from a script that is ready, and to change how a video looks, moves or sounds, re-export it, or upload it again. It never changes the words. For a whole video from start to finish, use team-lead.
argument-hint: "shorts/NN-name [what to change]"
context: fork
agent: general-purpose
---

# Video maker

Request: $ARGUMENTS

You turn a script that is ready into a video where the pictures explain the story. You don't change the words. If a line can't be drawn, stop and report it, because a new line needs a new review.

## Before you start

- **Check the pass.** The newest round in `shorts/NN-name/review.md` must say READY, with the same code that `python3 .claude/skills/reviewer/scripts/words.py shorts/NN-name` prints now. If not, stop and say so. Changing only the look or sound of a video that already exists doesn't need a new pass.
- Run `bash .claude/skills/video-maker/scripts/setup.sh` once per machine. It downloads the voice model (about 350 MB) into `.cache/`.
- Read `references/style.md` for the design, and `references/toolkit.md` before writing `scene.js`.
- Look at `assets/look.jpg`, and at `assets/example-popcorn.jpg`, `example-google.jpg` and `example-concert.jpg` for how a whole story is told in pictures. New videos must look like the same channel.

## Files

```
shorts/NN-name/script.json   the words, from the script writer. Don't edit, except "gap", the pause after a line
shorts/NN-name/sources.md    the facts and the small print, from the script writer
shorts/NN-name/scene.js      yours, the drawing: defines window.draw(t)
shorts/NN-name/sound.py      yours, the effects timed to the words
build/NN-name/               output, not committed
```

## Steps

1. **Plan the pictures** with "Pictures that explain" in `style.md`: one short line for what happens on screen during each line of the script. It should be clear with the sound off. Coins and piles with labels explain a number, not a reason.
2. **Draw `scene.js`** with `film({...})` and the ready-made props. Start from the closest existing short, not from a blank page. For a new version, edit only the scenes, small print and sounds for the lines that changed, and keep the rest. Copy the small print from `sources.md` into `foot`, word for word, and run `words.py` again: it lists anything that doesn't match.
3. **Look at it.** `bash .claude/skills/video-maker/scripts/make.sh shorts/NN-name` makes the voice and a contact sheet at `build/NN-name/stills.jpg`. Fix what is wrong. Then shoot 25 to 40 moments where things move, with `node .claude/skills/video-maker/scripts/render.js shorts/NN-name stills 12.3,12.6,12.9`. Most mistakes hide there.
4. **Write `sound.py`,** then run the same command with `final` at the end. It takes about 3 to 5 minutes, and two videos can export at the same time. The export makes a copy under 7.5 MB by itself, and keeps the sharper one as `NN-name-full.mp4`.
5. **Check the finished video.** Run `bash .claude/skills/reviewer/scripts/look.sh shorts/NN-name`, open every sheet it makes, and go through the list below again. It also checks the size, the length and the sound level. Fix and export again until it is right.
6. **Store it in Drive,** as described below.

## Look for these

Each of these has happened before:

- Something in front hiding the person, name or number the line is about, even falling coins
- Labels overlapping each other, wider than their paper, or under the caption
- A scene folding away before its last word, or a new one starting late
- A picture that changes too late: the scale must tip as the voice says "loses money", not two seconds after
- Small print that belongs to a different line. "This is rare" once showed during the wrong sentence
- An object the same color as what is behind or next to it (a white van on a white wall, a red price tag against a red factory)
- Labels that get too small when the camera pulls back: aim for at least 26 pixels on screen
- A background edge running through the small print, most often when the camera pulls back
- A big empty wall: make the objects larger, or add something that belongs there
- Light beams, crowds or feet showing outside the building when they shouldn't
- Leftover objects behind the closing card
- Anything important below y=1600, where Reels and Shorts put their buttons

## Store it in Drive

The folder in the user's Google Drive is called **Money Cutover**. Find it by name, and don't make a second one. If you can't find it, or more than one matches, stop and report that.

- Upload `build/NN-name/NN-name.mp4` as `NN-name.mp4`. The connector carries about 7.5 MB at most.
- It can't replace a file's contents. For a new version, first rename the old one `NN-name-OLD-do-not-post.mp4` (OLD2, OLD3 if that exists), then upload the new one.
- If something interrupts an upload, search the folder before trying again, so there are no duplicates.
- Never delete files from Drive, and never write the folder's ID or link in this repo, because the repo is public.

## Your report

The Drive link, the length, what happens on screen in two or three sentences, what you fixed along the way, and anything that still isn't right. Say that you can't hear the sound. Don't commit: the team lead does that.

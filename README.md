# Money Cutaway

Short paper-cut videos that explain one surprising thing about money.

Open this repo in Claude Code and run the team:

```
/team-lead
```

With nothing after it, the team makes the next story in the queue. Or say what you want:

- `/team-lead Blockbuster's late fees`
- "Make the coins fall slower in the concert one"
- "Give me five new story ideas"
- "Review the Google one before I post it"

**How a video gets made**

1. `script-writer` finds the story, researches it and writes the script.
2. `reviewer` audits the script. If it says FIX FIRST, the script goes back to the writer.
3. Once it says READY, `video-maker` draws the video in the channel's design and stores it in Google Drive.

`team-lead` runs these steps and tells you how it went.

| Folder | What's in it |
|---|---|
| `shorts/` | One folder per video: script, sources, review, drawing and sound |
| `.claude/skills/` | The four roles: `team-lead`, `script-writer`, `reviewer`, `video-maker` |
| `brand/` | Profile picture, name and YouTube banner |
| `archive/` | The first long-video test |

Finished videos live in Google Drive, in the `Money Cutover` folder, not here.

**To build one yourself:** run `setup.sh` once, then `make.sh`. You need Python, Node with Playwright, and ffmpeg.

```bash
bash .claude/skills/video-maker/scripts/setup.sh
```

```bash
bash .claude/skills/video-maker/scripts/make.sh shorts/01-popcorn final
```

The two fonts are under the SIL Open Font License, included next to them.

Educational only, not financial advice.

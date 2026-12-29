# Money Cutaway

Short paper-cut videos that explain one surprising thing about money.

Open this repo in Claude Code and ask for what you want:

- "Make the next short"
- "Make the coins fall slower in the concert one"
- "Give me five new story ideas"
- "Review the Google one before I post it"

Claude has two roles. One makes the videos (`money-cutaway-creator`: workflow, style rules, story queue and tools). The other reviews them before they are posted (`money-cutaway-reviewer`).

| Folder | What's in it |
|---|---|
| `shorts/` | One folder per video: script, drawing, sound and sources |
| `.claude/skills/money-cutaway-creator/` | How videos are made |
| `.claude/skills/money-cutaway-reviewer/` | How videos are checked |
| `brand/` | Profile picture, name and YouTube banner |
| `archive/` | The first long-video test |

Finished videos live in Google Drive, in `short_videos`, not here.

**To build one yourself:** run `setup.sh` once, then `make.sh`. You need Python, Node with Playwright, and ffmpeg.

```bash
bash .claude/skills/money-cutaway-creator/scripts/setup.sh
```

```bash
bash .claude/skills/money-cutaway-creator/scripts/make.sh shorts/01-popcorn final
```

The two fonts are under the SIL Open Font License, included next to them.

Educational only, not financial advice.

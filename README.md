# Money Cutaway

Short paper-cut videos that explain one surprising thing about money.

Open this repo in Claude Code and ask for what you want:

- "Make the next short"
- "Make the coins fall slower in the concert one"
- "Give me five new story ideas"

Claude follows the skill in `.claude/skills/money-cutaway-short/`. It holds the workflow, style rules, story queue and tools.

| Folder | What's in it |
|---|---|
| `shorts/` | One folder per video: script, drawing, sound and sources |
| `.claude/skills/money-cutaway-short/` | How videos are made |
| `brand/` | Profile picture, name and YouTube banner |
| `archive/` | The first long-video test |

Finished videos live in Google Drive, in `short_videos`, not here.

**To build one yourself:** run `setup.sh` once, then `make.sh`. You need Python, Node with Playwright, and ffmpeg.

```bash
bash .claude/skills/money-cutaway-short/scripts/setup.sh
```

```bash
bash .claude/skills/money-cutaway-short/scripts/make.sh shorts/01-popcorn final
```

The two fonts are under the SIL Open Font License, included next to them.

Educational only, not financial advice.

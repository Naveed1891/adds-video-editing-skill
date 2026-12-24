# adds-video-editing-skill

A Claude Code **skill** that builds a branded, kinetic-typography advertisement
video (1080×1920 vertical, ~31s, rendered with Remotion) for a company's service
— LLC / EIN / ITIN / UK Ltd formation, VAT, accounting, banking, etc.

Give it a **website URL**, a **logo**, and a **topic/service**. It scrapes the site
for accurate content (no dummy data), uses your logo + brand colours, asks which
animation/transition style you want, then builds and renders the video.

## Install

Clone this repo straight into your Claude skills folder:

```bash
# macOS / Linux
git clone https://github.com/<you>/adds-video-editing-skill ~/.claude/skills/adds-video-editing-skill
```
```powershell
# Windows (PowerShell)
git clone https://github.com/<you>/adds-video-editing-skill "$env:USERPROFILE\.claude\skills\adds-video-editing-skill"
```

Or for a single project only, clone into `<your-project>/.claude/skills/` instead.
Restart Claude Code (or start a new session) so it re-scans skills.

## Use

- Slash command: `/adds-video-editing-skill`
- Or just ask: *"make an ad video for EIN registration using example.com and this logo."*

## Requirements (to actually render)

This skill is the recipe + templates; rendering needs these on your machine:

- **Node.js 18+** and npm
- **Remotion deps** in a project: `npm i remotion @remotion/cli @remotion/google-fonts react react-dom`
- **ffmpeg** on PATH (QA contact sheets)
- **Python 3 + numpy** (`pip install numpy`) for the beat/audio
- Chrome + Claude-in-Chrome extension (or WebFetch) for scraping

## What's inside

- `SKILL.md` — the workflow Claude follows.
- `references/` — design rules, the 12-scene beat sheet, animation/transition styles.
- `template/` — the working Remotion source to copy and adapt + setup notes.
- `assets/` — `beat.py` (audio generator), `uk.svg` (swappable region map).

## License

Add your preferred license here.

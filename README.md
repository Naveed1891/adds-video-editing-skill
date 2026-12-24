# adds-video-editing-skill

A Claude Code **skill** that builds a branded, kinetic-typography advertisement
video for any business or service. Videos are vertical (1080×1920, 30fps, about
31 seconds), coded in [Remotion](https://www.remotion.dev/), and cut to a
generated beat.

You provide three things:

1. **Website URL**: the source for all on-screen content.
2. **Logo**: a file path or image, ideally a transparent PNG.
3. **Topic**: the product or service to advertise.

Claude collects real facts from the site, applies your logo, colours and font,
asks which animation style you want, then builds, checks and renders the video.

## Installation

### 1. Install the prerequisites

| Tool | Used for |
|---|---|
| [Claude Code](https://code.claude.com/docs) | Running the skill |
| Git | Downloading the skill |
| Node.js 18+ and npm | Building and rendering with Remotion |
| Python 3 and numpy | Generating the beat track |
| ffmpeg, on your PATH | Contact sheets for checking frames |

**Windows (PowerShell)**

```powershell
winget install Git.Git
winget install OpenJS.NodeJS.LTS
winget install Python.Python.3.12
winget install Gyan.FFmpeg
```

Open a new terminal so the tools are on your PATH, then run:

```powershell
python -m pip install numpy
```

**macOS (Homebrew)**

```bash
brew install git node python numpy ffmpeg
```

**Linux (Debian / Ubuntu)**

```bash
sudo apt update
sudo apt install git nodejs npm python3 python3-numpy ffmpeg
```

Some older releases package a Node.js version below 18. Check with `node -v`, and
install a newer version from [nodejs.org](https://nodejs.org/) if needed.

### 2. Install the skill

Choose one option.

**Option A: for all your projects (recommended)**

Windows (PowerShell):

```powershell
git clone https://github.com/Naveed1891/adds-video-editing-skill.git "$env:USERPROFILE\.claude\skills\adds-video-editing-skill"
```

macOS / Linux:

```bash
git clone https://github.com/Naveed1891/adds-video-editing-skill.git ~/.claude/skills/adds-video-editing-skill
```

**Option B: for one project only**

Run this from the project's root folder, on any OS:

```bash
git clone https://github.com/Naveed1891/adds-video-editing-skill.git .claude/skills/adds-video-editing-skill
```

**Option C: without Git**

On GitHub, choose **Code → Download ZIP** and extract it. Rename the extracted
folder to `adds-video-editing-skill` and move it into `~/.claude/skills/`
(`%USERPROFILE%\.claude\skills\` on Windows).

With every option, `SKILL.md` must sit directly inside the skill folder:

```text
.claude/skills/adds-video-editing-skill/SKILL.md
```

### 3. Check that it works

Start a new Claude Code session and type `/adds-video-editing-skill`. If the
command appears in the list, the skill is installed.

### Update or uninstall

To update, pull the latest version (adjust the path if you used Option B):

```bash
git -C ~/.claude/skills/adds-video-editing-skill pull
```

To uninstall, delete the `adds-video-editing-skill` folder from your skills folder.

## Usage

Open Claude Code in the folder where you want the video project, then either run
the slash command:

```text
/adds-video-editing-skill
```

or describe what you want:

```text
Make an ad video for our main service using https://example.com and ./logo.png
```

Claude asks for any of the three inputs you left out.

### Style options

| Choice | Options |
|---|---|
| Accent motion | One-dot thread, selection-box focus, underline / marker, minimal fades |
| Transitions | Dot-ripple bridge, blur dissolve, whip-pan, circle reveal, hard cut on beat |
| Accent colour | Your brand colour, plus an optional secondary accent |
| Theme | Cohesive light or cohesive dark |

The template implements the default look: one-dot thread, dot-ripple bridge and
light theme. Claude builds the other styles from the same components.

## How it works

1. **Collect inputs**: website, logo and topic.
2. **Choose a style**: motion, transitions, colour and theme.
3. **Read the website**: services, ratings, tagline, colours and font.
4. **Write a brief**: map those facts onto the 12-scene structure.
5. **Build**: adapt the template in a Remotion project.
6. **Generate audio**: a 120 BPM track with accents on scene changes.
7. **Render and check**: review a draft for cropping, alignment and timing.
8. **Deliver**: export the final MP4 with audio.

The scenes run in this order: hook, brand reveal, service keyword, service card,
transition, key benefit, ratings, second card, trust badges, growth, map with call
to action, and logo end card.

**Only verifiable facts go on screen.** The skill tells Claude never to invent
numbers, ratings, dates or URLs. Review the finished video before you publish it.

## Manual setup

Claude normally handles this. To work with the template yourself, create a
Remotion project:

```bash
npm init -y
npm i remotion @remotion/cli @remotion/google-fonts react react-dom
```

Then follow [template/package-notes.md](template/package-notes.md) to copy the
source files, register the composition and render. Three things to know:

- **Images:** the template loads `hopetex-logo.png` and `h-mark.png` from
  `public/`. They are not included, so add your own images and update the filenames
  in `scenes.tsx`. Copy `assets/uk.svg` to `public/` too, or use another region map.
- **Audio:** run `beat.py` from the Remotion project's root. It writes
  `public/hoptex-beat.wav`, the filename `Composition.tsx` expects.
- **Text:** all copy in `scenes.tsx` is sample content. Replace every line.

## What's inside

```text
adds-video-editing-skill/
├── SKILL.md                  Workflow Claude follows
├── references/
│   ├── animation-styles.md   Motion, transition, colour and theme options
│   ├── beat-sheet.md         The 12-scene structure
│   └── design-rules.md       Visual system, accuracy rules, QA checklist
├── template/
│   ├── BRIEF.example.md      Example of a completed brief
│   ├── Composition.tsx       Sequences the scenes and audio
│   ├── kit.tsx               Colours, font and reusable components
│   ├── package-notes.md      Project setup and render notes
│   ├── scenes.tsx            Scene layouts and copy
│   └── timeline.ts           Scene timings and total length
└── assets/
    ├── beat.py               Beat track generator
    └── uk.svg                Sample region map
```

## Troubleshooting

| Problem | Fix |
|---|---|
| The slash command is missing | Check that `SKILL.md` is directly inside the skill folder, then start a new session |
| `No module named 'numpy'` | Install numpy for the same Python that runs `beat.py` |
| `ffmpeg` is not recognised | Install it, then open a new terminal so PATH refreshes |
| An image or audio file is missing in the render | Check that the file is in `public/` and its name matches the code |
| Claude can't read the website | Connect the Claude in Chrome extension, or paste the content into the chat |

## License

This repository does not include a license yet. Remotion has its own
[license terms](https://www.remotion.dev/docs/license), which may require a paid
license for some companies.

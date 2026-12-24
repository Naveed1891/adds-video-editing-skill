---
name: adds-video-editing-skill
description: >-
  Create a branded, kinetic-typography advertisement video (1080x1920 vertical,
  ~31s, rendered with Remotion) for a company's service — e.g. LLC registration,
  EIN, ITIN, UK limited company formation, VAT, accounting, banking/merchant
  services, or any service a business offers. Use whenever the user wants to
  make, generate, or edit a promo/ad/reel video for a business. The user
  provides a WEBSITE URL, a LOGO, and a TOPIC/service. The skill scrapes the
  website for accurate, real content (no dummy data), uses the supplied logo and
  the brand's own colours and font, asks which animation/transition style to
  use, then builds and renders the video and compares it against the reference.
---

# Adds Video Editing Skill

Builds a professional, fully-coded (Remotion) vertical ad video from three inputs.
The visual language is "kinetic typography": heavy type on a clean stage, one
accent **dot** threading the film, Figma-style **selection boxes**, year/label
**pills**, product **cards**, a **stat/proof** scene, a **dot-map** finale, and a
**logo end-card** — all synced to a generated beat. Every run produces a
*different* animation feel based on the style the user picks.

The proven reference build lives in `studio/src/hoptex/` of this archive and is
mirrored in this skill's `template/`. Reuse it; do not start from scratch.

## Step 0 — Collect the three inputs (ask if missing)
1. **Website URL** — the company's site, to scrape real content from.
2. **Logo** — a file path or image (transparent PNG preferred). Save it to the
   render project's `public/` and use it in the brand reveal + end-card.
3. **Topic / service** — what the video advertises (LLC registration, EIN, ITIN,
   Ltd formation, VAT, bookkeeping, banking, etc.).

If any is missing, ask for it before doing anything else.

## Step 1 — Pick the animation + transition style (ask the user)
Use `AskUserQuestion` to let the user choose. Read `references/animation-styles.md`
for the presets and what each changes. Offer at minimum:
- **Accent motion**: One-Dot thread · Selection-box focus · Underline/marker · Minimal fades.
- **Transitions**: Dot-ripple bridge · Blur dissolve · Whip-pan · Circle reveal · Hard cut.
- **Accent colour**: default to the brand's own colour (sampled from the site/logo);
  offer a second (secondary) accent only if they want it.
- **Theme**: cohesive light · cohesive dark · (avoid unmotivated light↔dark flips).
Record their answers in the BRIEF and apply them in the build.

## Step 2 — Scrape the website (accurate content, no dummy data)
Open the site (Chrome browser tools or WebFetch) and the key pages (Home,
Services, About, Pricing/Packages). Extract and record in the BRIEF:
- Exact **service names** and what each does (for the topic chosen).
- **Trust facts** with real numbers: review scores + counts (Trustpilot/Google),
  "trusted by N" figures, years, accreditations/registrations.
- **Tagline**, brand **colours** (sample the CSS/logo), brand **font** if named.
- **Partners / integrations**, regions served.
**Rule: only put verifiable facts on screen.** Never invent company numbers,
balances, percentages, counts, dates, or URLs. If a value isn't on the site,
omit it or use a neutral label. See `references/design-rules.md` → "Accuracy".

## Step 3 — Write the BRIEF (beat-by-beat mapping)
Copy `template/BRIEF.example.md` and fill it for this client: map the scraped
content onto the 12-beat structure in `references/beat-sheet.md`, tailored to the
chosen topic. Confirm the hook stat, the service shown in the card, the proof
scene numbers, and the CTA are all real.

## Step 4 — Build the Remotion composition
Work inside a Remotion project (reuse `studio/` in this archive, or scaffold one
with the deps in `template/package-notes.md`). Create a new module (e.g.
`src/<client>/`) from the `template/` files:
- `timeline.ts` — scene boundaries (keep ~31.2s / 936 frames @30fps, or adjust).
- `kit.tsx` — primitives (fonts, stages, dot, selection box, pills, cards, stars,
  badges). **Swap tokens:** load the brand font, set the accent palette, point the
  logo `Img` at the client's logo.
- `scenes.tsx` — the 12 scenes. **Replace all copy with the scraped facts.**
  Vary the animation per the style chosen in Step 1.
- `Composition.tsx` — sequences the scenes + the beat `<Audio>`.
- Put `assets/uk.svg` (or a region map matching the client) and the logo in `public/`.
Register the composition in `src/Root.tsx` (1080×1920, fps 30, duration = TOTAL_FRAMES).
Follow `references/design-rules.md` for the look, spacing, and alignment.

## Step 5 — Generate the beat track
Run `assets/beat.py` (numpy only) to synthesise `public/<name>-beat.wav` (120 BPM,
~31s, accents on scene cuts). Wire it in with `<Audio src={staticFile(...)} />`.
Adjust tempo/energy if the chosen style calls for it.

## Step 6 — Render, audit, iterate
- Draft: `npx remotion render <Comp> out/draft.mp4 --scale=0.5 --image-format=jpeg`.
- Build a contact sheet (ffmpeg `tile`) at the key beat timestamps and **check every
  frame edge-to-edge for cropped text and alignment** (see design-rules → "QA").
- Fix cropping (shrink/relayout), balance, timing. Full-res render when clean:
  `npx remotion render <Comp> out/final.mp4 --concurrency=4` (includes audio).
- If a reference reel was given, extract matching frames and compare side by side.

## Step 7 — Deliver
Copy the final to a discoverable path (e.g. `final video/<client>-<topic>.mp4`),
send it to the user, and state what's included. Offer per-scene tweaks.

## References (read as needed)
- `references/design-rules.md` — the visual system, accuracy rules, QA checklist.
- `references/beat-sheet.md` — the 12-beat structure and how to map content.
- `references/animation-styles.md` — the animation/transition presets to offer.
- `template/` — the working source to copy and adapt.
- `assets/beat.py`, `assets/uk.svg` — audio generator and UK map.

## Hard rules
- Real, scraped facts only — no dummy numbers, balances, or invented URLs.
- Use the client's own logo, colours, and font; one accent at a time.
- Keep text inside the frame (QA every scene); keyword lockups vertically balanced.
- One coherent theme; motion on every scene (nothing static); dot colour consistent.
- Different look per run via the chosen style — never ship the same template verbatim.

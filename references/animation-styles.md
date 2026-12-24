# Animation & transition styles

Offer these with `AskUserQuestion` in Step 1, then implement the chosen set so each
video feels different. All are built from the `kit.tsx` primitives.

## Accent-motion styles (how keywords are emphasised)
- **One-Dot thread** (default): one dot travels through the film, leaves ring
  trails, sits on selection-box corners, becomes the chart tip and seeds the map.
- **Selection-box focus**: every keyword gets a Figma selection box with handles;
  the dot is minimal. Cleaner, more "design-tool".
- **Underline / marker**: a drawn accent underline or highlighter wipes under the
  keyword (swap SelectionBox for a wiping bar). Good for "highlight the service".
- **Minimal fades**: no dot/box; keywords blur-rise only. Most understated.

## Transition styles (between scenes)
- **Dot-ripple bridge** (default): the dot zips to the next anchor with an
  expanding ring; theme stays constant.
- **Blur dissolve**: outgoing blurs out + scales up while incoming blurs in.
- **Whip-pan**: horizontal motion-blur streak out one side, in the other.
- **Circle reveal**: new scene grows from a circle at the dot's position.
- **Hard cut on beat**: snappy, music-driven, no bridge.

## Accent colour
- Default: the brand's own colour, sampled from the site's CSS / the logo.
- Offer a single **secondary** accent only if the user wants two tones; then use
  the secondary sparingly (one pill, the chart line) — never change the dot colour.

## Theme
- **Cohesive light** (default), **cohesive dark**, or a light run with 1 brand-colour
  + 1–2 tinted scenes for contrast. Avoid unmotivated light↔dark flips.

## Tempo / audio
- `beat.py` is 120 BPM. For a calmer edit, lower energy / fewer hats; for a punchy
  edit, add the clap on 2 & 4 and a riser into the biggest beat. Keep cuts on-beat.

## How to apply
Record the choices in the BRIEF. In `kit.tsx`, set the palette + `Dot`/`SelectionBox`
defaults. In `scenes.tsx`, select the emphasis primitive per keyword and the
transition component in `Composition.tsx`'s bridge slot. Keep the same facts; only
the motion/colour/theme change between runs.

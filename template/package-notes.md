# Using the template

These are the proven source files from the reference build. Copy them into a
Remotion project's `src/<client>/` and adapt. (In this archive, `studio/` is a
ready Remotion project — reuse it instead of scaffolding.)

## Files
- `timeline.ts` — scene boundaries (frames @30fps) and `TOTAL_FRAMES`.
- `kit.tsx` — primitives: font load, `LightStage`/`PurpleStage` (+ `tint`), `Dot`,
  `Ring`, `SelectionBox`, `Pill`, `RiseText`, `FadeRise`, `Stars`, `Badge`, `Center`,
  easings (`ramp`, `pop`, `pulse`, `reveal`).
- `scenes.tsx` — the 12 scenes (reference copy = HopeTex content).
- `Composition.tsx` — sequences scenes + `<Audio>` beat (reference export name `Hoptex`).
- `BRIEF.example.md` — fill a copy per client.

## Scaffold a Remotion project (if not reusing studio/)
```
npm i remotion @remotion/cli @remotion/google-fonts react react-dom
```
`package.json`: `"type":"module"`. Add `src/Root.tsx`:
```tsx
import { Composition } from "remotion";
import { Ad } from "./client/Composition";       // rename export as needed
import { TOTAL_FRAMES } from "./client/timeline";
export const Root = () => (
  <Composition id="Ad" component={Ad} durationInFrames={TOTAL_FRAMES}
    fps={30} width={1080} height={1920} />
);
```
`src/index.ts`: `import { registerRoot } from "remotion"; import { Root } from "./Root"; registerRoot(Root);`

## Swap these tokens per client (don't ship HopeTex content)
1. **Logo** — put the client's logo in `public/`; update the `Img src` in
   `scenes.tsx` (`BrandScene`, `EndCard`) and the card header mark.
2. **Font** — in `kit.tsx`, change the google-fonts import to the brand's font
   (keep a heavy weight for keywords).
3. **Palette** — in `kit.tsx`, set `PURPLE`/accent, `*_GRAD`, `PurpleStage` gradient,
   `LightStage` tint to the brand's sampled colours.
4. **Content** — in `scenes.tsx`, replace EVERY string with scraped facts
   (hook stat, tagline, service keyword, card copy, real ratings + counts, real
   accreditations, CTA). No dummy data.
5. **Region map** — swap `public/uk.svg` for the client's region (US/EU/etc.).
6. **Audio** — run `assets/beat.py` → `public/<name>-beat.wav`; update the
   `<Audio src>` in `Composition.tsx`.
7. **Animation/transition/theme** — apply the user's Step-1 choices.

## Render
```
# draft + QA
npx remotion render Ad out/draft.mp4 --scale=0.5 --image-format=jpeg --concurrency=4
# final (with audio)
npx remotion render Ad out/final.mp4 --concurrency=4
```
Build a ffmpeg `tile` contact sheet from the draft at the beat timestamps and QA
every frame edge-to-edge before the final render.

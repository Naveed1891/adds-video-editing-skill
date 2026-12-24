# Design rules

The look that makes these videos read as professional, not "AI-generic".

## Visual system
- **Format**: 1080×1920, 30fps, ~31.2s (936 frames). Remotion.
- **Type**: one heavy grotesque for keywords (the brand's font if it has one, else
  Poppins / Inter). Keywords in Black/ExtraBold, tight tracking (-0.05em). Lead-ins
  and sub-captions in Medium grey. One type family; vary weight, not fonts.
- **Accent**: ONE accent colour at a time (the brand's own, sampled from site/logo).
  A second colour only if the user asked for "keep both".
- **The dot**: a small, FLAT accent dot (subtle shadow only — never a big glow).
  It is ONE consistent colour the whole film. It threads scenes, sits on a
  selection-box corner, becomes a chart tip / loading ring / seeds the map.
- **Selection box** (Figma motif): a thin accent rectangle that WRAPS the keyword
  (wrap the text element so it always fits), faint tint fill, white square
  corner+edge handles. Never hand-place coordinates that can clip the text.
- **Pills**: rounded accent tag for a label or `YEAR → YEAR`.
- **Cards**: white (light theme) or glass; subtle shadow + 1px border; spring in
  with a slight rotateX for depth. Represent a REAL product moment.
- **Stages**: clean flat backgrounds — no grain, no floating orbs, no heavy
  vignette. A subtle live **drift** (slow scale/translate) so nothing is static.

## Contrast & variety (so an all-light run isn't flat)
- Break the white run with 1 full-bleed **brand-colour** scene (e.g. the ratings
  proof) and 1–2 scenes on a soft **tint** of the brand colour.
- A dark UI card on a light stage is fine as an intentional "device"; a sudden,
  unmotivated full light↔dark theme flip is NOT — keep one coherent theme.

## Accuracy (critical)
- Only verifiable, scraped facts go on screen. No invented company numbers,
  balances, percentages, counts, founding years, or URLs.
- Rating scenes: use the real score AND review count from the site (e.g.
  "Trustpilot 4.8 · 23,658 reviews"). Name the source.
- Accreditations: use the exact registrations shown (e.g. ACSP, HMRC AML, ICO).
- Placeholder names like "Your Company Ltd" are fine (clearly a template), but
  pair them with real, generic status ("Incorporated at Companies House"), not a
  fabricated registration number.
- End-card: a real CTA ("Start today"), not a made-up URL unless it's the actual site.

## Motion (make it feel designed)
- Every scene has a slow push-in/drift. Keyword letters rise out of a mask,
  staggered. Cards spring in with depth. Pills/stars pop. Selection boxes wipe.
- Transitions land on the beat; see animation-styles.md for the menu.

## QA checklist (before final render)
- Render a draft (scale 0.5) and a contact sheet at the beat timestamps.
- Check EVERY scene edge-to-edge: no text touching/over the 1080 width. For
  left-aligned big words keep start x≈72 and width ≤ ~900px (shrink font if not).
- Keyword-only scenes (hook, single keywords): vertically centred unless the
  layout is a full composition (card scenes keep their own balance).
- Nothing static; dot one colour; one accent; one theme; facts all real.
- If given a reference reel, extract matching-timestamp frames and compare.

# Beat sheet (12 scenes, ~31.2s)

The default structure. Keep the rhythm; swap the content for the client + topic.
Timings are in `template/timeline.ts` (frames @30fps). Mark which scenes get the
brand-colour / tint treatment for contrast (see design-rules).

| # | Scene (key) | ~time | Purpose | Content source |
|---|---|---|---|---|
| 1 | hook | 0–3s | Big stat + selection box + pill | A real headline stat ("10K+ businesses"), a real year range |
| 2 | brand | 3–5.5s | Tagline, then LOGO zoom-out | Scraped tagline / "authorised …"; the supplied logo |
| 3 | wedo | 5.5–7s | "we do / <service>" + box | The chosen topic as the keyword |
| 4 | formation* | 7–10s | Product card for the service | A realistic "done" card for the topic (no fake IDs) |
| 5 | flip | 10–11s | Transition bridge | The dot travels/ripples (style-dependent) |
| 6 | compliant | 11–13s | A second keyword | A key benefit/service word |
| 7 | proof | 13–16s | **Brand-colour** ratings scene | Real Trustpilot/Google scores + counts |
| 8 | banking* | 16–19s | Service card + payoff word | A real product card (no fake money) |
| 9 | accreditation | 19–21s | Trust badges (**tint**) | Real registrations/accreditations |
| 10 | growing | 21–23s | Dot-grid "and growing" | A real reach/scale line |
| 11 | finale | 23–29s | Region dot-map + CTA | UK/region map + "Your <thing> starts here" |
| 12 | endcard | 29–31.2s | Logo + CTA | Logo (above its slogan) + real CTA, no fake URL |

\*Scenes 4 and 8 are "card" scenes — adapt the card UI to the topic:
- **LLC / Ltd formation** → "Registered" status card (company name placeholder,
  "Incorporated at Companies House/State", verified Name/Director/Address chips).
- **EIN / ITIN** → an application/approved card (status "Approved", agency name,
  masked reference, next-step chips) — no real/fake SSN-like numbers.
- **VAT / accounts** → a filing/calendar card (deadlines met, filings list).
- **Banking / payments** → multi-currency card (currencies + "Active", NO amounts).

## Mapping tips per topic
- The **hook** stat and **proof** scene must use the site's real numbers.
- The **wedo** keyword = the topic (one or two words, big).
- The **accreditation** chips = the exact bodies the site lists.
- The **finale** map = the region the service targets (US map for US LLC/EIN/ITIN,
  UK map for Ltd; swap the SVG in `public/`).
- The **endcard** uses the supplied logo; CTA reflects the topic ("Form your LLC
  today", "Get your EIN", etc.).

Adjust scene count/length for the topic, but keep: hook → brand → service →
card → proof → card → trust → finale → logo.

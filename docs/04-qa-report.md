# Version 2 — Browser testing report

## Environments
- **Headless Google Chrome (Playwright), software WebGL** — full page at 1440×900, 1366×800, 820×1180, 390×844, 360×740; scripted interactions; reduced-motion, WebGL-disabled and JS-disabled runs. The client's image host is blocked in this environment, so image fallbacks were exercised there.
- **Your Chrome (Claude in Chrome), real GPU** — 3D bowl scene and real product photos: **60 fps** in hero and during a full 30,000-grain pour; powder colours checked side-by-side against the client's caseinate, Prota-Min and iron photos (`screenshots/real-gpu-*.jpg`).

## Automated checks — all passing, 0 JavaScript errors
Curtain clears and hero copy is visible · menu opens with focus inside, background `inert`, Esc closes, link navigates and closes · body tone is night at top, day after the hero · chapter "See all" filters the library (4 in Pharma & API) and selects the tab · chapter feature opens the product sheet scoped to its division; Next/ArrowLeft step correctly; Esc closes; focus returns to the opener; scroll unlocks · library: 33 items, Prev disabled at start, Next scrolls, arrow keys move tabs, search "iron" → Iron Supplements, nonsense → empty state · sheet from the rail → "Enquire" pre-fills product + CoA/MSDS · form blocks empty submit and flags name/email/message; valid submit composes the correct mailto · "Request documents" ticks all seven · 0 broken anchors · 0 images without alt · 1 H1 · 0 px horizontal overflow on desktop and mobile.

## Refinement passes
**Pass 1 — Visual identity & composition**
- Italic tagline collided with the giant wordmark → moved into the hero copy column.
- Bowl overlapped the right-hand hero copy → three-column hero footer leaving the centre to the bowl.
- Grains too small, so the inside of the bowl showed through as white specks; strata looked "candy" → larger, denser grains, dithered stratum edges, and a matte mound underlay.
- Chapter bowl cut off at the right edge → repositioned and rescaled.
- Bodoni hairlines at display sizes made "H" read as "I l" → fixed optical size 28 for headings.
- ECOCERT/HACCP overflowed their seals → smaller set for long names. Method blob crossed the lede; footer descender hit the rule → both fixed.
- Long featured-product names wrapped to four lines → name and spec stacked.

**Pass 2 — Animations & interactions**
- Phones: bowl covered the copy and the wordmark ran off-screen → raycast fit into the measured free band; wordmark resized (checked at 390 and 360 wide, plus tablet).
- Menu type too large for 800 px-tall screens → height-aware size.
- Seven seals stacked in a tall two-column list on phones → compact three-across grid.

**Pass 3 — Responsiveness, functionality, performance**
- With JS off the static bowl was hidden → shown by default, hidden only once JS runs. Curtain has a 4.5 s inline failsafe, so it can never trap the page if a script fails.
- Real-GPU check showed the clearcoat reflections washing the emerald to pale celadon → glaze material re-tuned and verified by pixel sampling.
- Reduced motion: no curtain, instant scroll, instant pours. WebGL off: SVG bowl, no errors.

## Known limitations
- Full page with real photos was not rendered in one pass in your Chrome: your Chrome can't reach the build environment, and the client's domain blocks the CDN scripts. The 3D scene and photos were verified there separately; the full page in headless Chrome.
- Not tested on Safari/iOS or Firefox. `color-mix()`, `:has()` and `inert` need Safari 16.4+ / Firefox 112+. Older browsers lose only cosmetic touches: bar tint, checked-pill styling, menu inert.
- Product photos are low resolution (see asset inventory).
- Enquiry form has no backend (composes an email/WhatsApp message).

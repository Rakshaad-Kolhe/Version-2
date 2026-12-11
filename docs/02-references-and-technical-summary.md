# Version 2 — References studied & technical summary

## References studied (principles only — nothing copied)
| Reference type | What we took from it |
|---|---|
| Luxury maisons' raw-material storytelling (perfume houses' "ingredient" pages, tea and spice ateliers) | Treat each raw material as a precious specimen; one hero object; generous negative space |
| Fashion / beauty editorial sites using didone type (Bodoni/Didot + geometric sans) | Oversized display serif layered behind an object; sans for all UI; sentence-case restraint |
| Awwwards-featured WebGL product sites (scroll-driven single hero object, e.g. product-launch microsites) | Keep one 3D object alive through the scroll and let it *change state* rather than adding more objects |
| Organic-contemporary brand sites (botanical skincare, plant-based food) | Ivory/sage daylight palette, blob-masked shapes, asymmetric two-column compositions, soft section transitions |
| Pharmacopoeia / apothecary labels & engraved certificates | Gilt seals for certifications, ledger table for awards |
| B2B ingredient catalogues | Filterable library, spec-first product sheets, documents on request |

## Architecture
Static site, no build step: `index.html`, `css/styles.css`, `js/main.js`, `js/scene.js`, `js/data.js`; vendored three.js r170, GSAP 3.12.5 + ScrollTrigger (from V1, unchanged), self-hosted Bodoni Moda + Jost (OFL). Independent of Version 1 — nothing is shared at runtime.

## 3D: the bowl (`js/scene.js`)
- **Bowl:** two `LatheGeometry` meshes from hand-drawn profiles — an outer porcelain body with a jade-emerald glaze (`MeshPhysicalMaterial`, light clearcoat) and an inner pale glaze — plus metallic gold rim and foot rings (`TorusGeometry`, metalness 1). PMREM `RoomEnvironment` reflections, warm key light, champagne rim light, canvas-generated contact shadow.
- **Powder:** 30,000 GPU points (13,000 on phones) on a mound surface with slope normals; custom `ShaderMaterial` draws each grain as a tiny shaded sphere. A matte lathe underlay in the mound's shape fills gaps so they read as depth.
- **Colour changes:** each grain carries `from`/`to` colours; one uniform drives a top-down "pour" — grains near the peak change first and hop slightly as they do. Mid-pour changes bake the on-screen state, so nothing jumps.
- **States:** hero = six strata (one per division); chapters = the active division's powder, sampled from the client's photos.
- **Champagne motes:** 180 additive points drifting upward, fading out as you leave the hero.
- **Layout:** desktop — centred under the wordmark, then travels to the right column for chapters. Phones — a raycast places the bowl's centre in the measured empty band between the wordmark and the hero copy, and scales to fit it.
- Rendering pauses after the chapters. Fallback: static SVG gilt bowl when WebGL or JS is unavailable.
- **Measured: 60 fps** in hero and during a full pour on a desktop GPU in Chrome (1536×782 @1.25×).

## Motion language
One orchestrated load moment (emerald curtain → wordmark rises → copy settles). Scroll-driven: night → day background blend, bowl travel, powder pours. Everything else answers the visitor: circular clip-path reveals for the menu (from the Menu button) and product sheets (from the clicked specimen), arch-to-inverted-arch hover on library plates, gilt underline sweeps. `prefers-reduced-motion` removes curtain, pours, reveals and smooth scroll; the bowl still changes colour instantly.

## Interactions
Full-screen menu (focus moved in, `inert` background, Esc closes) · chapters with featured products (open the product sheet scoped to that division) and "See all N in the library" (filters the rail) · library tabs (ARIA tabs, arrow keys), search with empty state, horizontal rail with snap, prev/next buttons (auto-disable), mouse drag-to-scroll · product sheet on native `<dialog>` with previous/next and arrow-key stepping, focus return · "Enquire about this ingredient" pre-fills the form with product + CoA/MSDS · documents button ticks all seven document types · form validation → composed email / WhatsApp (no backend).

## Responsive
Breakpoints at 960 / 860 / 640 / 560 px; tested at 1440×900, 1366×800, 820×1180 (tablet), 390×844, 360×740. No horizontal overflow at any size.

## Accessibility & SEO
Skip link, one H1, logical headings, AA contrast for all text (see design-system doc), visible gilt focus outlines, labelled fields, live counts, table semantics for awards, alt text on all photos, `noscript`-safe content, title/description/Open Graph.

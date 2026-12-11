# Version 2 — Concepts, Palettes & Design System

## What defines Version 1 (and must not carry over)
Cool porcelain ground · brand-violet ink · Bricolage Grotesque + Source Serif · left-headline / right-molecule hero · ball-and-stick molecule that morphs through 5 states on a sticky stage with floating step cards · division list-index · uniform product grid + side drawer · inline top nav. Version 1's idea is **the chemistry**. Version 2 needs a different idea, not a different colour.

## The product truth Version 2 starts from
Almost everything Chaitanya ships is a **fine powder** — and the client's own photos show those powders have real, distinct colours: ivory caseinates and collagen, golden-tan HVP and malt, **mint-green** Prota-Min micronutrient chelates, red-brown iron polymaltose, pale-gold yeast extracts and peptones. Luxury ingredient houses (perfumers, tea houses, spice ateliers) present raw materials as precious specimens. Version 2 treats Chaitanya's powders the same way: **the ingredient is the hero object.**

---

## Direction A — Emerald Luxury: "The Ingredient Atelier"
A deep-emerald, champagne-gilded world. Bodoni display type, generous negative space, one glazed emerald porcelain bowl with a gold rim holding a mound of powder rendered as tens of thousands of grains. Products shown as gilded specimens; certifications as embossed seals; awards as an engraved ledger.
- **3D:** procedural lathe-turned bowl (glazed ceramic + gold rim), GPU point-cloud powder mound, slow champagne dust motes. Powder colour changes per division.
- **Risk:** all-dark luxury can feel heavy and corporate-B2B buyers need readable spec content.

## Direction B — Organic Contemporary: "Field to Formulation"
Warm ivory, sage and stone. Organic blob-masked imagery, asymmetric editorial layouts, a soft hand-drawn line system following raw material (soy, milk, yeast, minerals) to finished powder. Large, airy product imagery; transitions that "breathe".
- **3D:** soft sculpted organic forms (seed/pebble shapes) with sheen materials floating in natural light.
- **Risk:** the client's product photos are low-resolution (≤ 400 px), so a layout dependent on huge photography would expose them; abstract pebbles say little about the actual products.

## Direction C — Futuristic Industrial: "Precision Plant"
Forest green and graphite, brushed-metal surfaces, a procedural spray-dryer tower cut-away with luminous flow lines; data-forward spec panels.
- **3D:** cut-away spray-dryer with animated particle flow, metallic shaders.
- **Risk:** the client has no plant photography to back up a technology-heavy story; reads colder than the brand ("vitality, life") and drifts toward the dark-tech look we're avoiding.

## Evaluation (1–5)
| Criterion | A Emerald Luxury | B Organic Contemporary | C Futuristic Industrial |
|---|---|---|---|
| Brand suitability ("vitality, life"; technologists in food tech & microbiology) | 4 | 5 | 2 |
| Product compatibility (powders, real colours) | 5 | 3 | 3 |
| Visual uniqueness vs V1 & category | 5 | 4 | 3 |
| Premium appearance | 5 | 4 | 4 |
| Typography potential | 5 | 4 | 3 |
| Layout potential | 4 | 5 | 3 |
| 3D opportunity (honest to products) | 5 | 2 | 4 |
| UX / readability of B2B spec content | 3 | 5 | 4 |
| Mobile adaptability | 4 | 5 | 3 |
| **Total** | **40** | **37** | **29** |

## Selected: A × B hybrid — "The Ingredient Atelier, in daylight"
Emerald Luxury supplies the **hero, the 3D object, the type and the gilded details**; Organic Contemporary supplies the **daylight ivory/sage reading environment, asymmetric editorial layouts and organic shapes**. The page literally moves from an emerald night-time hero into warm daylight as you scroll — the bowl travels with you and refills with each division's powder. This keeps the drama where it earns attention and keeps the 33-product catalogue readable.

---

## Palette exploration

### Palette A — Emerald & Ivory (selected, with B's sage family)
| Role | Name | HEX |
|---|---|---|
| Primary | Emerald | `#1F5C45` |
| Primary deep (hero / bands) | Forest night | `#0D2B22` |
| Secondary | Sage | `#9FB29A` |
| Secondary light | Pale sage | `#DDE4D6` |
| Accent | Champagne gold | `#C2A26A` |
| Accent light (on dark) | Champagne | `#E6D3A8` |
| Main background | Ivory | `#F4EFE4` |
| Secondary background | Stone | `#E8E1D2` |
| Surface | Linen | `#FBF8F1` |
| Heading colour | Emerald ink | `#123D2F` |
| Body text | Charcoal moss | `#2A322D` |
| Muted text | Olive grey | `#5D665D` |
| Border | Sand line | `#D5CBB6` |
| Gradients | Hero: `#0D2B22 → #16453A` radial; Night→day transition: `#0D2B22 → #F4EFE4`; Gilt: `#A8874F → #E6D3A8 → #A8874F` |
Measured contrast (WCAG 2.1): Emerald ink on Ivory 10.6:1, Charcoal moss on Ivory 11.5:1, Champagne on Forest night 10.3:1, Champagne gold on Forest night 6.3:1, Ivory on Emerald 6.8:1, Olive grey on Ivory 5.2:1, Olive grey on Stone 4.6:1. All pass AA for body text.

### Palette B — Sage & Sand
| Role | HEX |
|---|---|
| Primary — Botanical green | `#3E6B4F` |
| Secondary — Sage | `#B5C2A6` |
| Accent — Terracotta clay | `#B96F4A` |
| Main bg — Sand | `#EFE8DA` |
| Secondary bg — Oat | `#E3D9C5` |
| Surface — Cream | `#F8F3E8` |
| Headings — Deep botanical | `#22392B` |
| Body | `#3A3F36` |
| Border | `#CFC3A9` |
| Gradients | `#EFE8DA → #DCE3CF`; `#3E6B4F → #22392B` |
Rejected as primary: the clay accent drifts toward the generic "cream + terracotta" look, and there's no depth for the 3D object to glow against.

### Palette C — Forest & Champagne (industrial)
| Role | HEX |
|---|---|
| Primary — Forest | `#173A2D` |
| Secondary — Graphite | `#2B302E` |
| Accent — Champagne metal | `#CBB58A` |
| Signal — Muted mint | `#7FC3A1` |
| Main bg — Off-white | `#F2F2EE` |
| Secondary bg — Warm grey | `#D9D7D0` |
| Surface — Graphite 2 | `#363C39` |
| Headings | `#101A15` |
| Body | `#3C4440` |
| Border | `#C5C3BB` |
| Gradients | `#173A2D → #2B302E`; brushed metal `#9A8E73 → #E1D4B5 → #9A8E73` |
Kept for Direction C only.

### Division powder colours (sampled by eye from the client's own product photos)
| Division | Powder | Grain colours |
|---|---|---|
| Nutraceuticals | Caseinate / collagen ivory | `#EFE7D3` `#D9CDAE` |
| Seasoning | HVP / malt golden tan | `#CFA866` `#A97C3F` |
| Agriculture | Prota-Min chelate mint | `#A8D5BA` `#79B492` |
| Feed | Protein Digest beige | `#DCCB9E` `#B9A26B` |
| Pharma & API | Iron polymaltose red-brown | `#7A3522` `#A0573A` |
| Culture media | Yeast-extract pale gold | `#E6D28F` `#C6AC63` |

## Typography
- **Bodoni Moda** (variable, optical sizes 6–96) — display. High-contrast didone: the vocabulary of luxury houses and of old pharmacopoeia labels. Set large, tight, mostly regular weight; italics used for whole lines (sub-heads, captions), never to accent a single word.
- **Jost** (variable) — UI and body. A geometric humanist sans in the Futura tradition; Bodoni + Futura is the classic fashion pairing, and Jost's warmth keeps it organic. Body 17–18 px / 1.65, sentence case throughout.
- Scale: 96 / 64 / 44 / 30 / 22 / 18 / 15 (≈ perfect fourth), display line-height 0.95–1.0, body 1.65.

## Layout philosophy
Editorial and asymmetric: a 12-column grid used off-centre (content columns 1–7 or 6–12, rarely centred), oversized type that bleeds, full-bleed colour bands, one pinned storytelling sequence (division chapters), one horizontal rail (the ingredient library), and an engraved-ledger table for awards. No uniform card grids.

## Principles
1. The powder is the protagonist — every visual returns to the real ingredient.
2. Night to day — emerald drama for the first impression, daylight for reading.
3. Gilt sparingly — gold only on rims, seals and the active state.
4. Motion answers the visitor — one curtain-and-reveal on load, scroll-driven bowl, everything else on interaction.

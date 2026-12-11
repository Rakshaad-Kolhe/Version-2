# Version 2 — Asset inventory

Company facts and assets were not re-scraped; Version 2 reuses the verified intelligence from Version 1 (`../version-1/docs/01-company-intelligence.md`) and copies its product dataset into `js/data.js`.

## Client assets reused (hot-linked from wlimg.com — self-host before launch)
| Asset | Use in V2 |
|---|---|
| Logo lock-up (430×76) | Leaf-and-diamond mark only, cropped into a gilt-ringed ivory seal in the bar |
| 29 product photos | Round specimen dishes in chapters (56 px), library plates (≤ 190 px) and product sheets (≤ 300 px). Same verified crops as V1 (quadrant containing the actual powder). 4 listings without a usable photo show a powder-coloured gradient dish instead |
| Powder colours | Sampled by eye from those photos to drive the 3D bowl and division accents (caseinate ivory, HVP/malt tan, Prota-Min mint, Protein Digest beige, iron red-brown, yeast-extract gold) |

## New assets created for V2
- Procedural bowl, powder mound, motes (code only, `js/scene.js`)
- SVG fallback bowl, three method line drawings, favicon (inline)
- CSS-only seals, organic blobs and arch plates
- Fonts: Bodoni Moda, Jost — SIL OFL, self-hosted

No stock photography, no third-party imagery.

## Image resolution note
The source photos are 82–400 px wide, and the quadrant crops are about half that. They hold up at chapter and library sizes but look soft in the product sheet on high-DPI screens. New photography (each powder in a dish, top-down, ≥ 2000 px) would slot straight into the dish component.

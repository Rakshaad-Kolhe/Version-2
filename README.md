# Chaitanya Agro Biotech — Version 2: "The Ingredient Atelier, in daylight"

Emerald Luxury × Organic Contemporary. An emerald night-time hero with a lathe-turned porcelain bowl of 30,000 powder grains that travels into a warm ivory "daylight" page and refills with each division's real powder colour.

## Run
```bash
cd version-2
python3 -m http.server 8082      # then open http://localhost:8082
```
Needs a local server (ES modules). Libraries and fonts are vendored; product photos and logo load from the client's current image host (internet required).

## Files
```
index.html        page + SEO/OG
css/styles.css    design tokens and all styles
js/data.js        products, divisions (+ powder colours), awards, documents
js/main.js        menu, night→day, chapters, library rail, product sheet, form
js/scene.js       three.js bowl + powder
vendor/ fonts/    three r170, GSAP 3.12.5, Bodoni Moda, Jost
docs/             concepts & design system, references & tech, assets, QA, screenshots
```

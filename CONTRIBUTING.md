# Contributing

MocktailKit is one self-contained `index.html` plus documentation. That
simplicity is a feature; contributions should protect it.

## Ground rules

- **One file app.** No build step, no framework, no backend. Inline CSS/JS,
  localStorage only, works from a static host or a double-clicked file.
- **Warm editorial design.** Ivory paper, espresso ink, bronze/amber/
  terracotta/ruby accents. No plain violet, green or blue themes.
- **Plain language.** Every new control needs a "What this means" helper.
- **No pictographic emoji.** Inline SVG icons only.
- **Maths must stay honest.** If you change a formula, update the README
  formula table, the relevant guide (`BALANCE.md`, `BATCHING.md`,
  `SYRUPS.md`) and the QA assertions in the same change.

## Before you send a change

1. Run the QA suite: `node qa-test.js` (jsdom; 96 assertions at last count).
2. Extract the inline script and `node --check` it.
3. Hand-verify the default batch: Pomegranate Spritz, 12 servings, 100%,
   cubes → 240 ml a glass, 2.88 L total, 2 soda bottles, 6 lemons, 1.4 kg
   ice, 216 g sugar, ₹660, ratio 1.00 Balanced, 276 ml after melt.
4. Check the page at a narrow phone width and with reduced motion on.

New recipes are welcome if they follow the juice + syrup + citrus + soda
structure and include garnish, sugar and a realistic per-glass cost.

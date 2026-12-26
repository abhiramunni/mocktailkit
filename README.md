# MocktailKit — Zero-proof, full celebration

Plan zero-proof party drinks without guessing: pick one of eight recipes, set
how many glasses you are pouring and how sweet you like them, and MocktailKit
works out the exact batch — juice, syrup, fresh citrus, soda bottles, lemons,
ice, sugar and estimated cost.

**Live app:** https://abhiramunni.github.io/mocktailkit/

## Features

- **8 recipes** on a snap-scroll rail: Pomegranate Spritz, Citrus Sunset,
  Mint Lemonade, Ginger Sparkler, Watermelon Cooler, Pineapple Basil Fizz,
  Kokum Sharbat Cooler and Cucumber Garden Cooler.
- **Bar-counter layout** — controls on the left, a layered-glass visual with
  animated bubbles in the centre, and a shopping ledger on the right. All
  three update together.
- **Servings 1–50** (slider + number), **sweetness 50–150%** in 5% steps, and
  **ice style** (cubes 120 g, crushed 150 g, big block 90 g per glass).
- **Sweet–tart balance meter** based on the syrup-to-citrus ratio, with a
  plain-language verdict: Bright & tart, Balanced, or Sweet & soft.
- **4 party presets**: New Year's Eve, Family Lunch, Kids' Party and
  Sunset Terrace.
- **Syrup maker** for classic 1:1 and rich 2:1 syrup, with water, yield and
  fridge life, plus eight flavour-steeping ideas.
- **Party prep checklist** (8 items, progress ring, remembered between visits),
  a **6-question balance quiz** with explanations and a saved best score, and
  a **saved-batches shelf** (two removable samples included).
- **Copy shopping list** button (clipboard with a fallback) for pasting into
  any notes or chat app.
- Six plain-language guides, a 3-step onboarding coach, a cinematic intro
  (quick on return visits, tap to skip), and a two-tap erase-everything.
- Warm editorial design (ivory paper, espresso ink, bronze/amber/terracotta/
  ruby), Fraunces + Inter, Ken Burns photography, full keyboard focus states,
  aria labels, and `prefers-reduced-motion` support.

## How the maths works

| Quantity | Formula |
| --- | --- |
| Syrup per glass | recipe syrup × sweetness ÷ 100 |
| Per-glass volume | juice + syrup per glass + citrus + soda |
| Ingredient totals | per-glass amount × servings (shown in litres from 1000 ml) |
| Total batch | per-glass volume × servings ÷ 1000, in litres |
| Soda bottles | soda total ÷ 750 ml, rounded up |
| Lemons | citrus total ÷ 30 ml per lemon, rounded up |
| Ice | servings × ice per glass (120/150/90 g), in kg |
| Sugar in batch | recipe sugar × servings × sweetness ÷ 100, rounded |
| Cost | recipe cost per glass × servings |
| Balance ratio | syrup per glass ÷ citrus; under 0.7 Bright & tart, 0.7–1.4 Balanced, over 1.4 Sweet & soft |
| After ice melt | per-glass volume × 1.15, rounded (ice adds about 15% water) |

Syrup maker: classic 1:1 uses water equal to the sugar weight and yields
about sugar × 1.5 ml, keeping 2 weeks in the fridge; rich 2:1 uses half the
water, yields about sugar × 1.15 ml, and keeps 4 weeks.

### Hand-checked default

Pomegranate Spritz, 12 servings, 100% sweetness, cube ice:

- Per glass 240 ml (120 juice + 15 syrup + 15 citrus + 90 soda)
- Juice 1.44 L, syrup 180 ml, citrus 180 ml, soda 1.08 L
- Whole batch 2.88 L; soda bottles ceil(1080/750) = 2
- Lemons ceil(180/30) = 6; ice 12 × 120 g = 1.44 kg, shown as 1.4 kg
- Sugar 216 g; cost ₹660 total, ₹55 a glass
- Balance ratio 15/15 = 1.00, Balanced; after ice melt ≈ 276 ml a glass

These numbers are asserted by `qa-test.js` (96 assertions, jsdom).

## Privacy

No backend, no signup, no analytics. Everything — checklist ticks, quiz best
score, saved batches, intro/coach flags — is stored only in your browser
under the `mocktailkit_v1` localStorage key. Erase everything from the footer
at any time. Costs and sugar figures are home-party estimates, not lab values.

## Tech

One self-contained `index.html` (inline CSS/JS, Google Fonts, two WebP
photos with graceful fallbacks). Open it in any modern browser, or serve the
folder statically. MIT licensed — see `LICENSE`.

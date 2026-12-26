# Troubleshooting

**The intro keeps showing in full.**
The quick version appears once the app has saved its `mocktailkit_v1` flag.
Private/incognito windows forget storage between visits, so the full intro
(about 2.6 seconds, tap to skip) returns there. That is expected.

**My saved batches disappeared.**
Saved data lives in one browser's localStorage. A different browser, a
different device, cleared site data, or the footer's "Erase everything" all
start fresh — with the two sample batches restored only on a truly first run.

**The copy button did nothing visible.**
Some browsers only allow clipboard access on secure (https) pages. The app
falls back to a temporary text field and still shows "Shopping list copied".
If your browser blocks both, the ledger on screen has every number the list
would contain.

**The balance meter disagrees with my tongue.**
It only sees syrup versus citrus. Sweet juice, tart kokum or very ripe fruit
shift real balance without moving the ratio — see `BALANCE.md`. Adjust the
sweetness slider to taste; the meter is a guide, not a judge.

**Numbers look odd at extreme servings.**
At 50 glasses, totals get wedding-sized (12.00 L for Pomegranate Spritz).
That is correct arithmetic. Split big batches across jugs and add soda per
glass to keep the fizz alive (`BATCHING.md`).

**Photos are missing.**
The two WebP images hide themselves if they fail to load; every feature
still works over the gradient backdrop. Check that
`mocktailkit-hero.webp` and `mocktailkit-flatlay.webp` sit beside
`index.html`.

**Fonts look different offline.**
Fraunces and Inter load from Google Fonts; offline, the page falls back to
Georgia and system sans. Layout and maths are unaffected.

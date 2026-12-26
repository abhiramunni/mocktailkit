# Batching without flat fizz

Batching is multiplication; fizz is timing. Keep those two ideas separate and
every party drink tastes freshly made.

## The maths

Ingredient total = per-glass amount × servings. MocktailKit shows totals in
millilitres, switching to litres at 1000 ml (1440 ml juice reads as 1.44 L).
Two things are rounded up to whole shopping units:

- **Soda**: 750 ml bottles, rounded up. 1.08 L of soda needs 2 bottles.
- **Lemons**: one lemon ≈ 30 ml juice, rounded up. 180 ml needs 6 lemons.

Ice is servings × 120 g (cubes), 150 g (crushed) or 90 g (big block),
shown in kilograms: 12 cube-ice glasses = 1.44 kg, displayed as 1.4 kg.
Buy about a third more ice than the ledger says; it always runs out first.

## The method

1. **Ahead of time**: mix juice, syrup and citrus in a jug. Chill it. This
   base keeps happily for a day in the fridge.
2. **At serving**: fill glasses with ice, pour the base two-thirds full,
   top with soda poured gently down the side, stir once.
3. **Never** add soda to the stored base, and never stir a fizzy batch hard —
   both knock the gas out and the whole jug tastes tired within the hour.
4. Keep one unopened soda bottle back for topping up glasses later; a fresh
   splash revives a drink that has sat.

## Scaling sanity checks

- 50 glasses of Pomegranate Spritz = 12.00 L total, 6.00 L juice, 6 soda
  bottles (4.50 L ÷ 750 ml), 25 lemons, 6.0 kg cube ice, ₹2750. That is a
  wedding-scale jug; split it across two jugs so it stays cold.
- Small batches (1–4 glasses) are easier made glass-by-glass; the ledger
  still tells you exactly what to buy.
- The after-melt figure (per glass × 1.15) is the size guests actually
  drink — 240 ml becomes about 276 ml once the ice joins in.

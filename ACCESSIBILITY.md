# Accessibility

MocktailKit aims to be usable by everyone at the party, including the person
holding the phone in bright sunlight with one hand.

- **Plain language everywhere.** Every control carries a "What this means"
  helper line; guides avoid bartender jargon.
- **Keyboard support.** All interactive elements are real buttons, inputs and
  selects with visible focus outlines. The intro can be dismissed with
  Enter, Space or Escape, as well as by tapping.
- **Labels.** Sliders, number inputs, selects, checkboxes and the recipe
  rail all carry aria labels; the glass visual has a text description and a
  caption stating the per-glass volume and garnish.
- **Live regions.** Copy confirmations and quiz explanations use
  `aria-live="polite"` so screen readers announce them.
- **Reduced motion.** `prefers-reduced-motion` collapses the intro, Ken Burns
  drift, bubbles and reveal animations to near-instant.
- **Colour.** Espresso ink (#2b1a12) on ivory paper (#faf3e7) gives strong
  contrast; verdicts are always words, never colour alone, and the balance
  meter is paired with its numeric ratio.
- **Touch targets.** Recipe cards, preset chips and quiz options are large;
  the layout collapses to a single column on narrow screens.
- **No emoji dependence.** Icons are inline SVG; meaning never relies on a
  pictograph rendering correctly.

Found a barrier? Open an issue — see `CONTRIBUTING.md`.

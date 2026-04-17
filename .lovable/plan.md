

## Plan: Fix Button Flash on First Load

### Problem
On first paint, the rotating gradient pseudo-elements briefly cover the button's black interior because `.btn-glow` doesn't establish a stacking context. The pseudos use `z-index: -1`, which escapes upward until layout settles, causing the "no black background" flash the user sees for a moment after load.

### Fix

**File: `src/index.css`** — single small change to `.btn-glow`:

1. Add `isolation: isolate` to `.btn-glow` so the `z-index: -1` on the pseudo-elements is contained inside the button's stacking context. The black background of the button then sits reliably above the rotating conic gradient from the very first paint.
2. This does **not** clip the blurred `::after` glow (only `overflow: hidden` would clip it), so the soft ambient halo around the button is preserved.
3. No changes to the gradient, animation duration (5s), colors, or any other component — purely a stacking-context fix.

### Result
The button renders exactly like the uploaded reference image immediately on first load: solid black interior, crisp animated green/purple border, soft outer glow — no flash, no delay.


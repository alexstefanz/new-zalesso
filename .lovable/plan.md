## Problem

In the current hero, the 6 service icons are clustered on angles 140°–220° (only an 80° spread) at radius 54%. That makes them stack almost vertically on the left edge of the portrait instead of tracing the circle's curve. The arc reads as a flat column, not a semicircle.

## Fix (Hero.tsx only)

1. **Widen the angular spread** so icons follow the curve top-to-bottom:
   - New angles evenly spaced across a ~180° arc on the left half of the circle: `110°, 138°, 166°, 194°, 222°, 250°` (top → bottom).
   - Order kept top→bottom: Vibe Coding, Video Editing, Performance Optimisation, Graphic Design, E-Commerce, Website Design (matches the reference screenshot).

2. **Tune the radius** so each icon sits just outside the visible circle edge (portrait is `object-contain` in an aspect-square box, so the circle radius ≈ 50% of the container):
   - `RADIUS_PCT = 56` — a hair outside the circle, consistent for every icon.

3. **Keep everything else intact**: portrait size, text column, floating animation, liquid-glass tiles, labels. No layout, typography, or color changes.

### Technical detail

```ts
// src/components/Hero.tsx
const skillDefs = [
  { icon: Code2,       label: "Vibe Coding",              angle: 110, floatDelay: 0   },
  { icon: Film,        label: "Video Editing",            angle: 138, floatDelay: 0.2 },
  { icon: Zap,         label: "Performance Optimisation", angle: 166, floatDelay: 0.4 },
  { icon: Palette,     label: "Graphic Design",           angle: 194, floatDelay: 0.6 },
  { icon: ShoppingBag, label: "E-Commerce",               angle: 222, floatDelay: 0.8 },
  { icon: Globe,       label: "Website Design",           angle: 250, floatDelay: 1.0 },
];
const RADIUS_PCT = 56;
```

Result: icons form a clean, evenly-distributed arc hugging the left half of the circle, from upper-left down to lower-left — matching the reference layout.
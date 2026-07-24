## Reposition icons in a semicircle + widen hero banner

### Hero container (`src/components/Hero.tsx`)
- Change hero inner wrapper from `max-w-[1250px]` to a wider fluid width (`max-w-[1600px] 2xl:max-w-[1800px]`) with larger horizontal padding, so both columns get more breathing room.
- Increase column gap on large screens (`xl:gap-32 2xl:gap-40`) and keep the two-column grid.

### Icons arranged in a true left semicircle
Position the 6 skill icons on a semicircle to the **left** of the portrait using trig-based coordinates instead of hand-tuned percentages. Angles distributed evenly on the left half (from ~120° to ~240°, i.e. covering top-left → far-left → bottom-left):

```text
        (1) 120°
   (2) 150°
(3) 180°  ← portrait center
   (4) 210°
        (5) 240°
        (6) middle-outer
```

Implementation:
- Replace the `pos` object with `angle` (degrees) per skill.
- Compute position with `left = 50% + cos(angle) * radius`, `top = 50% + sin(angle) * radius`, translated by `-50%, -50%` so the icon center sits on the arc.
- Radius sized as a percentage of the portrait container (≈ 62–68%) so it scales naturally with the portrait's responsive width.
- 6 icons evenly spaced across the 120°→240° arc (step = 24°).

### Icon sizing so all 6 fit cleanly
- Reduce icon tile from `w-14 h-14 lg:w-20 lg:h-20` to `w-12 h-12 lg:w-16 lg:h-16` and inner glyph to `w-4 h-4 lg:w-6 lg:h-6`.
- Keep the label under each tile but shrink to `text-[9px] lg:text-[11px]` and constrain width (`max-w-[90px]`) with `text-center` so long labels like "Performance Optimisation" don't collide with neighbors.

### Portrait
- Keep portrait sizes but allow it to grow slightly at 2xl (`2xl:w-[640px] 2xl:h-[640px]`) now that the banner is wider.

### Right column typography
- Bump name to `2xl:text-9xl` and subtitle to `2xl:text-3xl` to balance the wider layout.

### Mobile
- Unchanged: mobile still shows the 3-column icon grid below the portrait.

No changes to Navbar, content, or business logic.

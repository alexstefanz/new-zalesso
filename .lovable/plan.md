## Goal
Replace the current 3-column grid in `src/components/ProjectsSection.tsx` with a large horizontal slider that shows 3 project cards per view, with the 4th card partially visible on the right (peek), matching the reference image.

## Changes

**File: `src/components/ProjectsSection.tsx`**

1. Remove the `grid grid-cols-...` wrapper. Break out of the `max-w-7xl` container so the slider can extend to the right edge of the viewport for the peek effect (title stays inside container).
2. Build a horizontal Embla-based slider (Embla is already used elsewhere in the project for the client marquee):
   - `align: 'start'`, `loop: true`, `dragFree: false`, `containScroll: 'trimSnaps'`.
   - Each slide width: `flex: 0 0 calc((100% - 3*gap) / 3.25)` on desktop → shows 3 full + ~25% of the 4th.
   - Responsive: mobile `flex: 0 0 85%` (1 card + peek), tablet `flex: 0 0 calc((100% - gap) / 2.25)` (2 + peek), desktop `3.25` cards.
   - Gap ~24px between slides.
3. Keep existing card visuals (aspect-video image, overlay, hover glow, location kicker, name). Cards keep linking to `/project/${slug}`.
4. Add slider controls below title, right-aligned:
   - Prev / Next arrow buttons styled as circular liquid-glass icon buttons (reuse existing glass utility classes / `border border-white/10 bg-white/5 backdrop-blur`).
   - Buttons drive `emblaApi.scrollPrev()` / `scrollNext()`.
5. Keep the "See Portfolio" link below the slider.
6. Preserve entrance motion (fade + y) on title and cards.

## Technical notes
- Uses `embla-carousel-react` (already a dependency).
- Layout trick for peek: outer section is full-bleed; an inner wrapper sets `padding-left` equal to `(100vw - min(100vw, 1280px)) / 2 + 1rem` so slides align with the title on the left while overflowing to the right edge.
- No changes to data source (`projectsData`) or routing.
- No changes to other components.



## Plan: Draggable Client Logo Carousel with 4 Logos Per Slide

### What Changes

Replace the current CSS marquee animation in the Clients section with a draggable Embla carousel. Each slide will show 4 client logos, and users can swipe/drag to navigate.

### Technical Details

**File: `src/components/ClientsMarquee.tsx`**
- Remove the CSS `animate-marquee` approach and the duplicated client array
- Import and use the Embla carousel (`embla-carousel-react` is already installed)
- Configure the carousel with `dragFree: true` for smooth drag behavior and `loop: true` for infinite scrolling
- Each slide will use `basis-1/4` (25% width) so exactly 4 logos are visible at once
- Reduce horizontal padding on each logo item (from `px-10` to `px-4`) to bring logos closer together
- Add client names below each logo (as shown in the reference screenshot)
- Keep the existing boxed container styling with rounded border
- On mobile: show 2 logos per slide (`basis-1/2`), on tablet: 3 (`sm:basis-1/3`), on desktop: 4 (`md:basis-1/4`)


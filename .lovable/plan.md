
# Banner & UI Refinements

This plan addresses the following updates:

---

## Summary of Changes

1. **Banner width** - Set max-width to 1300px
2. **ZALESSO title** - Already correctly says "ZALESSO" in code (no change needed)
3. **Gradient animation** - Update to 3 second loop duration
4. **Portfolio images** - Change to object-contain so images are fully visible
5. **Clients marquee** - Bigger logos and 4 brands per visible slide

---

## 1. Hero Banner Width

Update the Hero component container to have a max-width of 1300px:

**File:** `src/components/Hero.tsx`
- Change `max-w-4xl` to `max-w-[1300px]` on the inner container

---

## 2. Gradient Animation Speed

Update the gradient animation duration from 4s to 3s:

**File:** `src/index.css`
- Change `.gradient-text-animated` animation from `4s` to `3s`

---

## 3. Portfolio Images - Object Contain

Make portfolio images fully visible by using contain instead of cover:

**File:** `src/components/ProjectsSection.tsx`
- Change image class from `object-cover` to `object-contain`
- Add a subtle background color to the image container so the project cards look consistent

---

## 4. Clients Marquee - Bigger Logos & 4 per Slide

Update the clients section with larger logos and exactly 4 visible per slide:

**File:** `src/components/ClientsMarquee.tsx`
- Increase logo container height from `h-20` to `h-28` (bigger logos)
- Update width calculation to exactly 25% of viewport (`w-[25vw]`) for 4 brands per slide
- Remove the max-width constraint to allow larger logos
- Increase image max-height for bigger visibility

---

## Technical Details

### Hero.tsx Changes
```text
Line 12: Change max-w-4xl to max-w-[1300px]
```

### index.css Changes
```text
Line 71: Change animation duration from 4s to 3s
```

### ProjectsSection.tsx Changes
```text
Line 56: Add background color to image container
Line 60: Change object-cover to object-contain
```

### ClientsMarquee.tsx Changes
```text
Line 45: Update classes for bigger logos and 4 per slide
- h-20 -> h-28
- w-[calc(25vw-3rem)] -> w-[25vw]
- Remove max-w-[200px]
```

---

## Visual Outcome

- Hero banner will be wider (1300px max) for a more cinematic feel
- ZALESSO text gradient will animate smoothly every 3 seconds
- Portfolio project images will be fully visible (no cropping)
- Client logos will be larger and exactly 4 will be visible per slide in the marquee

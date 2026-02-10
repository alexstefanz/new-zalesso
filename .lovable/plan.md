

## Plan: Header Full-Width, Bigger Logo, Animated Beam, and Liquid Glass Banner

### Changes Overview

**1. Navbar - Full Width and Bigger Logo**
- Remove the `max-w-7xl mx-auto` constraint from the inner container so the header content spans the full width
- Increase logo height by ~30% (from `h-8 sm:h-10` to `h-10 sm:h-13`)

**2. Hero - Animated Blurry Beam**
- Add a large, blurred gradient blob (green-to-purple) behind the hero content that slowly animates in a loop
- Use CSS keyframes for a smooth, cinematic orbital/shifting motion
- The beam will use absolute positioning with large blur radius (~100-150px) and reduced opacity for a soft, ambient glow

**3. Hero - Liquid Glass Banner Container**
- Restyle the hero content card to feel like "liquid glass" sitting in front of the beam:
  - Semi-transparent background with strong backdrop blur
  - Subtle gradient border that catches light
  - Soft inner shadow/glow to create depth and refraction feel
  - Slight transparency so the animated beam bleeds through softly

### Technical Details

**Files to modify:**

- `src/components/Navbar.tsx` -- Remove max-width constraint, increase logo size
- `src/components/Hero.tsx` -- Add animated beam divs and liquid glass styling
- `src/index.css` -- Add the beam animation keyframes and liquid-glass utility class
- `tailwind.config.ts` -- Register the new beam animation keyframe

**Beam animation approach:**
- Two overlapping gradient circles (one green-dominant, one purple-dominant) that orbit/drift slowly using CSS `@keyframes` with translate and scale transforms
- ~8-12 second loop, smooth easing
- Large `filter: blur(80-120px)` for the soft beam effect

**Liquid glass approach:**
- `background: hsl(var(--glass-bg) / 0.3)` (more transparent than current glass)
- `backdrop-filter: blur(30px)` (stronger blur)
- Gradient border using the existing `gradient-border` pattern but with higher opacity
- Subtle box-shadow with colored glow


# Plan: Smooth the hero icon animations

## Problem
The 6 floating skill icons in `src/components/Hero.tsx` feel laggy. Two things drive the lag:

1. **Backdrop-filter re-blur per frame** — each icon uses the `liquid-glass` class (`backdrop-filter: blur(30px)` in `src/index.css`). As the icons continuously float via framer-motion `y: [0, -6, 0]`, the browser re-computates the 30px backdrop blur on every frame for 6 elements simultaneously. That is the dominant cost.
2. **JS-driven animation loop** — the continuous float is orchestrated by framer-motion on the main thread. Transform-only loops run smoother as pure CSS keyframes on the compositor thread.

## Changes

### 1. Move the float loop to a GPU/CSS keyframe (`tailwind.config.ts` + `src/index.css`)
- Add a `float` keyframe (`0%/100%: translateY(0)`, `50%: translateY(-6px)`) and an `animate-float` utility in `tailwind.config.ts`.
- Apply `animate-float` with a per-icon `animationDelay` (inline style) instead of framer-motion's infinite `y` loop.
- Keep the **entrance** animation (opacity/scale/entrance `y`) on framer-motion — that's a one-off and cheap.

### 2. Promote icon containers to GPU layers (`src/components/Hero.tsx`)
- Add `will-change-transform translate-z-0 backface-hidden` (or inline `will-change: transform; transform: translateZ(0)`) to each icon motion.div so the float transform composites off the main thread.
- Add the same to the `liquid-glass` inner div so its own layer is stable.

### 3. Lighten the `liquid-glass` cost (`src/index.css`)
- Reduce `backdrop-filter: blur(30px)` → `blur(18px)` on the icon tiles (keep 30px on static glass elsewhere by scoping a lighter variant, e.g. `.liquid-glass-sm` for the icons). Less blur = cheaper per-frame backdrop sampling.
- Trim redundant `box-shadow` layers on the icon variant.

### 4. Stagger via delay only
- Per-icon `animationDelay` keeps the desync without per-frame JS. Keep delays similar to current (`delay + 0.3`).

## Files touched
- `src/components/Hero.tsx` — swap float from framer-motion to CSS `animate-float`, add GPU-layer hints, use lighter glass class on icons.
- `src/index.css` — add `.liquid-glass-sm` (lighter blur) utility.
- `tailwind.config.ts` — add `float` keyframe + `animate-float` animation.

## Result
Icons keep the same look and floating feel, but the loop runs on the compositor thread and the backdrop blur is cheaper, removing the visible stutter.



## Plan: Fix Button Border Animation

### Problem
The rotating gradient border isn't animating because the `@keyframes border-rotate` is defined in `tailwind.config.ts` as a JS object, which can't properly animate a CSS `@property`-registered custom property. The `overflow: hidden` on `.btn-glow` is also clipping the pseudo-elements.

### Solution

**File: `src/index.css`**

1. Replace `@property --angle` with `@property --gradient-angle` to match the reference pattern
2. Add a proper CSS `@keyframes rotation` block directly in the CSS file (not in Tailwind config)
3. Update `.btn-glow`:
   - Remove `overflow: hidden` and `isolation: isolate` (these clip/contain the pseudo-elements)
   - Set `z-index` on the element itself so pseudo-elements with negative z-index render behind
4. Update `.btn-glow::before`:
   - Use `conic-gradient(from var(--gradient-angle), ...)` with the green/purple brand colors
   - Reference the new `rotation` keyframe animation at 2.5s
5. Add `.btn-glow::after` with `filter: blur(3rem)` for the soft ambient glow (matching the reference's second pseudo-element pattern)

### CSS Changes

```css
@property --gradient-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

@keyframes rotation {
  0% { --gradient-angle: 0deg; }
  100% { --gradient-angle: 360deg; }
}

.btn-glow {
  position: relative;
  background: hsl(var(--background));
  border: none;
  border-radius: 1rem;
  transition: box-shadow 0.3s ease;
}

.btn-glow::before,
.btn-glow::after {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: inherit;
  background: conic-gradient(
    from var(--gradient-angle),
    hsl(var(--background)),
    hsl(var(--gradient-start)),
    hsl(var(--gradient-end)),
    hsl(var(--gradient-start)),
    hsl(var(--background))
  );
  animation: rotation 2.5s linear infinite;
  z-index: -1;
}

.btn-glow::after {
  filter: blur(3rem);
}
```

No other files need changes.



## Plan: Animated Glowing Border Effect on All Buttons

### What Changes

Update the `.btn-glow` CSS class to feature a continuously animated rotating gradient border glow effect (inspired by the CodePen reference), using red-to-purple colors. The glow will always be visible and animate in a loop -- not just on hover.

### Visual Effect

- A gradient border that rotates around the button continuously using a `@keyframes` animation with `conic-gradient`
- Colors: red (`hsl(350, 80%, 55%)`) transitioning to purple (`hsl(270, 76%, 45%)`)
- Soft outer glow blur that follows the gradient
- The effect is always active (not hover-only), with a subtle intensity increase on hover

### Technical Details

**File: `src/index.css`** -- Rewrite the `.btn-glow` class:
- Use a pseudo-element (`::before`) with a spinning `conic-gradient` (red to purple to red) that rotates via a CSS custom property `--angle` animated with `@property`
- Apply `filter: blur(8px)` on the glow layer for the soft blurred edge
- Add a second pseudo-element (`::after`) or use box styling for the solid button background that masks the inner area, leaving only the border glow visible
- The rotation animation will loop infinitely over ~3 seconds

**File: `tailwind.config.ts`** -- Add the `border-rotate` keyframe animation:
- Keyframe from `0deg` to `360deg` rotation for the `--angle` custom property

**No other files need changes** -- the two buttons (Hero CTA and Contact submit) already use the `.btn-glow` class.

### CSS Approach (since `@property` has broad support now)

```css
@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

.btn-glow {
  position: relative;
  background: hsl(var(--background));
  border: none;
  border-radius: 1rem;
  overflow: hidden;
  isolation: isolate;
}

.btn-glow::before {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: inherit;
  background: conic-gradient(from var(--angle), hsl(350 80% 55%), hsl(270 76% 45%), hsl(350 80% 55%));
  animation: border-rotate 3s linear infinite;
  z-index: -2;
}

.btn-glow::after {
  content: '';
  position: absolute;
  inset: 2px;
  border-radius: inherit;
  background: hsl(var(--background));
  z-index: -1;
}

@keyframes border-rotate {
  to { --angle: 360deg; }
}
```

- On hover: increase the blur/glow intensity and add a subtle box-shadow

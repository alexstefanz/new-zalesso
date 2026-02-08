
# Banner & Global Design Update Plan

This plan addresses all the design updates requested based on the reference image:

---

## Summary of Changes

1. **Hero Banner Redesign** - Match the reference image style with gradient text instead of animated background
2. **Website Background** - Change to #0B0B0B with noise texture
3. **Typography** - Update to Helvetica Now font family
4. **Button Styling** - Dark background with blurry border glow on hover
5. **Color Palette** - Update green (#36CF6C) and purple (#5E1895)

---

## 1. Hero Banner Redesign

The hero will be redesigned to match the reference image:

- Remove the animated gradient mesh background
- Keep the dark background (#0B0B0B)
- Add a rounded container with subtle gray border
- "ZALESSO" text with horizontal gradient (green to purple, left to right)
- Bold, condensed styling for the title
- Tagline "BRINGING YOUR IDEAS TO LIFE." in white
- Button with dark background and purple glowing border on hover

---

## 2. Global Background & Noise

- Change the main background color to #0B0B0B (very dark, not pure black)
- Apply subtle noise texture overlay across the entire site
- Update all section backgrounds to maintain consistency

---

## 3. Typography Update

- Replace Inter font with Helvetica Now
- Add Helvetica Now font import (using Google Fonts alternative or system fallback since Helvetica Now is a premium font, will use Helvetica/system sans-serif stack)
- Apply throughout all text elements

---

## 4. Button Styling

All buttons will be updated with:
- Background: #0B0B0B (matching site background)
- Border with subtle gradient
- On hover: Blurry purple glow effect around the border
- Smooth transition animations

Affected components:
- Hero CTA button
- Contact form submit button
- Any other interactive buttons

---

## 5. Color Palette Update

Update CSS custom properties:
- Primary green: #36CF6C (HSL: 142 64% 51%)
- Accent purple: #5E1895 (HSL: 270 76% 34%)
- These will flow through to all gradient-text, gradient-bg, and accent uses

---

## Technical Details

### Files to Modify

**src/index.css:**
```text
- Update --background to #0B0B0B
- Update --primary (green) to #36CF6C 
- Update --accent (purple) to #5E1895
- Update --gradient-start and --gradient-end
- Add new .btn-glow utility class for hover effect
- Update .gradient-text to use 90deg (horizontal) gradient
```

**index.html:**
```text
- Update font import to Helvetica Now (or system Helvetica stack)
```

**src/components/Hero.tsx:**
```text
- Remove animated gradient mesh background divs
- Simplify to dark background with noise texture only
- Update container styling with subtle border
- Change button to use new glow effect
- Update gradient-text to horizontal direction
```

**src/components/ContactSection.tsx:**
```text
- Update submit button to new dark + glow style
```

**src/components/ui/button.tsx (if used):**
```text
- Add glow variant for consistent button styling
```

---

## Visual Outcome

The final hero will look like:
- Dark #0B0B0B background with subtle noise
- Centered content with rounded container and thin border
- "ZALESSO" in large bold text with green-to-purple horizontal gradient
- White tagline text below
- Dark button with purple glow border on hover

Rework the Hero to match the inspect-element mockup exactly.

## Visual target (from screenshot)
- Portrait centered horizontally, larger, sitting flush at the bottom of the section.
- Icons flanking the circle: 3 on the left (Website Design, E-Commerce, Graphic Design) and 3 on the right (Performance Optimisation, Video Editing, Vibe Coding), positioned along the circle's edge (top / middle / bottom) — not outside a rectangle.
- Bottom-right corner: "Alex Ștefan" in the animated green→purple gradient, large; below it, smaller uppercase subtitle "WEB & GRAPHIC DESIGNER BASED IN IAȘI, ROMANIA".
- No centered name block, no CTA button in the hero.
- Navbar unchanged (already centered pill).

## Files changed
- `src/components/Hero.tsx` — only file touched.

## Implementation details
1. **Portrait**: keep the same asset, center it horizontally (remove any translate-x), enlarge to roughly `w-[min(88vh,60vw)]`, anchor to the bottom of the section (no translate-y push-down; use `items-end` on the container). Aspect ratio stays `1274/1517`.
2. **Icons**: switch from rectangle-edge anchors back to circle-edge placement. Use fixed positions relative to the portrait wrapper:
   - Left column at ~`left: -2%`, tops `18% / 50% / 82%`.
   - Right column at ~`right: -2%`, tops `18% / 50% / 82%`.
   - Keep current liquid-glass tile styling and labels underneath.
3. **Bottom-right text block**: absolutely positioned inside the hero at `bottom` / `right` with padding. Contains:
   - `<h1>` "Alex Ștefan" using `gradient-text-animated`, large (`text-5xl xl:text-6xl`), right-aligned.
   - `<p>` subtitle "WEB & GRAPHIC DESIGNER BASED IN IAȘI, ROMANIA", uppercase, small, muted.
4. **Remove**: centered name/subtitle/CTA block currently at the bottom. No CTA button in the hero anymore.
5. **Mobile**: keep the existing 3-col mobile skills grid; place the name/subtitle centered above it since bottom-right doesn't work on narrow screens.

## Verification
- `bun run build` passes.
- Playwright screenshot at 1920×1080 and 2255×956 to confirm the layout matches the reference.
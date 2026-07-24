Plan: Replace the hero portrait and adjust the layout around the new rectangular image.

## What we build
1. Swap the portrait image to the uploaded `Alex_circle_fade.png` (natural 1274×1517 rectangular gradient), served via Lovable Assets.
2. Enlarge the portrait by ~15% while keeping the same responsive bounds.
3. Lower the portrait so the top of the subject no longer overlaps the fixed glass navbar.
4. Move the 6 skill icons from the previous circular arc to a clean left/right layout (3 icons on each side of the image).
5. Keep the bottom text/CTA readable, even if the enlarged portrait now reaches that area.

## Files changed
- `src/components/Hero.tsx` — replace asset import, update container aspect ratio, size, vertical offset, and icon positioning.
- `src/assets/alex-circle-fade.png.asset.json` — new CDN pointer.
- Delete `src/assets/alex-circle.png.asset.json` once the old image is no longer referenced.

## Implementation details
- **Asset:** run `lovable-assets create --file /mnt/user-uploads/Alex_circle_fade.png --filename alex-circle-fade.png > src/assets/alex-circle-fade.png.asset.json` and import the new URL in Hero.
- **Container:** change from `aspect-square` to the image's natural `aspect-[1274/1517]`; raise the width so the height is roughly 15% larger than the previous 72vh square (e.g., width around `min(70vh,52vw)`), giving the whole portrait a 15% bigger footprint.
- **Vertical offset:** apply a `translate-y` or top margin to the portrait container so the subject's head clears the fixed navbar at the user's viewport.
- **Icons:** replace the trigonometric arc with fixed left/right anchor points: top, middle, and bottom positions on each side of the rectangle, just outside the image bounds.
- **Text/CTA:** if the enlarged portrait now overlaps the bottom text, raise the text container with `z-index` and add a subtle background/blur/shadow so it stays legible.

## Verification
- `bun run build` must pass.
- Capture a local screenshot at 2255×956 to confirm the navbar is clear and the new layout is balanced. (Asset rendering will be visible in the Lovable preview/publish, as usual.)
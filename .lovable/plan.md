
## Plan: Replace Main Logo

### What Changes
Replace the existing `/logo.png` (used in the Navbar) with the newly uploaded ZALESSO wordmark image, and add the same logo image to the Footer (which currently uses a text-based "ZALESSO" wordmark).

### Steps

1. **Copy uploaded image** → `public/logo.png` (overwrites the existing logo, so the Navbar picks it up automatically with no code change needed there).

2. **Update `src/components/Footer.tsx`**:
   - Replace the text `<a>` containing "ZALESSO" with an `<img src="/logo.png" alt="ZALESSO" />` element.
   - Size: `h-8 sm:h-10 w-auto` to match the footer's compact scale (slightly smaller than the navbar's `h-10 sm:h-[3.25rem]`).
   - Keep the anchor wrapper pointing to `#`.

### Files Affected
- `public/logo.png` (replaced)
- `src/components/Footer.tsx` (text wordmark → image)

No changes needed to `Navbar.tsx` since it already references `/logo.png`.

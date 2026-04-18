
The user replaced the logo file but the Navbar/Footer still display the old logo. Likely cause: browser cache on `/logo.png`, OR the file wasn't actually overwritten in `public/`. Need to verify and force a cache bust.

## Plan: Force Logo Refresh

### Steps

1. **Verify** `public/logo.png` was actually replaced (check file size/timestamp).
2. **If old file is still there**: re-copy the uploaded image to `public/logo.png`.
3. **Cache bust**: append a version query string (`?v=2`) to the `src="/logo.png"` references in:
   - `src/components/Navbar.tsx`
   - `src/components/Footer.tsx`

   This forces browsers to fetch the new image instead of serving the cached one.

### Files Affected
- `public/logo.png` (re-copy if needed)
- `src/components/Navbar.tsx` (add `?v=2` to img src)
- `src/components/Footer.tsx` (add `?v=2` to img src)

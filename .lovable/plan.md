Rework `src/components/ExperienceSection.tsx` to match the attached reference layout, keeping the dark theme and existing content.

## Layout

Top area — two-column header:
- Left column: small "● Experiences" eyebrow chip, then large heading "Explore My Design Journey" (keep gradient accent on "Journey").
- Right column: intro paragraph ("Over the past 9+ years, I've had the opportunity to work on a wide range of design projects, collaborating with diverse teams and clients to bring creative visions to life.") and a "Book A Call ↗" underlined link below.

Below the header — a vertical list of experience rows. Each row is a 4-column grid separated by thin horizontal dividers:
1. Company + location (bold), with a bullet-prefixed date range underneath.
2. Role / short description text (muted).
3. Tags on the right (pill-shaped badges, e.g. "Web", "Design", "E-commerce", "Graphic", "Video").

Rows use the existing three `experiences` entries. No timeline dots / center line. Preserve dark theme: use `bg-card/40` pill tags with `border-white/10`, muted foreground text, subtle `border-white/10` dividers between rows.

## Content mapping
Keep existing data. Add a `location` and `tags` field per entry:
- GoDaddy → location "Remote", tags ["Web", "WordPress", "UX/UI"]
- Magnitude Dance → location "Remote", tags ["Graphic", "Video", "Social"]
- Advance Online → location "London, UK", tags ["Web", "SEO", "E-commerce"]

## Motion
Keep `useScrollReveal` + framer-motion; fade/slide-up the header and stagger each row.

## Technical notes
- Only edits `src/components/ExperienceSection.tsx`.
- Uses semantic tokens (`text-foreground`, `text-muted-foreground`, `border-white/10`, `gradient-text`) — no hardcoded colors.
- Book A Call link routes to `#contact`.

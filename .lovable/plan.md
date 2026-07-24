## Goal
Redesign the `AboutSection` component that sits directly below the featured-projects slider to match the reference layout: a left text column, a large central glass card with project numbers, and a right column with a small photo + bullet points. The section stays on the dark/noise background, the “How can I help” services column is removed, and the four requested stats are added.

## Current state
- `src/components/AboutSection.tsx` renders a 3-column grid: services list, about text, external photo.
- `src/pages/Index.tsx` already places `<AboutSection />` right after `<ProjectsSection />`.

## Changes

### 1. `src/components/AboutSection.tsx`
- Remove the `services` array and the entire “How can I help” glass column.
- Keep the `section` wrapper with `noise` and `py-12 sm:py-16 md:py-20` and the `max-w-7xl` container.
- Build a responsive 12-column grid inside the container:

```text
md/lg layout:
| 4 cols text      | 5 cols center            | 3 cols right     |
| About Me heading | large glass stats card   | small photo card |
| bio paragraph    | large glass photo card   | bullets card     |
```

- **Left column (4 cols):**
  - Heading: `About Me` (or keep the existing name styling if preferred).
  - Keep the existing text: `Alexandru Ștefan Z. Web & Graphic Designer based in Iași, Romania` and the short bio about Elementor / WordPress experience.

- **Center column (5 cols):**
  - **Top card:** a large glass card containing the four numbers in a 2×2 grid:
    - `150+ websites`
    - `1400+ graphic elements`
    - `200+ videos`
    - `60+ happy clients`
    - The numbers use a large gradient/white type scale and the labels use `text-secondary-foreground`.
  - **Bottom card:** a large glass photo card using the `alex-circle-fade.png` asset (the hero portrait), with `object-cover`, rounded corners, and a subtle hover glow.

- **Right column (3 cols):**
  - **Top card:** a small glass photo card using the existing About image (`https://zalesso.ro/wp-content/uploads/2025/02/image-black-yellow-641x1024.png`), with an `ArrowUpRight` icon in a corner overlay.
  - **Bottom card:** a glass card with two bullet points using `Plus` icons, using the reference-style text:
    - “With 4+ years of experience, I specialize in creating intuitive, user-focused designs that solve real-world problems and deliver seamless digital experiences.”
    - “I thrive on working closely with clients, blending creativity with strategy to bring their vision to life through thoughtful, impactful design solutions.”

- Use the project’s existing `glass` / `rounded-2xl` / `rounded-3xl` utilities and semantic tokens (`bg-background`, `text-foreground`, `text-white`, `text-secondary-foreground`).
- Add scroll-reveal entrance animations via `useScrollReveal` and `motion.div`, with a staggered fade-up for the three columns and the internal cards.

### 2. Numbers card detail
- One central glass card (not a separate card per number).
- Layout inside the card: a clear 2×2 grid on desktop, 2 columns on tablet, and a single column on small mobile.
- Each stat item: large number + short label below it.
- The card can have a subtle top-left or left border gradient accent (reuse the existing `gradient-bg` or `gradient-border` utilities if needed).

### 3. Photos / assets
- Main photo: import the existing `alex-circle-fade.png.asset.json` pointer and use its `url`.
- Small photo: use the existing external URL for the old About image. If an external URL is undesirable, create an asset pointer for that image during implementation (optional, noted as a fallback).
- Both images get `alt` text and `loading="lazy"`.

### 4. Responsive behavior
- Mobile: single column, order: left text, central stats card, central main photo, right small photo, right bullets.
- Tablet: keep the 3-column feel but collapse to a 2-column layout where the central column is wider.
- Ensure no horizontal overflow and the cards keep consistent padding/gap (`gap-4 sm:gap-6`).

### 5. Other files
- No changes to `src/pages/Index.tsx` unless the section order needs adjustment (it is already correct).
- No routing, no backend, no new dependencies.

## Technical notes
- Uses `framer-motion` and the project `useScrollReveal` hook.
- Uses `lucide-react` icons: `Plus`, `ArrowUpRight`.
- Styling stays within the existing Tailwind + custom token system; no hardcoded colors.
- All text remains readable on the black/noise background.

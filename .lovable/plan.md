# Plan: Add "See full project" nofollow buttons to project pages

## Goal
Add a "See full project" external link button to individual project pages for the 6 projects that have a live website URL. The link uses `rel="nofollow noopener noreferrer"` and `target="_blank"` so search engines and the client sites can't tell the link is promotional.

## Changes

### 1. `src/pages/ProjectPage.tsx` — add `url` to project data
Add an optional `url?: string` field to the project type and populate it for the 6 projects with links:

- `lgbt-sundhed` → https://lgbtsundhed.dk/
- `la-cimpoesu` → https://lacimpoesu.ro/
- `fire-stopping` → https://firestopping.ro/
- `top-steel-center` → https://topsteel.ro/
- `magnitude-dance` → https://magnitudedance.ro/
- `o-mana-pentru-tine` → https://omanapentrutine.ro/

The other 6 projects get no `url` and no button.

### 2. `src/pages/ProjectPage.tsx` — render the button
In the hero section (upper-right area), conditionally render a button when `project.url` exists:

- Label: "See full project" with an `ExternalLink` icon (already imported)
- `href={project.url}`
- `target="_blank"`
- `rel="nofollow noopener noreferrer"`
- Styled to match the site's pill/button aesthetic (liquid glass, subtle hover)
- Positioned in the upper-right of the hero section, below the fixed navbar

## Out of scope
- No changes to the Portfolio grid page — button only appears on the single project detail page.
- No changes to projects without a URL.

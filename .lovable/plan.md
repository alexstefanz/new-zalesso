# Plan: Add remaining project URLs

## Goal
Add `url` fields for the 4 remaining projects that now have live website links, so the "See full project" button appears on their pages too.

## Changes

### `src/pages/ProjectPage.tsx` — add `url` to 4 more projects

- `one-star` → https://one-star.ro/
- `prima-construct` → https://primaconstruct.ro/
- `reload-media` → https://reload.ro/
- `tazu-dance` → https://tazudance.ro/

Each gets a `url: "..."` line added to its data object, matching the format already used for the other 6 projects. The existing "See full project" button logic already renders conditionally when `project.url` exists, so no other changes are needed.

## After this
10 of 12 projects will have the "See full project" button. Only AWR Lease Services and Evans Battlefield Tours remain without a URL (no link provided).

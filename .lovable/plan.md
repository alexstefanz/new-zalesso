# Fix Navbar centering + Hero sizing

## 1. Navbar — centrare sus

Fișier: `src/components/Navbar.tsx`

Pastila e deja `fixed top-4/6 left-1/2 -translate-x-1/2`, dar poate apărea deplasată din cauza `overflow-x-hidden` de pe `<div>`-ul din `Index.tsx` combinat cu transform. O fixez să fie garantat centrată:

- Wrap pastila într-un container full-width `fixed top-0 left-0 right-0` cu `flex justify-center` + `pt-4 sm:pt-6`, în loc de `left-1/2 -translate-x-1/2`. Elimină orice offset cauzat de scrollbar/overflow.
- Aplic același pattern și pentru varianta mobile.

## 2. Hero — width 1250px, height 100vh, centrat

Fișier: `src/components/Hero.tsx`

- Secțiunea: `min-h-screen` → `h-screen` (exact 100vh), păstrez `flex items-center justify-center`.
- Containerul intern: `max-w-7xl` → `max-w-[1250px]`, `w-full`, `mx-auto`.
- Reduc padding-ul vertical (`pt-24 pb-16`) la ceva care să încapă în 100vh fără scroll pe desktop: `pt-20` doar (fără pb), sau folosesc `py-0` cu conținutul centrat vertical de `items-center`.
- Verific ca grid-ul cu 2 coloane să rămână perfect centrat orizontal în 1250px.

## Fișiere afectate

- `src/components/Navbar.tsx` — wrapper flex centrat în locul translate.
- `src/components/Hero.tsx` — `h-screen`, `max-w-[1250px]`, ajustare padding.

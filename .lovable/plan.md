# Mărește hero-ul să umple spațiul pe FHD

Pe 1920px, hero-ul pare mic pentru că portretul e 420px, iconițele stau lipite de el, iar textul e proporțional cu ele. Rezultatul: mult gol sus/jos și în lateral.

## Modificări în `src/components/Hero.tsx`

- **Portret**: `lg:w-[420px]` → `lg:w-[560px] xl:w-[620px]` (înălțime identică). Umple pe verticală mai bine.
- **Iconițe orbitale**: dimensiune de la `lg:w-16 h-16` → `lg:w-20 h-20`, iconul de la `w-6` → `w-7`, label `text-[11px]` → `text-xs`. Poziționările `-14% / -22% / -24%` devin `-18% / -28% / -30%` ca să iasă mai mult în afară și să folosească lățimea coloanei.
- **Container extern**: `max-w-[1250px]` rămâne (respectă cererea anterioară), dar adaug `lg:gap-16 xl:gap-24` între cele două coloane și `lg:px-16` ca portret + text să se distribuie natural pe toată lățimea.
- **Textul din dreapta**:
  - `Alex Ștefan Z.` de la `lg:text-6xl xl:text-7xl` → `lg:text-7xl xl:text-8xl`.
  - Subtitle de la `lg:text-lg` → `lg:text-xl xl:text-2xl`, tracking păstrat.
  - Buton CTA `lg:px-10 lg:py-5 lg:text-base` pentru proporție.
- **Secțiune**: elimin `pt-20` din containerul interior (deja `h-screen` cu `items-center` centrează vertical) — momentan padding-ul acela împinge conținutul în jos și lasă gol dedesubt. Nav-ul fiind fixed peste, portretul poate ocupa liber centrul verticalei.
- **`min-h-[720px]`** rămâne pentru siguranță pe display-uri mici.

## Fișiere afectate

- `src/components/Hero.tsx` — dimensiuni portret/iconițe/tipografie + spacing coloane.

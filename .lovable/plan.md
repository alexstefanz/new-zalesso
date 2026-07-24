# Redesign Hero + Header

Inspirat din imaginea de referință (layout cu subiect central + iconițe plutitoare) și folosind poza `Alex_circle.png`.

## 1. Header (Navbar)

Fișier: `src/components/Navbar.tsx`

- Elimin logo-ul complet (nu mai apare deloc în header).
- Meniul devine o **pastilă centrată orizontal și vertical fixed sus** (`top-6 left-1/2 -translate-x-1/2`), cu efect **liquid glass** (folosim clasa `liquid-glass` existentă din `index.css`, rounded-full).
- Link-urile navigației: Portfolio, About, Services, My Experience, Contact — spațiate în interiorul pastilei.
- **Hover subtil** pe fiecare item: fundal translucid (`hover:bg-white/5`), gradient text delicat pe hover, tranziție lină 300ms, mic scale (1.02).
- Pe mobil păstrez butonul hamburger, dar tot centrat în pastilă (compactă).
- Nu mai am nevoie de starea `scrolled` cu shadow — pastila e mereu vizibilă cu același stil glass.

## 2. Hero (Banner)

Fișier: `src/components/Hero.tsx` (rescris) + asset nou.

**Layout — două coloane pe desktop, stacked pe mobil:**

```text
┌─────────────────────────────────────────────────┐
│                                                 │
│    [icon]      ┌──────────┐                     │
│                │          │      Alex Ștefan Z. │
│  [icon]        │  ALEX    │      ─────────────  │
│                │  photo   │      Web & Graphic  │
│    [icon]      │  circle  │      Designer       │
│                │          │      based in Iași, │
│  [icon]        └──────────┘      Romania        │
│                                                 │
│      [icon]         [icon]                      │
└─────────────────────────────────────────────────┘
```

**Coloana stângă (subiect central):**
- Poza `Alex_circle.png` afișată centrat, dimensiune ~420px desktop / 260px mobil.
- 6 iconițe rotunde plutitoare poziționate absolut în jurul pozei (pilulă glass mică, ~64px), fiecare cu:
  - Icon Lucide potrivit + label text mic dedesubt.
  - Website Design → `Globe`
  - E-Commerce → `ShoppingBag`
  - Graphic Design → `Palette`
  - Video Editing → `Film`
  - Performance Optimisation → `Zap`
  - Vibe Coding → `Code2`
- Iconițele au **float animation** subtilă (y ±6px, faze decalate) — cinematic, calm.
- Poziționare: 3 pe stânga (sus/mijloc/jos), 3 pe dreapta-jos/stânga-jos, într-un arc în jurul cercului. Pe mobil se ascund cele exterioare sau se strâng într-un grid sub poză.

**Coloana dreaptă (text):**
- Titlu mare: `Alex Ștefan Z.` — font Helvetica Now, ~5xl-7xl, gradient-text-animated (păstrează identitatea green→purple).
- Sub el: `Web & Graphic Designer based in Iași, Romania` — text mai mic (lg-xl), muted-foreground, tracking widest, uppercase.
- Sub tot un buton `Get a Free Consultation` (păstrat, cu `btn-glow`).

**Fundal:**
- Păstrez cele două beam blobs animate + noise texture (identitatea vizuală a proiectului rămâne).
- Elimin containerul `liquid-glass` mare din jurul întregului hero (acum spațiul e mai deschis, subiectul central e vedeta).

**Poza subiect:**
- Import prin lovable-assets din `user-uploads://Alex_circle.png` → `src/assets/alex-circle.png.asset.json`.
- Randată cu `<img>`, drop-shadow subtil green/purple pentru integrare cu paleta.

## 3. Motion

- Fade-in secvențial: poză (0.2s) → iconițe una câte una (stagger 0.08s) → titlu (0.5s) → subtitlu (0.7s) → buton (0.9s).
- Easing `[0.22, 1, 0.36, 1]` (cinematic, în linie cu memoria motion-direction).
- Iconițele au și hover: scale 1.08 + glow verde subtil.

## 4. Content fidelity

- Nu modific alte secțiuni.
- Textul original din hero („ZALESSO" wordmark + „Bringing your ideas to life.") este înlocuit conform cererii explicite a userului cu numele + subtitle nou. Butonul CTA rămâne.

## Fișiere afectate

- `src/components/Navbar.tsx` — rescris (fără logo, pastilă centrată liquid glass).
- `src/components/Hero.tsx` — rescris (layout 2 coloane, poză + iconițe orbitale).
- `src/assets/alex-circle.png.asset.json` — nou (asset CDN pentru poză).
- (Opțional) mici keyframes pentru float icons în `tailwind.config.ts` dacă e nevoie de un `animate-float` cu delay variabil — altfel folosesc framer-motion direct.

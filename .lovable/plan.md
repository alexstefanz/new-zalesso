## Obiectiv
Reașez cele 6 iconițe astfel încât să urmărească exact linia roșie desenată: un arc care îmbrățișează marginea stângă a cercului mov, pornind din dreapta-sus a cercului, curbând spre stânga la mijloc și revenind spre dreapta-jos sub subiect.

## Ce se schimbă în `src/components/Hero.tsx`

1. **Extindem arcul pe aproape jumătate de cerc** (nu doar pe latura stângă):
   - Globe (sus) → unghi ~260° (aproape de vârful cercului, ușor spre stânga)
   - E-Commerce → ~225°
   - Graphic Design → ~195°
   - Performance Optimisation → ~165°
   - Video Editing → ~135°
   - Vibe Coding (jos) → ~100° (sub subiect, ușor spre dreapta față de centru)

2. **Reducem raza la ~52%** ca iconițele să stea lipite de conturul cercului mov, nu în afara lui (așa cum arată linia roșie care merge fix pe marginea cercului).

3. **Menținem `CENTER_X = 50`, `CENTER_Y = 50`** — centrul geometric al cercului din portret.

## Rezultat vizual

```text
        [Globe]
     [E-Comm]  \
   [Graphic]    ) ← arc lipit de marginea mov
   [Perf]      /
     [Video]  /
        [Vibe]   ← sub subiect
```

Iconițele vor forma o curbă continuă congruentă cu partea mov a cercului, exact ca linia roșie.

## Verificare
Confirm cu un screenshot Playwright la 2255×956 că traiectoria iconițelor se suprapune peste marginea cercului mov și că iconița de sus (Globe) rămâne sub header, iar cea de jos (Vibe Coding) nu depășește baza portretului.

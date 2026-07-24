Ajustez `src/components/Hero.tsx` pentru a se potrivi cu screenshot-ul din inspect element:

## Modificări

**1. Portret — coborât să nu intre în navigație**
- Adaug un `translate-y` (aprox. `translate-y-[80px]` sau reducere din înălțime) pe wrapper-ul portretului astfel încât capul să rămână sub bara de navigație fixă.
- Păstrez `w-[min(88vh,60vw)]` și `aspect-[1274/1517]`.

**2. Iconițe — poziționate pe conturul cercului (nu aliniate pe coloană)**

Fiecare iconiță primește un `top` și un `left`/`right` propriu, urmărind curbura cercului (top/bottom împinse spre interior, mijlocul spre exterior):

| Iconiță | Side | Top | Offset orizontal |
|---|---|---|---|
| Website Design | stânga | 18% | `left: 0%` |
| E-Commerce | stânga | 50% | `left: -8%` |
| Graphic Design | stânga | 82% | `left: 0%` |
| Performance Optimisation | dreapta | 18% | `right: 0%` |
| Video Editing | dreapta | 50% | `right: -8%` |
| Vibe Coding | dreapta | 82% | `right: 0%` |

Actualizez tipul `SkillDef` să conțină `offset: string` în loc de valoarea fixă `-2%`, apoi în render folosesc `{ left: offset }` sau `{ right: offset }` per iconiță.

**3. Restul**
- Blocul "Alex Ștefan" + subtitle rămâne bottom-right (neschimbat).
- Grid-ul mobil rămâne neschimbat.

## Fișiere modificate
- `src/components/Hero.tsx` — singurul fișier atins.

## Verificare
- `bun run build`
- Screenshot Playwright la 1920×1080 pentru a confirma că iconițele urmăresc curbura cercului și portretul nu intră în navbar.

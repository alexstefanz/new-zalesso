Plan: restructurare completă a secțiunii Hero pentru layout bottom-center cu iconițe flancând cercul.

### 1. Schimbare layout de bază (`src/components/Hero.tsx`)
- Înlocuim grid-ul `lg:grid-cols-[2.5fr_1fr]` cu un container flex vertical.
- Secțiunea hero: `h-screen min-h-[720px] flex flex-col justify-end items-center overflow-hidden noise`.
- Container interior: `max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-12` comun pentru imagine + iconițe.

### 2. Portret bottom-center
- Portretul înfășurat într-un container `relative aspect-square` centrat pe orizontală și aliniat la baza banner-ului (`items-end`).
- Dimensiune bazată pe viewport: `w-[min(72vh,55vw)]` (sau similar), cu `max-w` controlat ca să nu atingă header-ul și să lase loc pentru textul din bottom.
- Eliminăm `translate-x-[15%]` și `-mb-[10vh]` — imaginea rămâne centrată.
- Păstrăm animația de intrare fade/scale pentru portret.

### 3. Iconițe pe stânga și dreapta cercului
- 6 iconițe împărțite 3+3:
  - **Stânga:** arc de 90° în jurul laturii stângi (ex. 225° → 135°).
  - **Dreapta:** arc de 90° în jurul laturii drepte (ex. 315° → 45°).
- Raza rămâne lipită de marginea cercului mov (~50–52% din container).
- Iconițe statice (fără animație de float), la fel ca acum; păstrăm doar hover subtil.
- Etichetele rămân sub iconițe, dimensionate `text-[9px] lg:text-[11px]`.
- Pe mobile păstrăm grid-ul compact de 6 iconițe de sub portret.

### 4. Text și CTA în partea de jos
- Bloc text separat, centrat în bottom, cu padding-bottom consistent.
- Linia 1: `Alex Ștefan Z.` — font bold, gradient text, `whitespace-nowrap`.
- Linia 2: `Web & Graphic Designer based in Iași, Romania` — tracking normal, text-muted, poate fi pe două rânduri doar pe ecrane foarte mici.
- Butonul `Get a Free Consultation` mutat împreună cu textul, dimensiune redusă ca în varianta anterioară.
- Păstrăm animațiile de intrare fade-up pentru text și buton.

### 5. Responsive
- Desktop: imagine + iconițe flancante + text strip bottom.
- Tablet/mobile: portret centrat, iconițe sub portret în grid, text și buton sub iconițe.
- Verificare pe viewport-ul utilizatorului (2255×956) și pe FHD.

### 6. Verificare finală
- `bun run build` pentru validare TypeScript / Tailwind.
- Screenshot Playwright în viewport 2255×956 pentru confirmare vizuală.

### Ce nu se modifică
- Assetul `alex-circle.png.asset.json` rămâne neschimbat.
- Navbar-ul rămâne centrat sus în pastila liquid glass; nu atingem header-ul.
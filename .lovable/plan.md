Plan de ajustare pentru iconițele din hero

1. Măsurăm în screenshot-ul actual raportul dintre diametrul vizibil al cercului mov și înălțimea portretului, pentru a determina arcul exact pe care trebuie să stea iconițele.
2. În `src/components/Hero.tsx` recalculăm array-ul `skillDefs` cu un arc mult mai larg (de exemplu 115°–245°) și o rază care să ajungă exact pe marginea exterioară a cercului mov, nu doar lângă portret.
3. Distribuim cele 6 iconițe uniform pe acel arc (pași egali de unghi), astfel încât să nu mai fie grupate în partea de jos.
4. Translăm întregul arc în sus (ajustăm offset vertical / top-ul containerului) pentru ca iconițele superioare să urce, păstrând totuși o distanță sigură față de header-ul fix.
5. Adăugăm breakpoint-uri responsive: pe ecrane mari păstrăm arcul complet, pe ecrane mai mici reducem raza și dimensiunea iconițelor pentru a nu intra în header.
6. Verificăm rezultatul cu Playwright la 1920×1080 și la viewport-ul actual 2255×956 pentru a ne asigura că arcul e congruent cu cercul mov și că nu depășește marginile.
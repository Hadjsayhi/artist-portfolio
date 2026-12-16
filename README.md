# Zacharo Karakonstanti · Artist Portfolio

Δίγλωσσο portfolio ζωγραφικής σε Next.js App Router, TypeScript και SCSS. Η νέα έκδοση
χρησιμοποιεί τις εικόνες, τις συλλογές, το βιογραφικό και τα στοιχεία επικοινωνίας
του υπάρχοντος portfolio.

## Προεπισκόπηση σε VS Code

Με Node.js 22 ή νεότερο:

```powershell
npm ci
npm run dev
```

Άνοιξε `http://localhost:3000/el/` για ελληνικά ή `http://localhost:3000/` για αγγλικά.
Από κινητό στο ίδιο δίκτυο, τρέξε `npm run dev -- --hostname 0.0.0.0`
και άνοιξε τη διεύθυνση IP του υπολογιστή στη θύρα 3000.

## Περιεχόμενο

- `src/data/artworks.ts` και `src/data/collections.ts` — έργα και συλλογές.
- `public/artworks/` — οι εικόνες των έργων.
- `src/views/About.tsx` — δίγλωσσο βιογραφικό και εκθέσεις.
- `src/data/contact.ts` — email, Instagram, Etsy και Saatchi Art.
- `src/app/globals.scss` — εμφάνιση σε desktop, tablet και κινητό.

Το «Hold Me Tight» χρησιμοποιείται στην αρχική ως προσωρινή επιλογή από την υπάρχουσα
έκδοση. Διαστάσεις, τεχνική, χρονολογία και διαθεσιμότητα εμφανίζονται όταν προστεθούν
στα στοιχεία ενός έργου. Ελέγξτε το τελικό περιεχόμενο πριν την επίσημη δημοσίευση.

## Έλεγχοι και στατικό hosting

```powershell
npm run lint
npm run build
```

Το `out/` περιέχει τις στατικές σελίδες. Για hosting σε υποφάκελο, όρισε
`NEXT_PUBLIC_BASE_PATH` (π.χ. `/artist-portfolio`) κατά το build. Το `.nojekyll`
περιλαμβάνεται στο export για GitHub Pages. Όρισε `NEXT_PUBLIC_LAUNCH_READY=true`
στο τελικό build για να επιτρέψεις ευρετηρίαση. Η προεπιλογή είναι προεπισκόπηση.

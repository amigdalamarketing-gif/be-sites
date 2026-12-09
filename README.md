# be-sites

Siti paese Blue Evolution in versione statica (Astro). Primo passo: clone di blueevolution.biz.

## Come funziona
- `src/data/pages/*.json`: contenuti delle pagine, convertiti dall'export WordPress (struttura Elementor semplificata).
- `src/components/Node.astro`: disegna sezioni e blocchi a partire da quei dati.
- `src/lib/site.ts`: impostazioni del sito (lingua, logo, menu, contatti). Un paese nuovo = nuove impostazioni + contenuti tradotti.
- Immagini e video per ora restano collegati a blueevolution.biz; verranno spostati qui quando arrivano gli archivi.

## Comandi
- `npm install`
- `npm run dev` (anteprima locale)
- `npm run build` (sito finale in `dist/`)

Cloudflare Pages: comando di build `npm run build`, cartella di uscita `dist`.

## Regole
- Mai caricare qui l'export XML di WordPress: contiene i messaggi ricevuti dai moduli.
- Il sito è bloccato per i motori di ricerca (`robots.txt` e `noindex`) finché non viene approvato.

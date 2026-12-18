# CDU Hochdorf - Kommunalwahl 2024

Website der **CDU Hochdorf** zur Wahl des Hochdorfer Gemeinderats am 09. Juni 2024
(Kandidatenvorstellung und Wahlprogramm), gehostet auf GitHub Pages.

## Struktur

```text
Kommunalwahl2024/
├── .github/workflows/   # CI: Build & Deploy nach GitHub Pages
├── website/             # Next.js-Website
├── docs/                # Coding-Regeln & Anleitungen
├── install.bat          # Windows-Doppelklick: Dependencies installieren
├── start.bat            # Windows-Doppelklick: Dev-Server starten
└── README.md            # ← du bist hier
```

Details zur Website: siehe [website/README.md](./website/README.md).

Inhalte ändern:

- Stammdaten (Anbieter, Kontakt, Termine, Downloads): [website/lib/site-config.ts](./website/lib/site-config.ts)
- Kandidaten: [website/lib/candidates.ts](./website/lib/candidates.ts)
- Wahlprogramm (Rückblick und TOP 1-8): [website/lib/program.ts](./website/lib/program.ts)

## Schnellstart (Windows)

`install.bat` doppelklicken (einmalig), dann `start.bat` - öffnet den Dev-Server
im Browser. Plattformunabhängig: im `website/`-Ordner `npm install` und `npm run dev`.

## Live

- GitHub Pages: <https://cduhochdorf.github.io/Kommunalwahl2024/>

## Downloads

Das Wahlprogramm als PDF liegt als Release-Anhang im Repository
(Release `Wahlprogramm2024`) und wird von der Website dorthin verlinkt:

- <https://github.com/cduhochdorf/Kommunalwahl2024/releases/download/Wahlprogramm2024/CDU-Hochdorf-Wahlprogramm2024.pdf>

Zum Anhören gibt es auf den Programmseiten und bei jedem Kandidaten einen
**Vorlesen**-Button (Sprachausgabe des Browsers, keine Audiodateien).

## Nützliche Tools

### Bilder für Web komprimieren

Format: **WebP** (Qualität ~80, max. 1200-1600 px lange Seite)

- <https://squoosh.app/editor>

### Performance & SEO prüfen

- <https://pagespeed.web.dev/> - Lighthouse-Score (Performance, SEO, A11y)
- <https://search.google.com/test/rich-results> - JSON-LD validieren
- <https://opengraph.xyz/> - Social-Sharing-Preview
- <https://validator.w3.org/> - HTML-Validierung

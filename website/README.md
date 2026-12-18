# Website CDU Hochdorf - Kommunalwahl 2024

Statische Next.js-Website der **CDU Hochdorf** zur Gemeinderatswahl am 09. Juni 2024.
Deploy auf GitHub Pages, kein Backend.

## Stack

- **Next.js** mit static export (`output: "export"`) → reines HTML+CSS+JS
- **TypeScript** (strict), **Tailwind CSS**, **lucide-react** für Icons
- Hell/Dunkel-Modus über `next-themes`
- Vorlesen-Button über die Sprachausgabe des Browsers (Web Speech API), ohne Audiodateien
- Volltextsuche im Header, läuft komplett im Browser (Index aus den Daten in `lib/`)

## Erste Schritte

```powershell
cd website
npm install
npm run dev
```

Oder per `start.bat` im Repo-Root (Doppelklick). Site läuft auf <http://localhost:3000>.

Production-Build: `npm run build` → fertiger statischer Output in `website/out/`.

## Inhalte ändern

Die Texte stehen als Daten in `lib/`, die Seiten lesen von dort:

- [lib/site-config.ts](lib/site-config.ts) - Stammdaten: Anbieter und Kontakt (Impressum, Footer),
  Domain (`SITE_URL`) für Canonical-Links, Sitemap und robots.txt, Termine, Download-Links
  und die Bilder der Startseite
- [lib/candidates.ts](lib/candidates.ts) - Kandidatinnen und Kandidaten (Eckdaten, Foto, Vorstellungstext)
- [lib/program.ts](lib/program.ts) - Wahlprogramm: Rückblick und TOP 1-8 als Liste von
  Inhaltsblöcken (Überschrift, Absatz, Liste, Bild; Typen in [lib/content.ts](lib/content.ts))

Die Texte der Startseite stehen in den Abschnitten unter `components/home/`, Impressum und
Datenschutzerklärung in den jeweiligen Seiten unter `app/`.

Ein neues Thema im Wahlprogramm: Eintrag in `TOPICS` ergänzen - Seite, Übersicht auf der
Startseite, Vor/Zurück-Links und Sitemap entstehen daraus automatisch.

## Projektstruktur

```text
website/
├── app/                      # Routen + Metadaten
│   ├── layout.tsx            # Root-Layout (Metadaten, Theme, JSON-LD)
│   ├── page.tsx              # Startseite (Willkommen)
│   ├── kandidaten/           # Kandidatenvorstellung
│   ├── programm/[slug]/      # Wahlprogramm: Rückblick und TOP 1-8
│   ├── impressum/            # Impressum
│   ├── datenschutz/          # Datenschutzerklärung
│   ├── manifest.ts, robots.ts, sitemap.ts
│   └── not-found.tsx         # 404-Seite
├── components/
│   ├── home/                 # Startseiten-Abschnitte (Hero, Aufruf, Wahlanleitung, Termine, Inhalt)
│   ├── content/              # Inhaltsblöcke, Bilder, Download-Button
│   ├── read-aloud/           # Vorlesen: Button, Wort-Hervorhebung, Sprung per Klick
│   ├── layout/               # Header, Footer, Logo
│   ├── search/               # Suchfeld mit Trefferliste
│   ├── seo/                  # JSON-LD
│   ├── theme/                # Hell/Dunkel
│   └── util/                 # kleine Helfer
├── lib/                      # Inhalte, Stammdaten + Hilfsfunktionen (mit Tests)
└── public/img/               # Bilder (profile/ = Kandidaten, program/ = Wahlprogramm)
```

## Deployment

GitHub Actions ([github-ci.yml](../.github/workflows/github-ci.yml)) baut bei jedem Push
auf `working` und deployt nach GitHub Pages. Unter **Settings → Pages → Source** muss
**„GitHub Actions"** ausgewählt sein.

Die Seite läuft als Projektseite unter `/Kommunalwahl2024`; der Basis-Pfad kommt im CI
automatisch aus `configure-pages` (`NEXT_PUBLIC_BASE_PATH`), lokal ist er leer.

## Lokale Tools

- `npm run dev` - Dev-Server
- `npm run format` / `format:check` - Prettier
- `npm run lint` / `lint:fix` - ESLint (inkl. JSDoc-Pflicht)
- `npm run typecheck` - TypeScript prüfen
- `npm run test` - Unit-Tests (Vitest)
- `npm run spell` - Rechtschreibprüfung (DE+EN)
- `npm run knip` - ungenutzte Dateien/Exports/Pakete finden
- `npm run check` - lint + format:check + spell + typecheck + test
- `npm run docs` - API-Doku (TypeDoc)

Code-Konventionen siehe [../docs/coding-rules.md](../docs/coding-rules.md).

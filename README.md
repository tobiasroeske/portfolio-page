# Portfolio

Persönliches Portfolio von Tobias Roeske. Next.js 16 (App Router, statisch gerendert), TypeScript strict, Tailwind v4, next-intl (`/de` Standard, `/en`). Begriffe: siehe [CONTEXT.md](CONTEXT.md).

## Setup

Voraussetzung: Node laut `.nvmrc` und pnpm (Version über `packageManager` gepinnt, z. B. via `corepack enable`).

```bash
pnpm install
pnpm exec playwright install chromium   # einmalig, für e2e
pnpm dev                                # http://localhost:3000 → leitet auf /de
```

## Scripts

| Script            | Zweck                                               |
| ----------------- | --------------------------------------------------- |
| `pnpm dev`        | Dev-Server                                          |
| `pnpm build`      | Statischer Production-Build                         |
| `pnpm start`      | Build ausliefern                                    |
| `pnpm lint`       | ESLint                                              |
| `pnpm format`     | Prettier schreiben (`format:check` prüft nur)       |
| `pnpm typecheck`  | `tsc --noEmit`                                      |
| `pnpm test`       | Vitest (inkl. Content-Vollständigkeit de/en)        |
| `pnpm e2e`        | Playwright inkl. axe-Check (braucht `pnpm build`)   |
| `pnpm lighthouse` | Lighthouse-Budget (braucht `pnpm build` und Chrome) |

Commits folgen [Conventional Commits](https://www.conventionalcommits.org) (Husky + commitlint); lint-staged formatiert beim Commit.

## Inhalte pflegen

Alle Texte liegen in `src/content/`: `de.ts` und `en.ts` (je eine Locale), das Schema in `schema.ts`; Case Studies als MDX (siehe unten). Seiten lesen Inhalte ausschliesslich über `getContent(locale)` (`src/content/index.ts`) sowie `getCaseStudy` und `getCaseStudyHead` (`src/content/case-studies.ts`); Inhalt und Case Studies werden dabei validiert. Jeder Text muss in beiden Locales existieren – `pnpm test` prüft das.

Die Texte der **Startseite** stehen in `home`, in der Reihenfolge der Abschnitte. Ihre Anker (`#projekte`, `#arbeit`, `#weg`, `#kontakt`) sind in beiden Locales gleich. Die Case Studies haben dasselbe Design wie die Startseite. Die übrigen Seiten (Launcher, Route-Gruppe `(launcher)`) sind die frühere Struktur; sie bleiben bis #33 unter ihren Adressen erreichbar.

Die **Bühne** (`home.stage`) zeigt drei Projekte als Reiter, in der Reihenfolge von `projects`. Der Slug ist zugleich der Hash, der den Reiter öffnet (`/de#llm-booking`). Texte und Beispieldaten der ReSurf-Demo stehen in `home.stage.booking`; Platzhalter wie `{when}` füllt die Demo, das Schema prüft, dass sie vorkommen. Die Demo von Layback Booking steht in `home.stage.inquiry`: eine Anfrage in drei Ansichten und darunter das Surf-Briefing; Zeitraum und Gesamtpreis in der Antwort (`{period}`, `{total}`) kommen aus den gelesenen und berechneten Werten. Die Übersetzer-Demo steht in `home.stage.translator`: drei Absätze mit je mindestens zwei Fassungen (`versions`), durch die „Neu“ der Reihe nach geht. Eine Demo kommt in `src/app/[locale]/page.tsx` über `demos` zu ihrem Projekt. Demos rechnen nur mit Beispieldaten: kein Netzwerkzugriff, keine Analytics-Events.

Farben für hell und dunkel sind Tokens in `src/app/globals.css`, je Zeile als `light-dark(hell, dunkel)`.

Skills stehen mit `id` und Name in `skills.categories`. Stationen und Projekte referenzieren sie über `skills: ["react", …]`; die Gegenrichtung (Skill → Stationen/Projekte) leitet `src/content/skills.ts` ab. Technologien, die nur auf der Projektkarte stehen sollen, kommen in `otherTech`.

Die **Command Palette** ist ein Overlay auf allen Seiten (⌘K / Ctrl+K oder der Knopf in der Kopfzeile). `getCommandPalette` in `src/content/palette.ts` leitet ihre Einträge ab: Abschnitte der Startseite, Projekte der Bühne, deren Case Studies und die Aktionen. Die Technologien, über die man ein Projekt findet, kommen vorerst von der Projektkarte (`projects`). Die Liste des Launchers (`getPalette`) hat bis #33 zusätzlich ihr eigenes Suchfeld. Beschriftungen und zusätzliche Suchwörter stehen in `ui.palette`.

**Case Studies** liegen als MDX pro Locale in `src/content/case-studies/<slug>.<locale>.mdx`; welche Projekte eine haben, steht in `src/content/case-study-slugs.ts`. Pflichtblöcke (als `##`, Reihenfolge fest, Titel wie in `ui.caseStudy.blocks`): Problem, Meine Rolle, Stack, Entscheidungen (2–3 Stück als `###`), Ergebnis. `<Stack />` und `<Links />` zeigen Stack und Links der Projektkarte. Fehlt ein Block, brechen Test und Build ab; bei einer Arbeitsprobe auch dann, wenn Code, Bilder oder Links vorkommen.

## Bewerbungslinks und Analytics

Ein **Bewerbungslink** zeigt in der Statistik, ob eine Firma die Seite geöffnet hat. Dafür an eine beliebige Adresse der Seite `?via=<firma>` hängen:

```
https://portfolio-page-umber-six.vercel.app/de?via=apptiva
https://portfolio-page-umber-six.vercel.app/en/ai-translator/case-study?via=apptiva
```

- Kennung: kurz, klein geschrieben, ohne Leerzeichen und Umlaute (`muster-ag`). Pro Firma eine eigene, keine Namen von Personen: Die Kennung ist für alle sichtbar, die den Link sehen.
- Ein `#…` gehört ans Ende, nach `?via=…`.
- Der Inhalt bleibt gleich, es gibt keine personalisierte Begrüssung.
- Auswertung in Umami unter _Events_: Event `application-link`, Eigenschaft `via`. Der eigene Testaufruf zählt mit.

Umami (ohne Cookies) läuft nur, wenn beim Build `NEXT_PUBLIC_UMAMI_WEBSITE_ID` gesetzt ist, also nur in Production, nicht lokal und nicht in der CI. Neben Seitenaufrufen gibt es diese Events (`src/analytics/track.ts`):

| Event              | Wann                                                           | Daten    |
| ------------------ | -------------------------------------------------------------- | -------- |
| `application-link` | Seite über einen Bewerbungslink geöffnet, einmal pro Laden     | `via`    |
| `cv-download`      | CV heruntergeladen (Startseite oder Launcher)                  | `file`   |
| `case-study-open`  | Case Study geöffnet, je Case Study einmal pro Laden            | `slug`   |
| `palette-use`      | Eintrag der Palette oder Suchtreffer gewählt, ohne Suchbegriff | `target` |

Kommt ein Event oder ein Dienst dazu, muss die Datenschutzerklärung (`legal.privacy` in `de.ts` und `en.ts`) angepasst werden.

Die e2e-Tests der Events brauchen einen Build mit einer beliebigen ID (Umami wird dabei ersetzt, es geht nichts hinaus) und werden sonst übersprungen:

```bash
export NEXT_PUBLIC_UMAMI_WEBSITE_ID=test
pnpm build && pnpm e2e analytics
```

## SEO und Lighthouse-Budget

`src/seo/pages.ts` kennt jede Seite mit Title und Description; daraus entstehen Metadaten, `hreflang`-Alternates und Sitemap. Neue Stationen, Projekte und Case Studies sind automatisch dabei. Die Texte für Startseite, Ausbildung, Skills und Kontakt stehen in `meta` (`de.ts` und `en.ts`), die übrigen leiten sich aus dem Inhalt ab. Impressum und Datenschutz sind `noindex` und fehlen in der Sitemap.

Das Vorschaubild pro Locale (`/de/og.png`, `/en/og.png`) entsteht beim Build in `src/app/[locale]/og.png/route.tsx`. Die Domain kommt von Vercel (`VERCEL_PROJECT_PRODUCTION_URL`); eine eigene Domain wird mit dem nächsten Deployment übernommen.

Das Budget steht in `lighthouserc.json`: Performance, Accessibility, Best Practices und SEO je mindestens 95, gemessen als Median aus drei Läufen auf fünf Seiten (Mobile-Profil). Liegt eine Seite darunter, schlägt die CI fehl. Die Berichte landen lokal in `.lighthouseci/`.

## Handgriffe

Manuelle Schritte (Vercel, Umami, Foto, CV-PDFs): [docs/handgriffe.md](docs/handgriffe.md).

## CI und Branch Protection

Der Workflow `.github/workflows/ci.yml` (Job `ci`) führt lint → format:check → typecheck → test → build → e2e → lighthouse aus. `main` ist geschützt (Einstellung auf GitHub): nur per PR, Status-Check `ci` Pflicht, keine Pflicht-Reviews, kein Force-Push, keine Löschung.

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

| Script           | Zweck                                             |
| ---------------- | ------------------------------------------------- |
| `pnpm dev`       | Dev-Server                                        |
| `pnpm build`     | Statischer Production-Build                       |
| `pnpm start`     | Build ausliefern                                  |
| `pnpm lint`      | ESLint                                            |
| `pnpm format`    | Prettier schreiben (`format:check` prüft nur)     |
| `pnpm typecheck` | `tsc --noEmit`                                    |
| `pnpm test`      | Vitest (inkl. Content-Vollständigkeit de/en)      |
| `pnpm e2e`       | Playwright inkl. axe-Check (braucht `pnpm build`) |

Commits folgen [Conventional Commits](https://www.conventionalcommits.org) (Husky + commitlint); lint-staged formatiert beim Commit.

## Inhalte pflegen

Alle Texte liegen in `src/content/`: `de.ts` und `en.ts` (je eine Locale), das Schema in `schema.ts`. Seiten lesen Inhalte ausschliesslich über `getContent(locale)` (`src/content/index.ts`), das gegen das Schema validiert. Jeder Text muss in beiden Locales existieren – `pnpm test` prüft das.

## CI und Branch Protection

Der Workflow `.github/workflows/ci.yml` (Job `ci`) führt lint → format:check → typecheck → test → build → e2e aus. `main` wird geschützt (Einstellung auf GitHub, nicht im Code): nur per PR, Status-Check `ci` Pflicht, keine Pflicht-Reviews, kein Force-Push, keine Löschung.

Einmalig von einem Repo-Admin zu setzen (Settings → Branches oder per CLI), sobald der Workflow einmal gelaufen ist:

```bash
gh api -X PUT repos/tobiasroeske/portfolio-page/branches/main/protection --input - <<'JSON'
{"required_status_checks":{"strict":false,"contexts":["ci"]},"enforce_admins":false,"required_pull_request_reviews":{"required_approving_review_count":0},"restrictions":null,"allow_force_pushes":false,"allow_deletions":false}
JSON
```

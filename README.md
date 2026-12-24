# Aquafarer Inflatable Pool

Multilingual (37 languages) marketing and B2B platform for **Aquafarer Inflatable Pool** — premium drop stitch inflatable swimming pools. Compliance is model-scoped: the site separates brand, operating team and legal entity in `src/config/facts.json`, publishes one type-test campaign for one model, and never makes catalog-wide certification claims.

- **Site:** https://inflatablepoolfactory.com — 2,700+ built pages, 2,000+ sitemap URLs
- **Stack:** Astro 7 (Vite 8 / Rolldown, `output: 'static'`) · Tailwind CSS 4 · TypeScript · MDX · Cloudflare Pages + 5 Workers · D1 · R2 · Vectorize
- **Engineering SSOT:** `src/data/catalog/catalog-index.ts` (48 standard SKUs) · **Compliance:** `src/data/compliance/` · **Architecture:** `TECH.md`

## Quick Start

```bash
npm install        # Node >= 22.12.0
npm run dev        # dev server at localhost:4321
npm run build      # full pipeline -> ./dist
npm run preview    # preview the production build
npm run check      # astro check + ESLint + Prettier + i18n + assets + AI content + Ask/FAQ + secrets
npm run quality    # check + test suites + build + route/link audits
npm audit          # dependency security baseline
```

Daily deploy: push to `main` — CI builds, runs all gates, uploads `public/` assets to R2 (stale-object pruning is a dry-run unless explicitly confirmed) and deploys `dist/` to Cloudflare Pages.

## Repository Map

| Area                          | Location                                                                                                 |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| Routing & redirects           | `astro.config.ts` (`LEGACY_REDIRECTS`), `functions/_middleware.ts`                                       |
| Site configuration            | `src/config.yaml` → `vendor/integration/` → `site:config` virtual module                                 |
| Contact / social SSOT         | `src/config/facts.json`, `src/config.yaml` (`branding.whatsapp_number`), `src/data/site/navigation.yaml` |
| Languages (37) & locale logic | `src/i18n/` (config, utils, root-only routes, generated build data)                                      |
| Navigation (YAML-driven)      | `src/data/site/navigation.yaml`, `src/navigation.ts`                                                     |
| Page content per language     | `src/data/pages/{lang}/*.yaml` → build-time `src/i18n/generated/`                                        |
| UI translations               | `src/i18n/generated/ui-all.ts`; runtime copy at `public/data/i18n-config.json`                           |
| Catalog SSOT (48 SKUs)        | `src/data/pool-catalog.ts` + `src/data/sku-engineering.ts` → `src/data/catalog/catalog-index.ts`         |
| Compliance / claims           | `src/data/compliance/{standards,test-reports,product-claims,warranty-terms,ask-faq-governance}.ts`       |
| GEO / AI data                 | `src/data/geo/{sku-knowledge,sku-graph}.ts`, `src/data/knowledge-graph.ts`, `src/utils/schema-graph.ts`  |
| Business solutions            | `src/data/solutions.ts` → `src/pages/solutions/` (root-only, 4 tracks)                                   |
| Architecture doc              | `TECH.md` (data flow, gates, claim rules, security baseline)                                             |
| Content collections           | `src/content.config.ts` (posts, products, technology, case-use, guides, pool ideas)                      |
| JSON-LD entity hub            | `src/utils/schema-graph.ts` + `src/config/facts.json`                                                    |
| Components                    | `src/components/` (common, widgets, blog, admin, seo, randdcenter)                                       |
| Styles                        | `src/assets/styles/tailwind.css` (CSS-first theme)                                                       |
| Cloudflare Workers (5)        | `workers/{contact,ai,admin,news,automation}-worker/`, shared `workers/shared/`                           |
| D1 migrations                 | `migrations/`                                                                                            |
| Build pipeline & gates        | `scripts/` (see `npm run build` in `package.json`)                                                       |
| Keystatic CMS                 | `/keystatic` routes under `src/pages/keystatic/`, `keystatic.config.ts`                                  |
| Quality-report PDFs           | `public/files/quality/` (DSP-400 type-test reports — factory QC evidence)                                |

## Quality Gates

Every change passes:

1. `npm run check` — astro check (0 errors), ESLint, Prettier, translation alignment, asset ledger, AI content review, Ask/FAQ governance, secret scan
2. Data gates — `test:pool-catalog` (48 SKUs), `test:product-claims`, `test:entity`, `test:product-copy`, `test:spa-assets`, `audit:spa-claims --strict`, `audit:setup-time`
3. `npm run build` — `geo-build` data gates, 2,700+ pages, `validate-dist`, `check-sku-locales`, `check-schema`, `check-release`
4. Test suites — `test:assets` / `test:content` / `test:ai` / `test:pdf` / `test:oem` / `test:prices` / `test:sample` / `test:automation` / `test:corpus` / `test:body-limit` / `test:admin-token` / `test:r2-prune`; Ask/FAQ governance is `check:ask-faq`
5. `npm run check:links` — 0 broken internal links; `npm run check:routes` — route matrix 0 errors
6. `npm audit` — no critical advisories; remaining high/moderate advisories are reviewed build/dev transitives
7. Internal reports: `npm run report:sku-packaging`, `npm run report:sitemap` → `dist/reports/`
8. Zero mojibake (`\uFFFD`) anywhere in `src/` and `dist/`

## Key Rules

- New legacy URLs go into `LEGACY_REDIRECTS` in `astro.config.ts` — never as `Astro.redirect()` page files.
- Large generated JSON stays in `src/i18n/generated/` (gitignored) — never in `public/` (Cloudflare Pages 25 MiB limit).
- Product images are WebP (1600px, q82); `src/data/site/image-dimensions.json` is regenerated by every build.
- AI-assisted content requires `aiGenerated: true` + `aiReview` records in `src/data/site/ai-content-reviews.yaml` (enforced by `check-ai-content.mjs`).
- New `public/images/**` files require an `asset-ledger.yaml` entry (enforced by `check-asset-ledger.mjs`).
- English canonical lives at the root; other locales under `/<lang>/`. EN-only routes are listed in `src/i18n/root-only.ts`.
- Product facts (SKU, size, wall, packed weight, FOB reference) are read from `catalog-index.ts` — never retyped in YAML or pages.
- Contact details and social links are read from `facts.json` / `config.yaml` / `navigation.yaml` — never hard-coded.
- Test evidence belongs to the tested model, lot and specimens only; never extend it to sibling SKUs.
- Certifications, standard applicability and water capacity are model- and market-specific; pending is published as pending.
- FOB references are quotation basis, not retail prices, and are never emitted as `Offer` on wholesale pages.
- SPA tubs are heated by external equipment — no "constant temperature" or self-heating wording.
- `null` catalog fields mean "not published": render `on request` / quotation-confirmed, never an estimate.
- Warranty, return and delivery commitments are per order until an approved policy document exists.
- Setup time: 5–15 minutes inflation + 15–30 minutes setup; filling time is separate (enforced by `audit:setup-time`).

See `AGENTS.md` for agent operating rules and the full verification checklist, and `TECH.md` for the data-flow architecture and security baseline.

## License

See `LICENSE.md`.

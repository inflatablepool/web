# Technical Architecture — Aquafarer Inflatable Pool

This document describes how the site is built and, in particular, how product
and compliance data flows from a single source into pages, structured data and
AI knowledge. It complements `README.md` (overview) and `AGENTS.md` (agent
instructions). If code and this document disagree, the code and its gates win —
update this file in the same change.

## 1. Stack and rendering

- Astro 7 static build (`output: 'static'`), Tailwind CSS 4, TypeScript, MDX.
- Cloudflare Pages for `dist/`, R2 for `public/` assets, D1 + 5 Workers for
  contact, AI, admin, news and automation.
- English is canonical at the root (`/products/specs/`); other locales live at
  `/<lang>/`. Root-only routes are listed in `src/i18n/root-only.ts`.

## 2. Data layers

There are four layers. Lower layers never import upper layers.

| Layer      | Module(s)                                                                                                                | Responsibility                                                                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Editorial  | `src/data/pages/{lang}/*.yaml`, `src/content/**`                                                                         | Marketing copy, FAQ, page sections. Localized YAML is build input, not a second source of product facts.                                                |
| Catalog    | `src/data/pool-catalog.ts`, `src/data/sku-engineering.ts`, `src/data/catalog/catalog-index.ts`                           | Published size, wall, packed weight and FOB reference per SKU. `catalog-index.ts` is the only read API for pages/gates. Unpublished values stay `null`. |
| Compliance | `src/data/destructive-test-results.ts`, `src/data/compliance/test-reports.ts`, `standards.ts`, `product-claims.ts`       | What has actually been tested or certified. One campaign, one lot, one model. Standards scope and pending statuses.                                     |
| GEO        | `src/data/geo/sku-knowledge.ts`, `src/data/geo/sku-graph.ts`, `src/data/knowledge-graph.ts`, `src/utils/schema-graph.ts` | SKU-level knowledge lines, JSON-LD entities, Dataset and ProductGroup relations. Derived from the layers above only.                                    |

### 2.1 Catalog

- `pool-catalog.ts` is the published factory catalog: 48 standard SKUs in 4
  families (23 round, 15 rectangular/square, 7 square/rectangular SPA,
  3 round SPA), size labels, wall labels, packed weight where published and
  FOB Qingdao reference price.
- `sku-engineering.ts` holds engineering baselines and the pressure definitions;
  carton dimensions, net/gross weight, MOQ and container counts are `null`
  until the factory publishes them.
- `catalog-index.ts` joins both into `CatalogSku` records (category, parsed
  dimensions, wall thickness in mm, price record, test-report ids, claim ids,
  evidence status) and exposes `catalogSkus`, `catalogFamilies`,
  `getSkusByFamily`, `catalogTotals`.
- Never duplicate SKU numbers, sizes or prices in YAML or page copy. Read them
  from the index.

### 2.2 Compliance

- `destructive-test-results.ts` is the published FB-DSP-400 matrix and the four
  signed report links. It is the only place the measured values are stored.
- `compliance/test-reports.ts` maps that campaign to a typed `TestReport`
  (SR341220, LOT-202611-A08, 3 units, 2026-11-09 → 2026-11-13) and never
  invents or re-keys values.
- `compliance/standards.ts` records each standard's published scope,
  exclusions, markets, status and required evidence. A standard being listed is
  not a certification. `verified` is never used for a product standard without
  model-level evidence.
- `compliance/product-claims.ts` stores every publishable claim with an explicit
  SKU list. Wildcards (`ALL`) are rejected by the gate. Pending certificates can
  be described as pending, never as certified.

### 2.3 GEO output

- `geo/sku-knowledge.ts` renders one line per SKU for `public/llms-full.txt`
  with an evidence-scope preamble; weights say `on request` when unpublished.
- `geo/sku-graph.ts` builds a `Product` node per SKU with `isVariantOf`
  (family ProductGroup), `manufacturer` (organization) and `subjectOf` → the
  Dataset **only** for SR341220.
- `utils/schema-graph.ts` owns the organization/brand hub and `datasetNode()`.
- `scripts/generate-ai-corpus.mjs` chunks built HTML into `dist/ai-corpus/*` under this inclusion policy: the page must be self-canonical on an allowed host (inflatablepoolfactory.com / www), indexable, above the thin-content threshold and outside excluded prefixes. Missing, malformed, foreign-origin or cross-page canonical metadata is rejected and counted in the skip report.

### 2.4 Solutions content

`src/data/solutions.ts` defines four business tracks (distributors, rental and
events, hotels and resorts, private-label brands). Each track names its buyer
needs, hand-picked catalog SKU references, operations guidance, packaging and
OEM notes, and an evidence-scope statement. Pages under `src/pages/solutions/`
render that data; they are root-only routes, listed in `src/i18n/root-only.ts`
and in the GEO root-page list, and `test:pool-catalog` verifies every
recommended SKU exists. The homepage and footer link to all four tracks.

## 3. Data flow

```
pool-catalog.ts ─┐
sku-engineering.ts ─┴─► catalog/catalog-index.ts ─┬─► product pages (Available Models)
                                                  ├─► /products/specs (matrix + anchors)
                                                  ├─► /products/compare (SKU compare + RFQ)
                                                  ├─► geo/sku-knowledge.ts ─► llms-full.txt ─► ai-corpus
                                                  └─► geo/sku-graph.ts ─► specs ItemList JSON-LD

destructive-test-results.ts ─► compliance/test-reports.ts ─┬─► datasetNode() ─► results page
                                                            └─► product-claims.ts ─► claim gate
compliance/standards.ts ─► certifications page (EN applicability table)
```

## 4. Build pipeline and gates

`npm run build` (order matters):
`geo-build.mjs` → `generate-data-json` → `generate-geo-files` → `_gen-uiall` →
`_gen-pages` → icon/image steps → asset ledger + AI content gates →
`astro build` → normalize links → product PDFs → mirror root EN → fold
untranslated → sitemaps → merchant feed → `validate-dist` →
`check-sku-locales` → `check-schema` → `clean-public-assets` → `generate-ai-corpus` → `check-release`.

`geo-build.mjs` runs the data gates before any HTML is generated:
`check-pool-catalog.ts`, `check-product-claims.mjs`, `check-entity-consistency.mjs`.

| Gate                      | Script / command                       | Enforces                                                                                                                                                                                     |
| ------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SKU catalog               | `npm run test:pool-catalog`            | 48 unique SKUs, valid families/categories, parseable dimensions, positive walls, price present, report/claim references exist                                                                |
| Claims                    | `npm run test:product-claims`          | No catalog-wide certification, no unqualified standard mentions, no wildcard SKU scope, no `verified` product standard                                                                       |
| Entity                    | `npm run test:entity`                  | `facts.json` ↔ `geo/entity.json` agreement, no unverified registration details                                                                                                               |
| Copy                      | `npm run test:product-copy`            | Blocks `no permits`, `no bulging/sagging`, `rigid like a hard-sided pool`, `survives summer seasons`, self-heating; reviews `UV-resistant`                                                   |
| SPA assets                | `npm run test:spa-assets`              | Insulated SPA naming, external-heating wording, approved SPA gallery images only                                                                                                             |
| SPA wording (all locales) | `npm run audit:spa-claims -- --strict` | No constant-temperature/self-heating SPA claims, including inflected forms                                                                                                                   |
| Locales + llms            | `npm run check:sku-locales`            | Every locale exposes all 48 SKUs, size labels and FOB references; llms-full has the SKU section and keeps test evidence on SR341220                                                          |
| Setup time (all locales)  | `npm run audit:setup-time`             | Blocks conflicting "under 10/30 minutes", "5 to 10 minutes" and "minutes-to-an-hour" claims in 35 languages; the standard is 5–15 min inflation + 15–30 min setup, filling stated separately |
| Schema                    | `npm run check:schema`                 | ProductGroup variants match the catalog, one Organization node per page, no AggregateRating/Review, one Dataset with stable `@id`, SKU → family/manufacturer/evidence relations              |
| Release artifacts         | `npm run check:release`                | Sitemaps (2000+ URLs), merchant feed prices/images, AI corpus locales, llms SKU section, CMS/admin/auth routes, robots policy                                                                |

### Reports (internal, not published)

- `npm run report:sku-packaging` → `dist/reports/sku-packaging.md`: 48-SKU packaging completeness; missing values stay MISSING.
- `npm run report:sitemap` → `dist/reports/sitemap-diagnostics.md`: canonical, folded duplicates, sitemap inclusion, noindex, hreflang.

## 5. Claim rules (non-negotiable)

1. Test results belong to the model, lot and specimens named in the report.
   Never extend them to a sibling SKU or the catalog.
2. Certification, standard applicability, water capacity and pressure are
   model- and market-specific. Pending is published as pending.
3. FOB references are quotation basis, never retail prices, and never emitted
   as `Offer` on wholesale pages.
4. SPA tubs are heated by external equipment; do not call them
   constant-temperature or self-heating.
5. `null` means "not published". Render `on request`, never an estimate.
6. Setup time is 5–15 minutes of inflation plus 15–30 minutes of positioning/setup; filling time is always separate and varies with water supply.

## 6. Automation worker security

All automation-worker HTTP routes require a shared secret (`AUTOMATION_TOKEN`,
minimum 32 characters) supplied as `Authorization: Bearer <token>` or
`x-automation-token`. If the secret is missing the worker fails closed with
503; wrong or missing credentials return 401. Cron/scheduled execution bypasses
HTTP authorization and calls the internal functions directly. Rotate the secret
by updating the `AUTOMATION_TOKEN` GitHub secret; the deploy workflow syncs it
to the worker.

## 7. Pending factory data

The catalog intentionally carries `null` for carton dimensions, net/gross
weight, MOQ and 20GP/40HQ counts. Product, spec and packaging pages state that
these are confirmed in the quotation. When the factory publishes them, update
`pool-catalog.ts` / `sku-engineering.ts` only — pages and gates pick them up.

## 8. Extending the system

- New SKU: add to the correct series in `pool-catalog.ts`; `test:pool-catalog`
  will fail until the 48-count expectation is deliberately reviewed.
- New test report: add the matrix/report to `destructive-test-results.ts`,
  register it in `compliance/test-reports.ts`, then add a claim with explicit
  `skuIds`. Never reuse the FB-DSP-400 report id.
- New standard: add to `compliance/standards.ts` with scope, exclusions and
  status; the certification table renders it automatically (English).
- New locale page section touching compliance: keep English source authoritative
  and run the gates before translating.
- New page: register root-only routes in `src/i18n/root-only.ts` and the GEO
  root-page list in `scripts/generate-geo-files.ts`.

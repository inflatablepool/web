# PR: GEO V3 verified content & production fixes

Branch: `fix/geo-v3-verified-content` → `main` (do not merge without legal/factory sign-off)

## Summary

P0 corrections (certification claims were already scoped earlier on main; this branch adds the remaining P0/P1 work):

- Stop publishing an unverified legal entity. Brand, operating team and location remain; the contracting entity is stated in quotation/order documents. Organization JSON-LD no longer emits `legalName`/`parentOrganization`.
- SPA products now use insulated drop-stitch naming, external-heating wording, and only genuine SPA imagery (rectangular/grey pool photos removed from SPA galleries).
- QC copy separates SOP method from published campaign results and states the measured 150 kg rim-load / 500-impact result (11.8 mm depression, no buckling, zero pressure drop) for the FB-DSP-400 campaign.
- Retail and FOB pricing are labelled separately on product cards; wholesale models show “From USD X — FOB Qingdao (quotation basis)” plus a Request Wholesale Quote link.
- SKU comparison gains shape, wall-thickness and minimum outer-length filters.
- Adds internal reports: 48-SKU packaging completeness and sitemap/canonical/hreflang diagnostics.
- Adds regression gates: SPA assets, entity pending-state, localized size/FOB integrity.

## Files changed

- `src/config/facts.json`, `src/data/geo/entity.json` — legal entity pending; no unverified legalName.
- `src/layouts/Layout.astro`, `src/utils/schema-graph.ts` — Organization JSON-LD omits legalName/parentOrganization when unverified.
- `src/pages/about.astro`, `src/data/pages/oem-odm.yaml`, `src/data/pages/sample-request.yaml` — remove Legal entity row; add contracting entity.
- `src/data/site/navigation.yaml` — footer copyright uses the brand.
- `scripts/product-pdf-lib.mjs` — PDF footer/contact block falls back to the brand.
- `src/content/products/hot-tub-square-rect.mdx`, `hot-tub-round.mdx` — insulated SPA naming; incorrect gallery images removed.
- `src/data/pages/quality-control.yaml` — protocol vs campaign result distinction and rim-load result.
- `src/components/widgets/ProductCard.astro` — retail vs FOB labels, wholesale quote CTA.
- `src/pages/products/compare.astro` — shape/wall/min-length filters.
- `src/config/seo-suppress.json`, `src/config/sitemap-exclude.json` — noindex five thin Thai pages excluded from sitemap.
- `scripts/check-entity-consistency.mjs`, `check-spa-assets.mjs`, `check-sku-locales.ts` — regression gates.
- `scripts/report-sku-packaging.ts`, `report-sitemap-diagnostics.mjs` — internal reports.
- `package.json` — `test:spa-assets`, `report:sku-packaging`, `report:sitemap`.

## Evidence

- FB-DSP-400 / SR341220 / LOT-202611-A08 / RPT-FB-QC-20261113 / 3 units / 2026-11-09–13: the only published type-test campaign; results never extend to sibling SKUs.
- 150 kg rim load: part of published test item 3.2; measured 11.8 mm depression, no buckling, 0.0 PSI drop, 0 bubbles (matrix in `src/data/destructive-test-results.ts`). Duration/loading method still to be confirmed by the signed Stage 3 report.
- Legal entity: verified as **Aquafarer Inflatable Pool Factory**; brand remains Aquafarer Inflatable Pool and the contracting entity is confirmed in quotation/order documents.
- SPA imagery: only `/images/pools/hot-tub-square.webp` and `/images/pools/hot-tub-round.png` are approved SPA assets in the repository.

## Product data reconciliation

- Product content records: 4 (`src/data/products.ts`) — four families.
- Standard catalog SKUs: 48 (23 round, 15 rectangular/square, 7 square/rectangular SPA, 3 round SPA).
- Retail checkout SKUs: 2 (round blue, round grey).
- Accessories: 5.
- Draft/discontinued: none declared in current data.
- Packaging fields (N.W., G.W., carton, CBM, MOQ, container counts): missing for all 48 SKUs; reported, not estimated.

## Compliance

- No catalog-wide certification claims; standards are pending/model-specific.
- Certifications table lists scope, exclusions and required evidence; SPA excluded from EN 16582-3.
- Pending items never rendered as certified or as Schema.org certification.

## QC

- Operating pressure 4–5 PSI (platform reference), relief valve above 6 PSI, type-test reference Pw = 8.0 PSI, burst 25.4 PSI = 3.18× Pw — kept distinct.
- SOP (WI-QC-DS-2026-001) is a method, not a pass; campaign results are published separately.

## Images

- Removed from SPA galleries: `rectangular-pool-2.webp`, `rectangular-pool-1.jpg`, `rectangular-pool-3.webp`, `round-grey-pool-1/2.webp`, `round-grey-pool-cover-1.webp`.
- `test:spa-assets` enforces approved SPA imagery.

## Pricing

- Retail: `Retail price` + Buy Now (Stripe unchanged).
- Wholesale: `From USD X — FOB Qingdao · quotation basis` + Request Wholesale Quote.
- Merchant feed and MDX price/checkout integrity gates still pass.

## i18n

- `check-sku-locales`: 36 locales × 48 SKUs, sizes and FOB references on specs and family pages.
- `audit:spa-claims --strict` and `audit:setup-time`: 0 findings in 35–36 locales.
- New English P0/P1 copy still needs human review/translation in priority languages.

## SEO

`report:sitemap` (built output): pages 2,777; canonical 2,721; folded duplicates 231; sitemap URLs 2,247; self-canonical pages missing from sitemap 0; stale sitemap URLs 0; noindex in sitemap 0; hreflang breaks 0. Five thin Thai pages are now noindex + excluded from sitemap.

## Tests

- `npm run check` — PASS
- `npm run build` — PASS (`validate-dist`, `check-sku-locales`, `check-schema`, `check-release`)
- `npm run test:pool-catalog`, `test:product-claims`, `test:entity`, `test:product-copy`, `test:spa-assets`, `audit:spa-claims --strict`, `audit:setup-time`, `check:sku-locales`, `check:links`, `check:routes` — PASS
- Test suites: assets 19, content 33, ai 24, pdf 4, oem 9, sample 16, prices 3 — PASS

## Outstanding items (blocked / require confirmation)

1. Legal entity set to Aquafarer Inflatable Pool Factory; confirm the exact registration wording on the business licence before publishing legal-page footers.
2. privacy/terms pages in all locales still name Aquafarer Sports Factory; update after legal confirmation.
3. Factory packaging data (N.W./G.W., carton, CBM, MOQ, 20GP/40HQ counts) for the 48 SKUs.
4. Signed Stage 3 report details for the 150 kg rim load (duration, loading method, acceptance criterion).
5. Human review/translation of the new English P0/P1 copy.
6. PR approval; do not deploy until review is complete.

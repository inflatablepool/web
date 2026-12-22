#!/usr/bin/env tsx
/**
 * SKU packaging completeness report (P1-B).
 *
 * Internal report only — not published. Missing factory data stays "missing",
 * never zero or an estimate.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogSkus } from '../src/data/catalog/catalog-index.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'dist', 'reports');
fs.mkdirSync(OUT_DIR, { recursive: true });

const value = (raw: number | null | undefined, unit = '') =>
  raw === null || raw === undefined ? 'MISSING' : `${raw}${unit ? ' ' + unit : ''}`;

const rows = catalogSkus.map((sku) => {
  const e = sku.engineering;
  return [
    sku.sku,
    sku.productFamilyName,
    sku.category,
    sku.sizeLabel,
    sku.wallLabel,
    value(sku.packedWeightKg, 'kg'),
    value(e.netWeightKg, 'kg'),
    value(e.grossWeightKg, 'kg'),
    e.cartonLengthMm !== null && e.cartonWidthMm !== null && e.cartonHeightMm !== null
      ? `${e.cartonLengthMm}x${e.cartonWidthMm}x${e.cartonHeightMm} mm`
      : 'MISSING',
    value(e.moq),
    value(e.unitsPer20gp),
    value(e.unitsPer40hq),
    `USD ${sku.price.amountUsd.toFixed(2)} FOB Qingdao`,
    sku.testReportIds.length > 0 ? sku.testReportIds.join(', ') : 'none published',
  ].join(' | ');
});

const header =
  '| SKU | Family | Category | Size (m) | Wall | Packed weight | Net weight | Gross weight | Carton (mm) | MOQ | 20GP units | 40HQ units | FOB reference | Test evidence |';
const separator = '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |';

const missing = {
  net: catalogSkus.filter((sku) => sku.engineering.netWeightKg === null).length,
  gross: catalogSkus.filter((sku) => sku.engineering.grossWeightKg === null).length,
  carton: catalogSkus.filter((sku) => sku.cartonDimensionsMm === null).length,
  moq: catalogSkus.filter((sku) => sku.engineering.moq === null).length,
  loading: catalogSkus.filter((sku) => sku.engineering.unitsPer20gp === null || sku.engineering.unitsPer40hq === null)
    .length,
};

const report = [
  '# SKU packaging completeness report',
  '',
  `Generated: ${new Date().toISOString()}`,
  `Standard SKUs: ${catalogSkus.length}`,
  '',
  `Missing: net weight ${missing.net}, gross weight ${missing.gross}, carton dimensions ${missing.carton}, MOQ ${missing.moq}, container loading ${missing.loading}.`,
  '',
  'Missing values are **not** estimated. They are confirmed in the project quotation when the factory publishes them.',
  '',
  header,
  separator,
  ...rows,
  '',
].join('\n');

const file = path.join(OUT_DIR, 'sku-packaging.md');
fs.writeFileSync(file, report, 'utf8');
console.log(
  `[report:sku-packaging] wrote dist/reports/sku-packaging.md (${catalogSkus.length} SKUs, missing: net ${missing.net}, gross ${missing.gross}, carton ${missing.carton}, MOQ ${missing.moq}, loading ${missing.loading})`
);

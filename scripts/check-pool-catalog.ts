#!/usr/bin/env tsx
/**
 * Pool catalog integrity gate (GEO V3, phase 2).
 *
 * Validates the unified SKU index without inventing data:
 * unique SKU codes, valid families/categories, parseable dimensions,
 * published FOB references, evidence references that actually exist, and the
 * standard 48-SKU catalog size.
 */

import {
  catalogFamilies,
  catalogSkus,
  catalogTotals,
  getSkusByFamily,
  type PoolCategory,
} from '../src/data/catalog/catalog-index.ts';
import { TEST_REPORTS } from '../src/data/compliance/test-reports.ts';
import { PRODUCT_COMPLIANCE_CLAIMS } from '../src/data/compliance/product-claims.ts';
import { skuKnowledgeLines } from '../src/data/geo/sku-knowledge.ts';
import { solutions } from '../src/data/solutions.ts';

const EXPECTED_SKUS = 48;
const VALID_CATEGORIES: PoolCategory[] = [
  'round-pool',
  'rectangular-pool',
  'square-pool',
  'round-spa',
  'square-spa',
  'rectangular-spa',
];

const errors: string[] = [];

const seen = new Set<string>();
for (const sku of catalogSkus) {
  if (seen.has(sku.sku)) errors.push(`duplicate SKU ${sku.sku}`);
  seen.add(sku.sku);

  if (!catalogFamilies.some((family) => family.id === sku.productFamilyId)) {
    errors.push(`${sku.sku}: unknown product family ${sku.productFamilyId}`);
  }
  if (!VALID_CATEGORIES.includes(sku.category)) {
    errors.push(`${sku.sku}: invalid category ${sku.category}`);
  }
  if (!sku.outerDimensionsM) {
    errors.push(`${sku.sku}: size label "${sku.sizeLabel}" could not be parsed`);
  } else if (sku.outerDimensionsM.length <= 0 || sku.outerDimensionsM.width <= 0 || sku.outerDimensionsM.height <= 0) {
    errors.push(`${sku.sku}: non-positive outer dimensions`);
  }
  if (sku.wallThicknessMm === null || sku.wallThicknessMm <= 0) {
    errors.push(`${sku.sku}: invalid wall thickness "${sku.wallLabel}"`);
  }
  if (sku.packedWeightKg !== null && sku.packedWeightKg <= 0) {
    errors.push(`${sku.sku}: non-positive packed weight`);
  }
  if (!(sku.price.amountUsd > 0)) errors.push(`${sku.sku}: missing FOB reference price`);
  if (sku.price.currency !== 'USD' || sku.price.status !== 'active') {
    errors.push(`${sku.sku}: invalid price record`);
  }
  if (sku.includedItems.length === 0) errors.push(`${sku.sku}: no included items from the catalog series`);

  for (const reportId of sku.testReportIds) {
    if (!TEST_REPORTS.some((report) => report.id === reportId)) {
      errors.push(`${sku.sku}: unknown test report ${reportId}`);
    }
  }
  for (const claimId of sku.complianceClaimIds) {
    if (!PRODUCT_COMPLIANCE_CLAIMS.some((claim) => claim.id === claimId)) {
      errors.push(`${sku.sku}: unknown compliance claim ${claimId}`);
    }
  }
}

const familySkus = catalogFamilies.flatMap((family) => family.skuIds);
if (familySkus.length !== catalogSkus.length) {
  errors.push(`family index covers ${familySkus.length} SKUs, catalog has ${catalogSkus.length}`);
}
for (const family of catalogFamilies) {
  if (family.skuIds.length === 0) errors.push(`family ${family.id}: no SKUs`);
  const expected = [...new Set(getSkusByFamily(family.id).map((sku) => sku.category))].sort();
  const actual = [...family.categories].sort();
  if (JSON.stringify(expected) !== JSON.stringify(actual)) {
    errors.push(`family ${family.id}: categories ${actual.join(',')} != SKU categories ${expected.join(',')}`);
  }
}

for (const report of TEST_REPORTS) {
  for (const result of report.results) {
    if (!result.specimen) errors.push(`${report.id}: result ${result.testId} has no specimen`);
    if (!result.acceptanceCriteria) errors.push(`${report.id}: result ${result.testId} has no acceptance criteria`);
    if (result.method && result.method === result.acceptanceCriteria) {
      errors.push(`${report.id}: result ${result.testId} infers method from the acceptance criteria`);
    }
  }
}

for (const report of TEST_REPORTS) {
  for (const sku of report.skuIds) {
    if (!seen.has(sku)) errors.push(`test report ${report.id}: unknown SKU ${sku}`);
  }
}

for (const line of skuKnowledgeLines) {
  if (!/^- [A-Z0-9]+ \| /.test(line)) errors.push(`llms SKU line malformed: ${line.slice(0, 80)}`);
  if (line.includes('RPT-FB-QC-20261113') && !line.startsWith('- SR341220 |')) {
    errors.push(`test evidence extended beyond SR341220: ${line.slice(0, 80)}`);
  }
}
if (skuKnowledgeLines.length !== catalogSkus.length) {
  errors.push(`llms SKU lines: ${skuKnowledgeLines.length} != ${catalogSkus.length}`);
}
for (const solution of solutions) {
  if (solution.recommendedSkus.length === 0) errors.push(`solution ${solution.slug}: no recommended SKUs`);
  for (const sku of solution.recommendedSkus) {
    if (!seen.has(sku)) errors.push(`solution ${solution.slug}: unknown SKU ${sku}`);
  }
}

if (catalogTotals.skuCount !== EXPECTED_SKUS) {
  errors.push(`catalog has ${catalogTotals.skuCount} SKUs, expected ${EXPECTED_SKUS} standard SKUs`);
}

if (errors.length > 0) {
  console.error(`[pool-catalog] FAIL (${errors.length} error(s))`);
  for (const error of errors) console.error('  - ' + error);
  process.exit(1);
}

console.log(
  `[pool-catalog] PASS (${catalogTotals.skuCount} SKUs / ${catalogTotals.familyCount} families: ` +
    `${catalogTotals.byCategory['round-pool']} round, ` +
    `${catalogTotals.byCategory['rectangular-pool']} rectangular, ` +
    `${catalogTotals.byCategory['square-pool']} square, ` +
    `${catalogTotals.byCategory['square-spa']} square/rect SPA, ` +
    `${catalogTotals.byCategory['rectangular-spa']} rectangular SPA, ` +
    `${catalogTotals.byCategory['round-spa']} round SPA; ` +
    `${catalogTotals.withPublishedWeight} with published weight, ${catalogTotals.withTestEvidence} with test evidence)`
);

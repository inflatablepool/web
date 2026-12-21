/**
 * SKU-level knowledge lines for `llms-full.txt` (GEO V3, phase 5).
 *
 * The lines are generated from the catalog index only. Evidence labels are
 * explicit: manufacturer-specified specification data, published-only weights,
 * and test evidence limited to the one tested model.
 */

import { catalogSkus, type CatalogSku, type PoolCategory } from '../catalog/catalog-index';

export const SKU_EVIDENCE_SCOPE =
  'Evidence scope: dimensions, wall thickness and FOB references are manufacturer-specified catalog data. Packed weights are published only where stated ("on request" otherwise). Published type-test evidence exists for SR341220 only (campaign RPT-FB-QC-20261113, lot LOT-202611-A08); no catalog-wide certification is claimed. Standard applicability is assessed per model, water depth and destination market.';

const CATEGORY_LABELS: Record<PoolCategory, string> = {
  'round-pool': 'Round Pool',
  'rectangular-pool': 'Rectangular Pool',
  'square-pool': 'Square Pool',
  'round-spa': 'Round SPA Tub',
  'square-spa': 'Square SPA Tub',
  'rectangular-spa': 'Rectangular SPA Tub',
};

export function skuKnowledgeLine(sku: CatalogSku): string {
  const weight = sku.packedWeightKg === null ? 'on request' : `${sku.packedWeightKg} kg packed`;
  const evidence =
    sku.testReportIds.length > 0 ? `${sku.testReportIds.join(', ')} (model-scoped)` : 'none published';
  const parts = [
    sku.sku,
    CATEGORY_LABELS[sku.category],
    sku.sizeLabel,
    `${sku.wallLabel} wall`,
    `packed weight: ${weight}`,
    `FOB reference: USD ${sku.price.amountUsd.toFixed(2)} FOB Qingdao (quotation basis)`,
    `test evidence: ${evidence}`,
    `compliance: per-model, ${sku.complianceClaimIds.length > 0 ? 'model-scoped claims only' : 'pending'}`,
  ];
  return `- ${parts.join(' | ')}`;
}

export const skuKnowledgeLines: string[] = catalogSkus.map(skuKnowledgeLine);

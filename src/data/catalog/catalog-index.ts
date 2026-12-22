/**
 * Unified catalog read API (GEO V3, phase 2).
 *
 * `pool-catalog.ts` remains the published catalog source (item, size, wall,
 * packed weight, FOB reference). `sku-engineering.ts` adds the engineering
 * baseline. This module joins them with the compliance layer so pages, gates,
 * GEO output and AI corpus can read one SKU-level shape instead of importing
 * three modules and re-deriving the same fields.
 *
 * Nothing here invents data: unknown values stay `null`.
 */

import { poolSeries, type PoolCatalogItem, type PoolCatalogSeries } from '../pool-catalog';
import { skuEngineeringRecords, type SkuEngineeringRecord } from '../sku-engineering';
import { TEST_REPORTS } from '../compliance/test-reports';
import { getClaimsForSku } from '../compliance/product-claims';

export type PoolCategory = 'round-pool' | 'rectangular-pool' | 'square-pool' | 'round-spa' | 'square-spa' | 'rectangular-spa';

export type EvidenceStatus = 'complete' | 'partial' | 'pending';

export interface CatalogPrice {
  priceType: 'fob_reference';
  amountUsd: number;
  currency: 'USD';
  incoterm: 'FOB';
  namedPort: 'Qingdao';
  includesShipping: false;
  status: 'active';
  source: 'factory quotation sheet';
}

export interface CatalogSku {
  sku: string;
  productFamilyId: string;
  productFamilyName: string;
  category: PoolCategory;
  /** Published nominal size label, e.g. "4 x 3 x 1.2 m". */
  sizeLabel: string;
  /** Published wall label, e.g. "20 cm". */
  wallLabel: string;
  /** Parsed outer dimensions in metres; null when the label cannot be parsed. */
  outerDimensionsM: { length: number; width: number; height: number } | null;
  wallThicknessMm: number | null;
  packedWeightKg: number | null;
  cartonDimensionsMm: { length: number; width: number; height: number } | null;
  evidenceStatus: EvidenceStatus;
  includedItems: string[];
  price: CatalogPrice;
  testReportIds: string[];
  complianceClaimIds: string[];
  engineering: SkuEngineeringRecord;
}

export interface CatalogFamily {
  id: string;
  name: string;
  /** Categories actually present among the family SKUs (families can mix shapes). */
  categories: PoolCategory[];
  skuIds: string[];
  wallOptions: string;
  sizeRange: string;
  includedItems: string[];
}

function toNumber(value: string): number | null {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseSize(size: string): { length: number; width: number; height: number } | null {
  const parts = size
    .replace(/[Ø∅]/g, '')
    .split(/[x×]/)
    .map((part) => toNumber(part.trim().replace(/[^0-9.]/g, '')));
  if (parts.some((part) => part === null)) return null;
  const numbers = parts.filter((part): part is number => part !== null);
  if (numbers.length === 3) return { length: numbers[0], width: numbers[1], height: numbers[2] };
  if (numbers.length === 2) return { length: numbers[0], width: numbers[0], height: numbers[1] };
  return null;
}

function parseWallMm(wall: string): number | null {
  const first = wall.split('/')[0]?.replace(/[^0-9.]/g, '');
  if (!first) return null;
  const cm = Number.parseFloat(first);
  return Number.isFinite(cm) ? Math.round(cm * 10) : null;
}

function categoryFor(series: PoolCatalogSeries, dimensions: { length: number; width: number } | null): PoolCategory {
  if (series.id === 'round') return 'round-pool';
  if (series.id === 'hot-tub-round') return 'round-spa';
  const isSquare = dimensions !== null && Math.abs(dimensions.length - dimensions.width) < 0.05;
  if (series.id === 'hot-tub-square-rect') return isSquare ? 'square-spa' : 'rectangular-spa';
  return isSquare ? 'square-pool' : 'rectangular-pool';
}

function evidenceStatusFor(sku: string): EvidenceStatus {
  const hasTestEvidence = TEST_REPORTS.some((report) => report.skuIds.includes(sku));
  return hasTestEvidence ? 'partial' : 'pending';
}

function buildSku(series: PoolCatalogSeries, item: PoolCatalogItem, engineering: SkuEngineeringRecord): CatalogSku {
  const dimensions = parseSize(item.size);
  return {
    sku: item.item,
    productFamilyId: series.id,
    productFamilyName: series.name,
    category: categoryFor(series, dimensions),
    sizeLabel: item.size,
    wallLabel: item.wall,
    outerDimensionsM: dimensions,
    wallThicknessMm: parseWallMm(item.wall),
    packedWeightKg: item.weightKg,
    cartonDimensionsMm:
      engineering.cartonLengthMm !== null && engineering.cartonWidthMm !== null && engineering.cartonHeightMm !== null
        ? {
            length: engineering.cartonLengthMm,
            width: engineering.cartonWidthMm,
            height: engineering.cartonHeightMm,
          }
        : null,
    evidenceStatus: evidenceStatusFor(item.item),
    includedItems: series.included,
    price: {
      priceType: 'fob_reference',
      amountUsd: item.fobUsd,
      currency: 'USD',
      incoterm: 'FOB',
      namedPort: 'Qingdao',
      includesShipping: false,
      status: 'active',
      source: 'factory quotation sheet',
    },
    testReportIds: TEST_REPORTS.filter((report) => report.skuIds.includes(item.item)).map((report) => report.id),
    complianceClaimIds: getClaimsForSku(item.item).map((claim) => claim.id),
    engineering,
  };
}

const engineeringBySku = new Map(skuEngineeringRecords.map((record) => [record.sku, record]));

export const catalogSkus: CatalogSku[] = poolSeries.flatMap((series) =>
  series.items.map((item) => {
    const engineering = engineeringBySku.get(item.item);
    if (!engineering) {
      throw new Error(`Missing engineering record for catalog item ${item.item}`);
    }
    return buildSku(series, item, engineering);
  })
);

function categoriesForFamily(skus: CatalogSku[]): PoolCategory[] {
  return [...new Set(skus.map((sku) => sku.category))];
}

export const catalogFamilies: CatalogFamily[] = poolSeries.map((series) => {
  const skuIds = series.items.map((item) => item.item);
  const familySkus = catalogSkus.filter((sku) => skuIds.includes(sku.sku));
  return {
    id: series.id,
    name: series.name,
    categories: categoriesForFamily(familySkus),
      skuIds,
    wallOptions: series.wallOptions,
    sizeRange: series.sizeRange,
    includedItems: series.included,
  };
});

export function getCatalogSku(sku: string): CatalogSku | undefined {
  return catalogSkus.find((record) => record.sku === sku);
}

export function getCatalogFamily(id: string): CatalogFamily | undefined {
  return catalogFamilies.find((family) => family.id === id);
}

export function getSkusByFamily(id: string): CatalogSku[] {
  return catalogSkus.filter((record) => record.productFamilyId === id);
}

export function getSkusByCategory(category: PoolCategory): CatalogSku[] {
  return catalogSkus.filter((record) => record.category === category);
}

export function getSkusWithTestEvidence(): CatalogSku[] {
  return catalogSkus.filter((record) => record.testReportIds.length > 0);
}

export const catalogTotals = {
  skuCount: catalogSkus.length,
  familyCount: catalogFamilies.length,
  byCategory: {
    'round-pool': getSkusByCategory('round-pool').length,
    'rectangular-pool': getSkusByCategory('rectangular-pool').length,
    'square-pool': getSkusByCategory('square-pool').length,
    'round-spa': getSkusByCategory('round-spa').length,
    'square-spa': getSkusByCategory('square-spa').length,
    'rectangular-spa': getSkusByCategory('rectangular-spa').length,
  },
  withPublishedWeight: catalogSkus.filter((record) => record.packedWeightKg !== null).length,
  withTestEvidence: getSkusWithTestEvidence().length,
} as const;

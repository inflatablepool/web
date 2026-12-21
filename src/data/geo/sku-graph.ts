/**
 * SKU-level knowledge graph (GEO V3, phase 5).
 *
 * Links each catalog SKU to its product family, construction, manufacturer and
 * — only where evidence exists — the published type-test campaign. Relations
 * are derived from the catalog and compliance layers so the graph cannot
 * outrun the published evidence.
 */

import { SITE } from 'site:config';
import { catalogSkus, type CatalogSku } from '../catalog/catalog-index';
import { FB_DSP_400_CAMPAIGN, TEST_REPORTS } from '../compliance/test-reports';
import { ID } from '../../utils/schema-graph';

const siteUrl = String(SITE.site).replace(/\/+$/, '');

export const FAMILY_GROUP_ID: Record<string, string> = {
  round: `${siteUrl}/products/round-blue-drop-stitch-pool/#product-group`,
  'rect-square': `${siteUrl}/products/rectangular-drop-stitch-pool/#product-group`,
  'hot-tub-round': `${siteUrl}/products/hot-tub-round/#product-group`,
  'hot-tub-square-rect': `${siteUrl}/products/hot-tub-square-rect/#product-group`,
};

export interface SkuGraphNode {
  '@type': 'Product';
  '@id': string;
  sku: string;
  name: string;
  category: string;
  material: string;
  productGroupID: string;
  isVariantOf: { '@id': string };
  manufacturer: { '@id': string };
  additionalProperty: Array<{ '@type': 'PropertyValue'; name: string; value: string | number }>;
  /** Present only when a published report explicitly names this SKU. */
  subjectOf?: Array<{ '@id': string }>;
  /** Human-readable evidence scope for AI consumers. */
  evidenceScope: string;
}

function nodeId(sku: string): string {
  return `${siteUrl}/products/specs/#${sku}`;
}

function buildNode(record: CatalogSku): SkuGraphNode {
  const reports = TEST_REPORTS.filter((report) => report.skuIds.includes(record.sku));
  const properties: SkuGraphNode['additionalProperty'] = [
    { '@type': 'PropertyValue', name: 'Outer size (m)', value: record.sizeLabel },
    { '@type': 'PropertyValue', name: 'Wall thickness', value: record.wallLabel },
    { '@type': 'PropertyValue', name: 'FOB reference (USD, FOB Qingdao)', value: record.price.amountUsd },
  ];
  if (record.packedWeightKg !== null) {
    properties.push({ '@type': 'PropertyValue', name: 'Packed weight (kg)', value: record.packedWeightKg });
  }

  return {
    '@type': 'Product',
    '@id': nodeId(record.sku),
    sku: record.sku,
    name: `${record.productFamilyName} ${record.sizeLabel} m`,
    category: record.category,
    material: 'Double-layer PVC drop stitch fabric',
    productGroupID: record.productFamilyId,
    isVariantOf: { '@id': FAMILY_GROUP_ID[record.productFamilyId] },
    manufacturer: { '@id': ID.org },
    additionalProperty: properties,
    ...(reports.length > 0
      ? {
          subjectOf: reports.map(() => ({
            '@id': `${siteUrl}/quality-control/destructive-testing/results/#dataset`,
          })),
        }
      : {}),
    evidenceScope:
      record.sku === FB_DSP_400_CAMPAIGN.skuId
        ? `Published type-test evidence (${FB_DSP_400_CAMPAIGN.id}, lot ${FB_DSP_400_CAMPAIGN.lotNumber}) applies to this SKU only.`
        : 'Catalog data only: no model-specific type-test evidence is published for this SKU.',
  };
}

export const skuGraphNodes: SkuGraphNode[] = catalogSkus.map(buildNode);

export function getSkuGraphNode(sku: string): SkuGraphNode | undefined {
  return skuGraphNodes.find((node) => node.sku === sku);
}

export const skuGraphById = new Map(skuGraphNodes.map((node) => [node.sku, node]));

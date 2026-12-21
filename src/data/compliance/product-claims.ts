/**
 * Model-scoped compliance claims (P0, GEO V3 phase 1).
 *
 * Every public compliance statement must resolve to a claim record here. A
 * claim names the SKUs it covers; blanket scopes such as `ALL` are not
 * permitted. Pending claims may be described as pending, never as certified.
 */

import type { ComplianceClaimType, ComplianceStatus } from './standards';
import { COMPLIANCE_STANDARDS } from './standards';
import { FB_DSP_400_CAMPAIGN, TEST_REPORTS } from './test-reports';

export interface ProductComplianceClaim {
  id: string;
  /** SKUs the claim is valid for. Never a wildcard. */
  skuIds: string[];
  standardCode?: string;
  standardEdition?: string;
  markets: string[];
  intendedUse: string[];
  status: ComplianceStatus;
  claimType: ComplianceClaimType;
  reportId?: string;
  verifiedAt?: string;
  expiryDate?: string;
  evidenceRequired: boolean;
  publicStatement: string;
  internalNotes?: string;
}

export const PRODUCT_COMPLIANCE_CLAIMS: ProductComplianceClaim[] = [
  {
    id: 'claim-fb-dsp-400-destructive-type-test',
    skuIds: [FB_DSP_400_CAMPAIGN.skuId],
    markets: ['Global'],
    intendedUse: ['Residential and commercial use of the tested model'],
    status: 'verified',
    claimType: 'tested_against',
    reportId: FB_DSP_400_CAMPAIGN.id,
    verifiedAt: FB_DSP_400_CAMPAIGN.endDate,
    evidenceRequired: false,
    publicStatement: `Eight destructive type tests were passed on three finished units of ${FB_DSP_400_CAMPAIGN.productCode} (catalog item ${FB_DSP_400_CAMPAIGN.skuId}, ${FB_DSP_400_CAMPAIGN.size}, ${FB_DSP_400_CAMPAIGN.wall}), lot ${FB_DSP_400_CAMPAIGN.lotNumber}, campaign ${FB_DSP_400_CAMPAIGN.id}. The results apply to those units only.`,
    internalNotes: 'Values and signed reports are published on /quality-control/destructive-testing/results.',
  },
  {
    id: 'claim-standards-applicability-review',
    skuIds: [],
    markets: ['EU', 'UK', 'US', 'CA'],
    intendedUse: ['Market-specific conformity review'],
    status: 'not_assessed',
    claimType: 'documented',
    evidenceRequired: true,
    publicStatement:
      'Standard applicability is assessed per model, water depth and destination market. No catalog-wide EN 16582, ASTM F2666 or ANSI/PHTA certification is claimed.',
    internalNotes: 'SKU mapping pending: standards.ts records the published scope of each standard.',
  },
  ...COMPLIANCE_STANDARDS.filter((standard) => standard.status === 'pending').map(
    (standard): ProductComplianceClaim => ({
      id: `claim-pending-${standard.code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      skuIds: [],
      standardCode: standard.code,
      standardEdition: standard.edition,
      markets: standard.markets,
      intendedUse: ['Certification review'],
      status: 'pending',
      claimType: 'certified_to',
      evidenceRequired: true,
      publicStatement: `${standard.code} is pending verification: no certificate original, number, holder or validity period is published for any model.`,
      internalNotes: standard.evidenceRequired,
    })
  ),
];

/** A claim may be rendered as an approved-looking statement only in these cases. */
export function isClaimPublishable(claim: ProductComplianceClaim): boolean {
  if (claim.status === 'verified') return claim.claimType !== 'certified_to' || Boolean(claim.reportId);
  if (claim.status === 'pending' && claim.claimType === 'certified_to') return false;
  return claim.status === 'not_applicable' ? false : claim.claimType === 'documented';
}

/**
 * Throws when a claim has a wildcard SKU scope, or when a claim marked as
 * published presents a pending certificate as certified.
 */
export function assertClaimIsHonest(claim: ProductComplianceClaim, published: boolean = false): void {
  if (claim.skuIds.some((sku) => sku.trim().toUpperCase() === 'ALL')) {
    throw new Error(`Blanket SKU scope is not allowed: ${claim.id}`);
  }
  if (published && claim.claimType === 'certified_to' && claim.status !== 'verified') {
    throw new Error(`Unverified certification claim: ${claim.id}`);
  }
}

export function getClaimsForSku(sku: string): ProductComplianceClaim[] {
  return PRODUCT_COMPLIANCE_CLAIMS.filter((claim) => claim.skuIds.includes(sku));
}

/** Statements safe to print for a model page, honoring scope and status. */
export function getPublishableStatementsForSku(sku: string): string[] {
  return getClaimsForSku(sku)
    .filter(isClaimPublishable)
    .map((claim) => claim.publicStatement);
}

export function getPendingCertificationLabels(): string[] {
  return PRODUCT_COMPLIANCE_CLAIMS.filter(
    (claim) => claim.status === 'pending' && claim.claimType === 'certified_to' && claim.standardCode
  ).map((claim) => String(claim.standardCode));
}

export const PUBLISHED_TEST_REPORT_IDS = TEST_REPORTS.map((report) => report.id);

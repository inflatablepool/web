/**
 * Compliance standards registry (P0, GEO V3 phase 1).
 *
 * Only published, verifiable facts live here. A standard being listed does NOT
 * mean any product is certified to it: `status` records the evidence position
 * for the whole catalog and per-model applicability is tracked separately in
 * `product-claims.ts`.
 *
 * Scope notes reflect the published scope of each standard. Never extend a
 * standard to a product category that its own scope excludes (for example SPA
 * tubs under EN 16582-3).
 */

export type ComplianceStatus = 'verified' | 'pending' | 'not_assessed' | 'not_applicable';

export type ComplianceClaimType = 'tested_against' | 'certified_to' | 'declared_compliant' | 'documented';

export type PoolCategory =
  | 'round-pool'
  | 'rectangular-pool'
  | 'square-pool'
  | 'round-spa'
  | 'square-spa'
  | 'rectangular-spa';

export interface ApplicableWaterDepth {
  minMm?: number;
  maxMm?: number;
}

export interface ComplianceStandard {
  /** Standard or scheme code shown to buyers, e.g. "EN 16582-3". */
  code: string;
  /** Edition or year on the published document. */
  edition: string;
  title: string;
  /** Published scope of the standard, in plain English. */
  scope: string;
  markets: string[];
  /** Product categories the standard's own scope addresses. */
  appliesToCategories: PoolCategory[];
  waterDepth?: ApplicableWaterDepth;
  exclusions: string[];
  status: ComplianceStatus;
  /** What evidence would be required before a certification claim is published. */
  evidenceRequired: string;
  sourceNote: string;
}

const INCH_36_IN_MM = 914;

export const COMPLIANCE_STANDARDS: ComplianceStandard[] = [
  {
    code: 'EN 16582-1',
    edition: 'General requirements',
    title: 'Domestic swimming pools - Part 1: General requirements including safety and test methods',
    scope:
      'General safety and test-method requirements for domestic swimming pools. It does not on its own certify a finished model for a market.',
    markets: ['EU', 'UK'],
    appliesToCategories: ['round-pool', 'rectangular-pool', 'square-pool'],
    exclusions: ['SPA tubs are covered by separate requirements'],
    status: 'not_assessed',
    evidenceRequired:
      'Model-level declaration of conformity or accredited test report naming the model, edition and market.',
    sourceNote:
      'Scope summarised from the standard title and part structure; model applicability must be confirmed per SKU.',
  },
  {
    code: 'EN 16582-3',
    edition: 'Above-ground pools',
    title: 'Domestic swimming pools - Part 3: Specific requirements including safety and test methods for above-ground pools',
    scope:
      'Specific requirements for domestic above-ground swimming pools. The part explicitly excludes SPA tubs, and its depth range differs from the US standards.',
    markets: ['EU', 'UK'],
    appliesToCategories: ['round-pool', 'rectangular-pool', 'square-pool'],
    exclusions: ['SPA / hot tub products', 'In-ground pools'],
    status: 'not_assessed',
    evidenceRequired:
      'Model-level test report or declaration referencing EN 16582-3 and the tested water depth; SPA products need a separate review.',
    sourceNote:
      'Clause 1 scope of EN 16582-3 excludes SPA; do not apply this part to SPA tubs without a separate assessment.',
  },
  {
    code: 'ASTM F2666-26',
    edition: '2026',
    title: 'Standard Specification for Aboveground Portable Pools for Residential Use',
    scope:
      'Residential portable above-ground pools with a water depth below 36 in (914 mm). Deeper residential pools fall under ANSI/PHTA-4 instead.',
    markets: ['US', 'CA'],
    appliesToCategories: ['round-pool', 'rectangular-pool', 'square-pool'],
    waterDepth: { maxMm: INCH_36_IN_MM },
    exclusions: ['Pools with a water depth of 36 in (914 mm) or more', 'SPA tubs'],
    status: 'not_assessed',
    evidenceRequired:
      'Model-level test report covering the standard edition and the model water depth, plus labelling/warning review.',
    sourceNote:
      'The 36 in depth boundary is part of the standard scope; models above it are outside F2666 applicability.',
  },
  {
    code: 'ANSI/PHTA-4',
    edition: 'Residential above-ground pools',
    title: 'American National Standard for Aboveground/On-ground Residential Swimming Pools',
    scope:
      'Residential above-ground and on-ground pools, including portable pools within the depth range addressed by the standard.',
    markets: ['US'],
    appliesToCategories: ['round-pool', 'rectangular-pool', 'square-pool'],
    exclusions: ['Commercial / public pools', 'SPA tubs'],
    status: 'not_assessed',
    evidenceRequired: 'Model-level test report or third-party listing naming the standard and market.',
    sourceNote: 'Standard scope only; no ANSI/PHTA listing is published for any model on this site.',
  },
  {
    code: 'CE',
    edition: 'EU conformity marking',
    title: 'CE marking',
    scope: 'EU product conformity marking. A CE mark requires a declaration of conformity for the applicable directive and a named responsible economic operator.',
    markets: ['EU'],
    appliesToCategories: [],
    exclusions: [],
    status: 'pending',
    evidenceRequired:
      'Declaration of conformity, applicable directive list, certificate number and responsible economic operator.',
    sourceNote: 'No CE original, number, holder or validity period is published.',
  },
  {
    code: 'UKCA',
    edition: 'UK conformity marking',
    title: 'UKCA marking',
    scope: 'UK product conformity marking with the same evidence logic as CE for the applicable UK regulations.',
    markets: ['UK'],
    appliesToCategories: [],
    exclusions: [],
    status: 'pending',
    evidenceRequired: 'UK declaration of conformity and the designated standards list for the model.',
    sourceNote: 'No UKCA original, number, holder or validity period is published.',
  },
  {
    code: 'ISO 9001',
    edition: 'Quality management system',
    title: 'ISO 9001 quality management system certification',
    scope: 'Management-system certification of the manufacturing organisation, not of an individual product model.',
    markets: ['Global'],
    appliesToCategories: [],
    exclusions: ['Product-level performance claims'],
    status: 'pending',
    evidenceRequired: 'Certificate original, certificate number, certification body, holder and expiry date.',
    sourceNote: 'No ISO 9001 certificate is published on this site.',
  },
  {
    code: 'REACH',
    edition: 'EU chemical regulation',
    title: 'REACH restricted substances and material documentation',
    scope: 'EU chemical compliance for materials placed on the market; assessed per material and target market.',
    markets: ['EU'],
    appliesToCategories: [],
    exclusions: [],
    status: 'pending',
    evidenceRequired: 'Material declarations or test reports for the actual fabric, coating and accessories used.',
    sourceNote: 'No REACH declaration is published; material documentation is reviewed per project.',
  },
  {
    code: 'RoHS',
    edition: 'EU hazardous substances directive',
    title: 'RoHS material restriction compliance',
    scope: 'Restriction of hazardous substances; relevant to electrical accessories such as pumps rather than the pool fabric itself.',
    markets: ['EU'],
    appliesToCategories: [],
    exclusions: ['Non-electrical pool bodies'],
    status: 'pending',
    evidenceRequired: 'Component-level RoHS declarations for electrical accessories supplied with the order.',
    sourceNote: 'No RoHS report is published; electrical accessories are reviewed per project.',
  },
  {
    code: 'BSCI',
    edition: 'Social compliance audit',
    title: 'amfori BSCI social compliance audit',
    scope: 'Third-party social-compliance audit of the manufacturing site.',
    markets: ['Global'],
    appliesToCategories: [],
    exclusions: [],
    status: 'pending',
    evidenceRequired: 'Audit report, audit date, audit rating and the audited legal entity.',
    sourceNote: 'No audit report is published on this site.',
  },
];

export function getStandard(code: string): ComplianceStandard | undefined {
  return COMPLIANCE_STANDARDS.find((standard) => standard.code === code);
}

/** Standards whose own scope covers the given product category. */
export function getStandardsForCategory(category: PoolCategory): ComplianceStandard[] {
  return COMPLIANCE_STANDARDS.filter((standard) => standard.appliesToCategories.includes(category));
}

/** True when a certification claim for this standard may never be published without evidence. */
export function requiresVerifiedEvidence(standard: ComplianceStandard): boolean {
  return standard.status !== 'verified';
}

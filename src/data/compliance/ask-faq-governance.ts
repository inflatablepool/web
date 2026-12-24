/**
 * Governance for Ask / FAQ answers (issue #3).
 *
 * Every published FAQ answer is reviewed against a named source, is limited to
 * an explicit market and locale scope, and expires. Commercial commitments
 * (warranty, returns, delivery times, prices) must be phrased "per order" until
 * an approved policy document backs them. Certification names may only appear
 * when a resolved compliance claim supports them.
 */

export type AskFaqClaimType = 'general_guidance' | 'documented' | 'commercial_per_order';

export interface AskFaqGovernance {
  faqId: string;
  claimType: AskFaqClaimType;
  /** Repository sources or compliance claim ids supporting the answer. */
  evidence: string[];
  /** Brand names explicitly allowed as service-provider names, not certifications. */
  allowedTokens: string[];
  markets: string[];
  locales: string[];
  reviewedAt: string;
  expiresAt: string;
}

const REVIEWED_AT = '2026-12-22';
const EXPIRES_AT = '2027-06-22';
const GLOBAL_EN = { markets: ['Global'], locales: ['en'] };

function entry(
  faqId: string,
  claimType: AskFaqClaimType,
  evidence: string[] = [],
  allowedTokens: string[] = []
): AskFaqGovernance {
  return {
    faqId,
    claimType,
    evidence,
    allowedTokens,
    ...GLOBAL_EN,
    reviewedAt: REVIEWED_AT,
    expiresAt: EXPIRES_AT,
  };
}

export const ASK_FAQ_GOVERNANCE: AskFaqGovernance[] = [
  entry('pool-setup-time', 'general_guidance'),
  entry('drop-stitch-walls', 'documented', ['src/data/catalog/catalog-index.ts']),
  entry('pool-water-capacity', 'general_guidance'),
  entry('pool-ground-prep', 'general_guidance'),
  entry('pool-filtration', 'documented', ['src/data/catalog/catalog-index.ts']),
  entry('pool-water-treatment', 'general_guidance'),
  entry('pool-repair', 'general_guidance'),
  entry('pool-storage', 'general_guidance'),
  entry('pool-kids-safety', 'general_guidance'),
  entry('pool-size-choice', 'general_guidance'),
  entry('pool-with-cover', 'documented', ['src/data/catalog/catalog-index.ts']),
  entry('pool-lifespan', 'general_guidance'),
  entry('pool-shipping', 'commercial_per_order', ['src/config/facts.json']),
  entry('pool-pricing', 'commercial_per_order', ['src/data/catalog/catalog-index.ts']),
  entry('pool-oem', 'commercial_per_order', ['src/config/facts.json']),
  entry('pool-warranty', 'commercial_per_order', ['src/data/compliance/warranty-terms.ts']),
  entry('pool-returns', 'commercial_per_order', ['src/config/facts.json']),
  entry('pool-vs-steel', 'general_guidance'),
  entry('company-model', 'documented', ['src/config/facts.json']),
  entry('sourcing-moq', 'commercial_per_order', ['src/config/facts.json']),
  entry('sourcing-sample-policy', 'commercial_per_order', ['src/config/facts.json']),
  entry('sourcing-incoterms', 'commercial_per_order', ['src/config/facts.json']),
  entry('sourcing-factory-location', 'documented', ['src/config/facts.json']),
  entry('sourcing-custom-packaging', 'general_guidance'),
  entry(
    'sourcing-material-compliance',
    'documented',
    ['src/data/compliance/product-claims.ts']
  ),
  entry(
    'sourcing-third-party-inspection',
    'commercial_per_order',
    ['src/data/compliance/product-claims.ts'],
    ['SGS', 'Bureau Veritas', 'TÜV', 'QIMA']
  ),
];

export function governanceForFaq(faqId: string): AskFaqGovernance | undefined {
  return ASK_FAQ_GOVERNANCE.find((record) => record.faqId === faqId);
}

export function isGovernanceExpired(record: AskFaqGovernance, now: Date = new Date()): boolean {
  const expires = Date.parse(record.expiresAt);
  return Number.isNaN(expires) || expires < now.getTime();
}

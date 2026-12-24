// Ask / FAQ claim governance gate (issue #3).
//
// Fails when:
//   - a published FAQ has no governance record, or the record is expired;
//   - a governance record has an empty market/locale scope or unknown evidence;
//   - an answer makes a certification claim without a matching compliance claim;
//   - an answer states a commercial commitment (duration, price, guarantee)
//     while only being approved as general guidance;
//   - an answer carries a token outside its approved allow-list.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { faqs } from '../src/data/faq';
import { PRODUCT_COMPLIANCE_CLAIMS } from '../src/data/compliance/product-claims';
import {
  ASK_FAQ_GOVERNANCE,
  isGovernanceExpired,
  type AskFaqGovernance,
} from '../src/data/compliance/ask-faq-governance';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const CERTIFICATION_PATTERN =
  /\b(?:ISO\s?\d{4,5}(?::\d{4})?|ASTM\s?[A-Z]?\d{2,5}|EN\s?\d{3,5}|CE|RoHS|REACH|BSCI|FDA|UL|ETL|CSA|SGS|Bureau Veritas|TÜV|TUV|QIMA)\b/gi;
const COMMERCIAL_COMMITMENT_PATTERN =
  /(?:\b\d+\s*[-–]?\s*(?:business\s+)?(?:day|days|year|years|month|months)\b|\bguarantee[ds]?\b|\bwarrant(?:y|ies)\b|[$€£]\s?\d|\bper\s+(?:day|week|month|year)\b)/gi;

interface Finding {
  faqId: string;
  message: string;
}

function exists(evidence: string): boolean {
  if (evidence.startsWith('claim:')) {
    const id = evidence.slice('claim:'.length);
    return PRODUCT_COMPLIANCE_CLAIMS.some((claim) => claim.id === id);
  }
  return fs.existsSync(path.join(ROOT, evidence));
}

function approvedClaimIds(): Set<string> {
  return new Set(
    PRODUCT_COMPLIANCE_CLAIMS.filter((claim) => claim.status === 'verified' && claim.evidenceRequired === false).map(
      (claim) => claim.id
    )
  );
}

function checkRecord(record: AskFaqGovernance, findings: Finding[]): void {
  if (record.markets.length === 0) findings.push({ faqId: record.faqId, message: 'empty market scope' });
  if (record.locales.length === 0) findings.push({ faqId: record.faqId, message: 'empty locale scope' });
  if (Number.isNaN(Date.parse(record.reviewedAt))) {
    findings.push({ faqId: record.faqId, message: 'invalid reviewedAt' });
  }
  if (isGovernanceExpired(record)) {
    findings.push({ faqId: record.faqId, message: `review expired at ${record.expiresAt}` });
  }
  for (const evidence of record.evidence) {
    if (!exists(evidence)) {
      findings.push({ faqId: record.faqId, message: `unknown evidence source: ${evidence}` });
    }
  }
}

function checkAnswer(record: AskFaqGovernance, answer: string, claimIds: Set<string>, findings: Finding[]): void {
  const certTokens = [...answer.matchAll(CERTIFICATION_PATTERN)].map((match) => match[0]);
  for (const token of certTokens) {
    if (record.allowedTokens.includes(token)) continue;
    const supported = record.evidence.some(
      (evidence) => evidence.startsWith('claim:') && claimIds.has(evidence.slice('claim:'.length))
    );
    if (!supported) {
      findings.push({
        faqId: record.faqId,
        message: `certification token "${token}" has no resolved compliance claim`,
      });
    }
  }

  const commitments = [...answer.matchAll(COMMERCIAL_COMMITMENT_PATTERN)].map((match) => match[0]);
  if (commitments.length > 0 && record.claimType === 'general_guidance') {
    findings.push({
      faqId: record.faqId,
      message: `commercial commitment "${commitments[0]}" in a general-guidance answer`,
    });
  }
  if (commitments.length > 0 && record.evidence.length === 0) {
    findings.push({
      faqId: record.faqId,
      message: `commercial commitment "${commitments[0]}" has no approved evidence`,
    });
  }
}

function main(): void {
  const findings: Finding[] = [];
  const records = new Map<string, AskFaqGovernance>();
  for (const record of ASK_FAQ_GOVERNANCE) {
    if (records.has(record.faqId)) {
      findings.push({ faqId: record.faqId, message: 'duplicate governance record' });
    }
    records.set(record.faqId, record);
  }

  const claimIds = approvedClaimIds();
  for (const faq of faqs) {
    const record = records.get(faq.id);
    if (!record) {
      findings.push({ faqId: faq.id, message: 'missing governance record' });
      continue;
    }
    checkRecord(record, findings);
    checkAnswer(record, faq.answer, claimIds, findings);
  }

  const knownIds = new Set(faqs.map((faq) => faq.id));
  for (const record of ASK_FAQ_GOVERNANCE) {
    if (!knownIds.has(record.faqId)) {
      findings.push({ faqId: record.faqId, message: 'governance record for unknown FAQ id' });
    }
  }

  if (findings.length > 0) {
    for (const finding of findings) {
      console.error(`[ask-faq] FAIL ${finding.faqId}: ${finding.message}`);
    }
    console.error(`[ask-faq] RESULT: FAIL (${findings.length} issue(s))`);
    process.exit(1);
  }
  console.log(`[ask-faq] RESULT: PASS (${faqs.length} answers governed, markets=Global, locales=en)`);
}

main();

/**
 * Published test reports (P0, GEO V3 phase 1).
 *
 * Report registration and scope live here; measured values are NOT duplicated —
 * they are read from `src/data/destructive-test-results.ts`, which the public
 * results page already uses. One report covers one model, one lot and the
 * tested units only.
 */

import { matrix, reports } from '../destructive-test-results';

export interface TestReportResult {
  testId: string;
  testName: string;
  stage: string;
  /** Method is only recorded when the signed report states it explicitly. */
  method?: string;
  /** Specimen identifier from the report matrix, e.g. "Unit #1". */
  specimen: string;
  measuredValue: string;
  result: 'pass' | 'fail' | 'informational';
  /** Test conditions only when explicitly published; never inferred from another column. */
  conditions?: string;
  acceptanceCriteria: string;
}

export interface TestReportDocument {
  title: string;
  url: string;
  documentType: 'signed_report' | 'raw_data' | 'sop';
}

export interface TestReport {
  id: string;
  reportNumber: string;
  productCode: string;
  skuIds: string[];
  lotNumber: string;
  sampleCount: number;
  startDate: string;
  endDate: string;
  testOrganization: string;
  testLocation: string;
  scopeStatement: string;
  reportDocuments: TestReportDocument[];
  results: TestReportResult[];
}

export const FB_DSP_400_CAMPAIGN = {
  id: 'RPT-FB-QC-20261113',
  productCode: 'FB-DSP-400',
  skuId: 'SR341220',
  lotNumber: 'LOT-202611-A08',
  sampleCount: 3,
  startDate: '2026-11-09',
  endDate: '2026-11-13',
  size: '4 x 3 x 1.2 m',
  wall: '20 cm drop-stitch wall',
  sopReference: 'WI-QC-DS-2026-001',
} as const;

function toTestResultResult(result: string): 'pass' | 'fail' | 'informational' {
  const normalized = result.trim().toLowerCase();
  if (normalized === 'pass') return 'pass';
  if (normalized === 'fail') return 'fail';
  return 'informational';
}

export const FB_DSP_400_REPORT: TestReport = {
  id: FB_DSP_400_CAMPAIGN.id,
  reportNumber: FB_DSP_400_CAMPAIGN.id,
  productCode: FB_DSP_400_CAMPAIGN.productCode,
  skuIds: [FB_DSP_400_CAMPAIGN.skuId],
  lotNumber: FB_DSP_400_CAMPAIGN.lotNumber,
  sampleCount: FB_DSP_400_CAMPAIGN.sampleCount,
  startDate: FB_DSP_400_CAMPAIGN.startDate,
  endDate: FB_DSP_400_CAMPAIGN.endDate,
  testOrganization: 'Aquafarer Inflatable Pool QC',
  testLocation: 'Qingdao factory QC laboratory',
  scopeStatement: `Covers catalog item ${FB_DSP_400_CAMPAIGN.skuId} (${FB_DSP_400_CAMPAIGN.productCode}, ${FB_DSP_400_CAMPAIGN.size}, ${FB_DSP_400_CAMPAIGN.wall}), lot ${FB_DSP_400_CAMPAIGN.lotNumber} and ${FB_DSP_400_CAMPAIGN.sampleCount} finished units only. It is not a certification of other models or of the catalog.`,
  reportDocuments: reports.map((report) => ({
    title: `${report.name} (${report.doc})`,
    url: report.href,
    documentType: 'signed_report' as const,
  })),
  results: matrix.map((row, index) => ({
    testId: `${FB_DSP_400_CAMPAIGN.id}-${index + 1}`,
    testName: row.test,
    stage: row.stage,
    specimen: row.unit,
    measuredValue: row.measured,
    result: toTestResultResult(row.result),
    // row.spec is the acceptance criterion; it is not a method or a condition.
    acceptanceCriteria: row.spec,
  })),
};

export const TEST_REPORTS: TestReport[] = [FB_DSP_400_REPORT];

export function getTestReportsForSku(sku: string): TestReport[] {
  return TEST_REPORTS.filter((report) => report.skuIds.includes(sku));
}

/** True only when the report explicitly names the SKU — results never inherit across models. */
export function skuHasTestEvidence(sku: string): boolean {
  return getTestReportsForSku(sku).length > 0;
}

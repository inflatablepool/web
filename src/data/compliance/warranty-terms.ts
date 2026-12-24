/**
 * Warranty records (P1, issue #19).
 *
 * No approved warranty document is stored in this repository, so no product
 * claim is publishable. Pages must use the pending statement until a warranty
 * record covers the SKU and destination market.
 */

export type WarrantyStatus = 'approved' | 'pending';

export interface WarrantyTerm {
  id: string;
  skuIds: string[];
  market: string;
  durationMonths?: number;
  coverage?: string[];
  status: WarrantyStatus;
  sourceDocument?: string;
}

/** Populate only from an approved warranty document; keep empty while unverified. */
export const WARRANTY_TERMS: WarrantyTerm[] = [];

export const WARRANTY_PENDING_STATEMENT =
  'Warranty terms are confirmed per SKU and destination market in the quotation and order documents.';

export function getApprovedWarranty(sku: string, market: string): WarrantyTerm | undefined {
  return WARRANTY_TERMS.find(
    (term) => term.status === 'approved' && term.skuIds.includes(sku) && term.market === market
  );
}

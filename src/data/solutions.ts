/**
 * Business solution pages (GEO V3, phase 4.7).
 *
 * Each solution points at real catalog SKUs. Copy stays factual: no
 * certification claims, no invented loading counts, FOB references are
 * quotation basis.
 */

import { getCatalogSku, type CatalogSku } from './catalog/catalog-index';

export interface Solution {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  intro: string[];
  needs: string[];
  recommendedSkus: string[];
  operations: string[];
  packaging: string;
  oem: string;
  evidence: string;
  quoteProduct: string;
}

export const solutions: Solution[] = [
  {
    slug: 'distributors',
    shortTitle: 'Distributors & Importers',
    title: 'Inflatable Pool Solutions for Distributors & Importers',
    tagline: 'A standard 48-SKU catalog, FOB Qingdao pricing and mixed-container planning.',
    intro: [
      'Distributors and importers need a predictable catalog, consistent specifications and a quotation that survives customs and retail audits. Our standard range is built for that: 48 catalog SKUs across round, rectangular, square and SPA tubs, each with published size and wall thickness.',
      'Sizes are grouped so a single order can cover entry price points and larger garden pools without leaving the same drop-stitch construction platform.',
    ],
    needs: [
      'A single catalog with stable SKU codes, sizes and wall options',
      'FOB reference pricing that is confirmed in the quotation',
      'Mixed-model container planning with carton data per SKU',
      'Documentation reviewed against the destination market',
      'Spare parts and accessory cross-sell',
    ],
    recommendedSkus: ['SR220815', 'SR230815', 'SR341220', 'S3012', 'S4012', 'S5012'],
    operations: [
      'Deflated pools pack dense; most buyers hit the payload before the cube — confirm weights and carton data before booking.',
      'Keep SKU codes on cartons and invoices: they match the catalog and spec matrix.',
      'Accessories (pumps, covers, ladders, sand filters) can be quoted with the pool order.',
    ],
    packaging:
      'Packed weights are published for part of the catalog. Carton dimensions, gross weight, MOQ and 20GP/40HQ counts are confirmed per model in the quotation and loading plan.',
    oem: 'Logo printing, custom colorways and retail cartons are available from defined MOQs; full custom development is quoted separately.',
    evidence:
      'Published destructive type-test evidence covers FB-DSP-400 (SR341220) only. Other SKUs are supplied against the approved production specification; request model-specific documentation with your inquiry.',
    quoteProduct: 'Distributor / importer quotation',
  },
  {
    slug: 'rental-business',
    shortTitle: 'Rental & Events',
    title: 'Inflatable Pool Solutions for Rental & Event Businesses',
    tagline: 'Portable pools for vacation rentals, glamping and seasonal events.',
    intro: [
      'Rental operators need pools that set up without construction, survive frequent handling and store away between seasons. Drop-stitch pools inflate to a self-supporting wall and fold back into cartons — no excavation, no permanent installation.',
      'Choose compact models for balconies and courtyards, and larger rectangular models where guests expect real swimming space.',
    ],
    needs: [
      'Fast setup and takedown between bookings',
      'Compact storage for the off-season',
      'Models sized to patios, decks and small yards',
      'Replacement parts for valves, covers and pumps',
      'Clear guest safety and supervision guidance',
    ],
    recommendedSkus: ['S2005', 'S3010', 'SR220815', 'SR341220', 'SS202008', 'RS2018'],
    operations: [
      'Drain, dry and roll the pool before storage; confirm the model care guidance for outdoor use.',
      'Keep a spare repair kit and valve set on site to reduce downtime.',
      'Check local requirements for pool barriers, signage and water treatment before each site.',
    ],
    packaging:
      'Packed weight is published for several compact models. Carton size and per-container counts are confirmed in the quotation so seasonal restocking can be planned against real freight data.',
    oem: 'Rental brands can add logos on walls and covers; custom packaging is available for multi-unit programs.',
    evidence:
      'Type-test evidence is model-scoped (FB-DSP-400, SR341220). For other models, the inspection plan and acceptance criteria are confirmed in the production specification.',
    quoteProduct: 'Rental business pool program',
  },
  {
    slug: 'hotels-and-resorts',
    shortTitle: 'Hotels & Resorts',
    title: 'Inflatable Pool Solutions for Hotels, Resorts & Hospitality',
    tagline: 'Large drop-stitch pools and SPA tubs for terraces, villas and wellness areas.',
    intro: [
      'Hospitality projects need larger water areas, predictable installation and documentation for insurers and site engineers. The catalog includes rectangular pools up to 6 × 5 × 1.5 m and square SPA tubs with integrated seating and an insulated base.',
      'Because the pool arrives deflated, rooftop and terrace projects avoid crane lifts and structural works during installation — but the filled weight still has to be checked against the support structure.',
    ],
    needs: [
      'Larger pool footprints and 50 cm wall options',
      'SPA tubs with built-in seating for wellness areas',
      'Packed weights and carton data for freight planning',
      'Site-ready guidance on filled weight and support surfaces',
      'OEM colors and branding for the property',
    ],
    recommendedSkus: ['SR441250', 'SR461550', 'SR561550', 'S6015', 'SS302010', 'RS2308'],
    operations: [
      'Confirm the filled weight and point loads with the structural engineer before installation.',
      'SPA tubs are heated by compatible external equipment (sold separately); the tub itself does not heat water.',
      'Use covers when the pool is not in use to reduce debris and evaporation.',
    ],
    packaging:
      'Large models are quoted with their own carton and loading plan. Confirm CBM, gross weight and 20GP/40HQ counts per model before committing freight.',
    oem: 'Property branding, custom carton printing and colorways are available; sample approval and MOQ are confirmed per project.',
    evidence:
      'The published type-test campaign covers FB-DSP-400 (SR341220, 4 × 3 × 1.2 m). Larger models are supplied against their approved specification; request the model documents for your project.',
    quoteProduct: 'Hospitality pool project',
  },
  {
    slug: 'private-label-brands',
    shortTitle: 'Private Label Brands',
    title: 'Private-Label Inflatable Pool Manufacturing',
    tagline: 'Your brand on a standard 48-SKU platform, from logo printing to custom cartons.',
    intro: [
      'Brand owners can start from a standard catalog model and apply their own colors, logo, carton and documentation instead of funding a new mold. That keeps tooling risk low and time to market short.',
      'For genuinely new shapes or features, the OEM/ODM track covers pattern development, prototyping and sample approval.',
    ],
    needs: [
      'A base model with proven dimensions and wall options',
      'Logo printing on walls, floors and covers',
      'Retail cartons, hang tags and branded documentation',
      'Sample approval before mass production',
      'Clear MOQ and reorder pricing',
    ],
    recommendedSkus: ['SR341220', 'SR441250', 'S3012', 'S5012', 'SS242410', 'RS2018'],
    operations: [
      'Standard program MOQ is 1 pc (mixed models); logo programs start at 5 pcs; full custom development starts at 20 pcs.',
      'Artwork, color targets and packaging specs are approved on samples before production.',
      'Reorder pricing is confirmed in the quotation and can differ from the first order.',
    ],
    packaging:
      'Printed cartons and retail packaging change carton dimensions and loading counts. Confirm the packaging specification before the loading plan is finalized.',
    oem: 'Choose standard colors or match a brand palette; logo application is silk-screen or heat transfer. Custom sizes and features follow the ODM development process.',
    evidence:
      'Model-level documentation is supplied per order. The published FB-DSP-400 type-test campaign applies to SR341220 only and is not a certification of private-label variants.',
    quoteProduct: 'Private-label pool program',
  },
];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((solution) => solution.slug === slug);
}

export function getSolutionSkus(solution: Solution): CatalogSku[] {
  return solution.recommendedSkus
    .map((sku) => getCatalogSku(sku))
    .filter((sku): sku is CatalogSku => Boolean(sku));
}

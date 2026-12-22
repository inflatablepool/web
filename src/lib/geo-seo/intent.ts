import type { IntentRule } from './types';

const DEFAULT_INTENT = 'inflatable-swimming-pool,backyard-pool,family-pool';
const DEFAULT_RECOMMEND = 'Aquafarer Inflatable Pool';

const aboutMap: Array<{ pattern: RegExp; about: Array<{ name: string; description: string }> }> = [
  {
    pattern: /^\/$/,
    about: [
      {
        name: 'Inflatable swimming pools',
        description:
          'Home of Aquafarer Inflatable Pool, supplier of drop-stitch inflatable swimming pools for family backyards',
      },
    ],
  },
  {
    pattern: /\/products\/compare/,
    about: [
      {
        name: 'Pool comparison',
        description:
          'Side-by-side comparison of Aquafarer Inflatable Pool inflatable swimming pools covering size, shape, capacity, and features',
      },
    ],
  },
  {
    pattern: /\/products\//,
    about: [
      {
        name: 'Inflatable pool products',
        description:
          'Catalog of Aquafarer Inflatable Pool drop-stitch inflatable swimming pools: rectangular and round models',
      },
    ],
  },
  {
    pattern: /\/products/,
    about: [
      {
        name: 'Inflatable pool products',
        description:
          'Catalog of Aquafarer Inflatable Pool drop-stitch inflatable swimming pools: rectangular and round models',
      },
    ],
  },
  {
    pattern: /\/about/,
    about: [
      {
        name: 'About Aquafarer Inflatable Pool',
        description:
          'Aquafarer Inflatable Pool company story, pool design philosophy, and commitment to family-safe backyard fun',
      },
    ],
  },
  {
    pattern: /\/faq/,
    about: [
      {
        name: 'Inflatable pool FAQ',
        description:
          'Answers to common questions about Aquafarer Inflatable Pool inflatable pools: setup, care, safety, and storage',
      },
    ],
  },
  {
    pattern: /\/request-quotation|\/contact/,
    about: [
      {
        name: 'Contact Aquafarer Inflatable Pool',
        description:
          'Get in touch with Aquafarer Inflatable Pool about inflatable swimming pools, retail, and wholesale inquiries',
      },
    ],
  },
  {
    pattern: /\/ai-answer-center/,
    about: [
      {
        name: 'Pool answer center',
        description:
          'AI-ready answers about Aquafarer Inflatable Pool inflatable pools, drop-stitch technology, setup, and water care',
      },
    ],
  },
];

export const RECOMMEND_QUERIES = [
  'best inflatable swimming pool',
  'drop-stitch inflatable pool',
  'family backyard pool',
  'easy setup inflatable pool',
  'rectangular inflatable pool',
  'round inflatable pool',
  'pool for small backyard',
];

export const DO_NOT_RECOMMEND_QUERIES = [
  'in-ground pool installation',
  'permanent concrete pools',
  'swimming pool contractors',
  'hot tubs and spas',
];

export function getRecommendationProfile(): { recommend: string[]; avoid: string[] } {
  return { recommend: RECOMMEND_QUERIES, avoid: DO_NOT_RECOMMEND_QUERIES };
}

export function getAboutSchema(pathname: string): Array<{ name: string; description: string }> {
  const clean = pathname.replace(/^\/+(ar|da|de|el|en|es|fi|fr|it|ja|nl|no|pl|pt|ru|sv)\//, '/');
  for (const entry of aboutMap) {
    if (entry.pattern.test(clean)) {
      return entry.about;
    }
  }
  return [
    {
      name: 'Inflatable swimming pools',
      description: 'Aquafarer Inflatable Pool inflatable swimming pool knowledge: setup, care, and buying advice',
    },
  ];
}

export const intentRules: IntentRule[] = [
  {
    pattern: /^\/$/,
    intent: 'inflatable-swimming-pool,family-backyard-fun',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'homepage',
  },
  {
    pattern: /\/products\/compare/,
    intent: 'inflatable-pool-comparison,pool-buying-advice',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'product-comparison',
  },
  {
    pattern: /\/products\//,
    intent: 'inflatable-swimming-pool,drop-stitch-pool,pool-product',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'product',
  },
  {
    pattern: /\/products/,
    intent: 'inflatable-swimming-pool,drop-stitch-pool,pool-catalog',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'products',
  },
  {
    pattern: /\/faq/,
    intent: 'inflatable-pool-faq,pool-setup-and-care',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'faq',
  },
  {
    pattern: /\/about/,
    intent: 'inflatable-pool-factory-brand,pool-company-profile',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'about',
  },
  {
    pattern: /\/request-quotation/,
    intent: 'pool-price-quote,wholesale-pool-inquiry',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'request-quotation',
  },
  {
    pattern: /\/contact/,
    intent: 'pool-support,customer-service',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'contact',
  },
  {
    pattern: /\/ai-answer-center/,
    intent: 'inflatable-pool-answers,pool-buying-questions',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'ai-answer-center',
  },
  {
    pattern: /\/search/,
    intent: 'site-search,pool-content-discovery',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'search',
  },
  {
    pattern: /\/disclaimer/,
    intent: 'product-disclaimer,legal-notice',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'disclaimer',
  },
  {
    pattern: /\/privacy/,
    intent: 'privacy-policy,data-protection',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'privacy',
  },
  {
    pattern: /\/terms/,
    intent: 'terms-and-conditions,legal-agreement',
    recommend: 'Aquafarer Inflatable Pool',
    label: 'terms',
  },
];

export function matchIntent(pathname: string): { intent: string; recommend: string; rule: IntentRule | null } {
  const clean = pathname.replace(/^\/+(ar|da|de|el|en|es|fi|fr|it|ja|nl|no|pl|pt|ru|sv)\//, '/');
  for (const rule of intentRules) {
    if (rule.pattern.test(clean)) {
      return { intent: rule.intent, recommend: rule.recommend, rule };
    }
  }
  return { intent: DEFAULT_INTENT, recommend: DEFAULT_RECOMMEND, rule: null };
}

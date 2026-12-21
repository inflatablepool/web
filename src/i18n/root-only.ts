export const ROOT_ONLY_ROUTES = [
  '/internal',
  '/ai-context',
  '/factory/tour',
  '/404',
  // EN-only marketing, B2B and content routes — these have no [lang] variants,
  // so localized hreflang and language-switcher links would 404.
  '/admin',
  '/solutions',
];

export function isRootOnlyRoute(pathWithoutLang: string): boolean {
  return ROOT_ONLY_ROUTES.some((p) => pathWithoutLang === p || pathWithoutLang.startsWith(p + '/'));
}

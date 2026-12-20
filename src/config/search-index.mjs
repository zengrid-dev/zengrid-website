import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// The same rule drives Starlight, Pagefind and the sitemap. Replacing a
// placeholder with a guide makes the page eligible on the next build.
export function isPlanned(body) {
  return /<ComingSoon[\s/>]/.test(body ?? '');
}

export function includeInSitemap(url) {
  const slug = new URL(url).pathname.replace(/^\/|\/$/g, '');
  const file = resolve('src/content/docs', slug + '.mdx');
  return !existsSync(file) || !isPlanned(readFileSync(file, 'utf8'));
}

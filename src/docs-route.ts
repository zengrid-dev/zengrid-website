import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { bodyFont } from './config/font';
import { isPlanned } from './config/search-index.mjs';

export const onRequest = defineRouteMiddleware(({ locals }) => {
  const { entry, head } = locals.starlightRoute;
  head.push({ tag: 'link', attrs: bodyFont });
  if (entry.id === '404' || isPlanned(entry.body)) {
    head.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex, follow' } });
    entry.data.pagefind = false;
  }
});

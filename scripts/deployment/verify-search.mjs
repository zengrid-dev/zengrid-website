import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { relative } from 'node:path';

const site = 'https://www.zengrid.dev';
const read = file => readFileSync(file, 'utf8');
const locations = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);

export function verifySearch(root, files, redirects) {
  const robots = read(new URL('robots.txt', root));
  const index = site + '/sitemap-index.xml';
  assert(robots.includes('Sitemap: ' + index), 'Missing sitemap declaration');
  for (const bot of ['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot']) {
    assert(robots.includes('User-agent: ' + bot), 'Missing crawler group for ' + bot);
  }
  assert(!/^Disallow:[ \t]*\S/im.test(robots), 'Review changes to crawler access');

  const maps = locations(read(new URL('sitemap-index.xml', root)));
  const listed = new Set();
  for (const map of maps) {
    assert(map.startsWith(site + '/sitemap-'), 'Unexpected sitemap host or path');
    for (const url of locations(read(new URL(map.slice(site.length + 1), root)))) {
      assert(!listed.has(url), 'Duplicate sitemap URL ' + url);
      listed.add(url);
    }
  }

  const titles = new Map();
  const pages = new Map();
  const indexable = new Set();
  const links = [];
  for (const file of files.filter(file => file.endsWith('.html'))) {
    const path = '/' + relative(root.pathname, file).replaceAll('\\', '/').replace(/index\.html$/, '');
    const html = read(file);
    const head = html.split('</head>', 1)[0];
    assert(!html.includes('<starlight-version-select'), 'Unexpected version switcher on ' + path);
    const placeholder = html.includes('class="zg-coming ');
    const skip = /<meta name="robots" content="[^"]*noindex/i.test(head);
    assert.equal(skip, placeholder || path === '/404.html', 'Unexpected robots setting on ' + path);
    const url = site + path;
    assert.equal(listed.has(url), !skip, 'Incorrect sitemap inclusion for ' + path);
    pages.set(path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1])));
    for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
      assert(href && href !== '#', 'Empty link on ' + path);
      const target = new URL(href, url);
      if (target.origin === site) links.push([path, target]);
    }
    if (skip) continue;
    indexable.add(url);
    const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
    assert(title && !titles.has(title), `Missing or duplicate title on ${path} and ${titles.get(title)}`);
    titles.set(title, path);
    assert.match(head, /<meta name="description" content="[^"]+"/, 'Missing description on ' + path);
    assert.equal(head.match(/<link rel="canonical" href="([^"]+)"/)?.[1], url, 'Canonical on ' + path);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, 'Expected one H1 on ' + path);
  }
  assert.deepEqual(listed, indexable, 'The sitemap must match the indexable HTML pages');

  function checkLink(source, target) {
    const { pathname, hash } = target;
    assert(pages.has(pathname), `Missing ${pathname} linked from ${source}`);
    if (hash) assert(pages.get(pathname).has(decodeURIComponent(hash.slice(1))),
      `Missing ${pathname}${hash} linked from ${source}`);
  }
  for (const [source, target] of links) checkLink(source, target);
  const directory = read(new URL('llms.txt', root));
  const markdown = read(new URL('llms-full.txt', root));
  const guideURLs = new Set(markdown.split('\n').filter(line => line.startsWith(site + '/')));
  assert(directory.includes(site + '/llms-full.txt'), 'Missing Markdown documentation link');
  for (const [, href] of directory.matchAll(/\]\((https:[^)]+)\)/g)) {
    const target = new URL(href);
    if (target.origin === site && target.pathname !== '/llms-full.txt') {
      assert(indexable.has(target.href), 'Invalid llms.txt target ' + href);
    }
  }
  const docs = [...indexable].filter(url =>
    /^\/(features|rendering|guides|getting-started)\//.test(new URL(url).pathname));
  const matrix = read(new URL('feature-matrix/index.html', root));
  const { features } = JSON.parse(read(new URL('feature-index.json', root)));
  const published = new Set(features.map(f => site + f.url));
  for (const url of docs) {
    const path = new URL(url).pathname;
    assert(guideURLs.has(url), 'Missing Markdown for ' + path);
    assert(read(new URL(path.slice(1) + 'index.html', root)).includes('data-zg-play-v'), 'Missing demo ' + path);
    if (!/^\/(features|rendering)\//.test(path)) continue;
    assert(published.has(url) && matrix.includes('href="' + path + '"'), 'Missing feature in matrix ' + path);
  }
  for (const [, link] of markdown.matchAll(/\]\((https:\/\/www\.zengrid\.dev\/features\/[^)#]+)\/?(?:#[^)]*)?\)/g)) {
    assert(indexable.has(link), 'Guide links to an unpublished feature ' + link);
  }
  for (const url of published) assert(indexable.has(url), 'Unpublished feature in matrix ' + url);
  console.log(`Verified ${features.length} feature guides and ${docs.length} Markdown guides with demos.`);
  const legacy = redirects.filter(rule => !rule.has);
  const byPath = new Map(legacy.map(rule => [rule.source, rule.destination]));
  assert.equal(legacy.length, byPath.size, 'Duplicate legacy path');
  for (const { source, destination, permanent } of legacy) {
    const other = source.endsWith('/') ? source.slice(0, -1) : source + '/';
    assert.equal(byPath.get(other), destination, 'Missing matching redirect for ' + source);
    assert(permanent && !pages.has(source), 'Redirect overlaps an active route or is temporary ' + source);
    const target = new URL(destination, site);
    if (target.origin !== site) continue;
    checkLink(source, target);
    assert(indexable.has(site + target.pathname), 'Redirect to excluded page from ' + source);
  }
  console.log(`Verified ${listed.size} canonical URLs, ${links.length} internal links and ${legacy.length} legacy paths.`);
}

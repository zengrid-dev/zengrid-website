// Produce Markdown from the rendered public guides, including live snippets.
// Reading the finished HTML keeps MDX imports and private source out of the feed.
import { parse } from 'parse5';
import { readFileSync, writeFileSync } from 'node:fs';
import { coreVersionLabel } from '../../src/config/core-version.mjs';

const site = 'https://www.zengrid.dev';
const read = file => readFileSync(new URL('../../dist/' + file, import.meta.url), 'utf8');
const { features } = JSON.parse(read('feature-index.json'));
const paths = ['/getting-started/', '/guides/angular-data-grid/', ...features.map(f => f.url)];
const fence = (lang, code) => '\n\n```' + lang + '\n' + code.trimEnd() + '\n```\n\n';
const attr = (n, key) => n.attrs?.find(a => a.name === key)?.value;
const has = (n, name) => attr(n, 'class')?.split(' ').includes(name);

function find(node, test) {
  if (test(node)) return node;
  for (const child of node.childNodes ?? []) {
    const hit = find(child, test);
    if (hit) return hit;
  }
}

function asMarkdown(n, url) {
  const tag = n.tagName;
  if (n.nodeName === '#text') return n.value;
  if (['script','style','svg','button','noscript'].includes(tag) ||
      has(n, 'sl-anchor-link') || has(n, 'tablist-wrapper')) return '';
  if (attr(n, 'data-variants')) {
    const tier = attr(n,'data-enterprise') ? 'Enterprise' : 'Community';
    return JSON.parse(attr(n, 'data-variants')).map(v => {
      const controls = (v.controls ?? []).map(c => '// ' + c.label + '\n' + c.action).join('\n');
      return '\n\n### ' + v.label + ' (' + tier + ')\n\n' + (v.hint ?? '') +
        fence('js', v.code) + (controls ? 'Playground actions' + fence('js', controls) : '');
    }).join('');
  }
  if (has(n, 'expressive-code')) {
    const pre = find(n, c => c.tagName === 'pre');
    const copy = find(n, c => attr(c, 'data-code') !== undefined);
    if (copy && pre) return fence(attr(pre,'data-language') ?? '', attr(copy,'data-code').replaceAll('\u007f','\n'));
  }
  if (tag === 'tr') {
    const cells = n.childNodes.filter(c => ['td','th'].includes(c.tagName));
    const row = cells.map(c => asMarkdown(c, url).trim().replaceAll('\n', ' ').replaceAll('|','\\|'));
    const rule = cells.every(c => c.tagName === 'th') ? '| ' + cells.map(() => '---').join(' | ') + ' |\n' : '';
    return '| ' + row.join(' | ') + ' |\n' + rule;
  }
  const text = (n.childNodes ?? []).map(c => asMarkdown(c, url)).join('');
  if (!text.trim()) return text;
  if (/^h[2-6]$/.test(tag)) return '\n\n' + '#'.repeat(Number(tag[1])) + ' ' + text + '\n\n';
  if (tag === 'a' && attr(n,'href')) return '[' + text + '](' + new URL(attr(n,'href'), url).href + ')';
  if (tag === 'code') return '`' + text + '`';
  if (tag === 'strong') return '**' + text + '**';
  if (tag === 'li') return '- ' + text.trim() + '\n';
  if (['p','ul','ol','table','aside','starlight-tabs'].includes(tag) || has(n, 'zg-feature-meta')) {
    return '\n\n' + text.trim() + '\n\n';
  }
  return text;
}

const guides = paths.map(path => {
  const root = parse(read(path.slice(1) + 'index.html'));
  const title = find(root, node => node.tagName === 'h1');
  const content = find(root, node => has(node,'sl-markdown-content'));
  if (!content || !title) throw new Error('Missing documentation for ' + path);
  const url = site + path;
  return '# ' + asMarkdown(title, url) + '\n\n' + url + '\n\n' +
    asMarkdown(content, url).trim().replace(/\n{3,}/g, '\n\n');
});

const intro = `# ZenGrid ${coreVersionLabel} documentation

The MIT Community package is @zengrid/core. Enterprise helpers require a commercial license.
Playground snippets run with a mount element, Zengrid, the module namespace zg, sample rows,
currency and chips renderers, mountGrid and report(message). Playground actions are separate
button handlers. Use the installation guide for a complete standalone example.
`;
writeFileSync(new URL('../../dist/llms-full.txt', import.meta.url), [intro,...guides].join('\n\n') + '\n');
console.log('Exported ' + guides.length + ' public guides to llms-full.txt');

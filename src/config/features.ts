import { getCollection } from 'astro:content';
import { coreVersion, currentDocsVersionLabel } from './core-version.mjs';
import { isPlanned } from './search-index.mjs';

export const versions = [
  { id: 'current', label: currentDocsVersionLabel, semver: coreVersion },
  { id: '1.3', label: 'v1.3', semver: '1.3.1' }
];

const synonyms: Record<string, string[]> = {
  'virtual-scrolling': ['virtualization', 'windowing', 'scroll', 'performance', 'rows in dom'],
  'columns/column-pinning': ['freeze', 'sticky columns', 'pinned', 'frozen columns'],
  'row-spanning': ['rowspan', 'merge rows', 'span', 'grouping', 'merged cells'],
};

// These guides cover a Community API and an optional Enterprise helper.
const options: Record<string, [string, string]> = {
  'editing/undo-redo': ['Edit history', 'Shortcuts and toolbar hook'],
  'editing/full-row': ['Row editing API', 'Save and cancel toolbar'],
  'editing/validation': ['Column validator', 'Rule library'],
  'editing/batch/row-data': ['Replace rows', 'Identity-aware updates'],
  'editing/customisation': ['Popup positioning', 'Dialog editor'],
  'editing/provided/checkbox': ['Checkbox editor', 'Checkbox display'],
  'editing/provided/select': ['Select editor', 'Formatted display'],
  'editing/provided/date': ['Date editor', 'Date column helper'],
  'editing/provided/number': ['Number editor', 'Formatted input'],
  'cells/styling-cells': ['Column styles', 'Grid-wide rules'],
};

const categories: Record<string, string> = {
  'virtual-scrolling': 'Performance', 'row-spanning': 'Rows', 'theming': 'Appearance',
  'state-lifecycle': 'Data', accessories: 'Data', 'server-side': 'Data',
  'import-export': 'Data', 'row-grouping': 'Row grouping',
};

/** Index published guides only. Leave undocumented introduction dates unknown. */
export async function getFeatures(archive = false) {
  const prefix = archive ? '1.3/' : '';
  const entries = await getCollection('docs', ({ id, body }) =>
    (id.startsWith(prefix + 'features/') || id.startsWith(prefix + 'rendering/')) && !isPlanned(body)
  );
  return entries.map(({ id, data }) => {
    if (!data.tier) throw new Error('Missing feature tier in ' + id);
    const slug = id.slice(prefix.length).replace(/^(features|rendering)\//, '');
    const group = slug.split('/')[0];
    const category = categories[group] ?? group[0].toUpperCase() + group.slice(1);
    const both = options[slug];
    return {
      slug, category, url: '/' + id + '/', title: data.title, tier: data.tier,
      since: data.since, keywords: synonyms[slug] ?? [],
      community: both?.[0] ?? (data.tier === 'community' ? 'Included' : ''),
      enterprise: both?.[1] ?? 'Included',
    };
  }).sort((a,b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
}

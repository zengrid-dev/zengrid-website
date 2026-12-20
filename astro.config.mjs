// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import starlight from '@astrojs/starlight';
import starlightVersions from 'starlight-versions';
import { currentDocsVersionLabel } from './src/config/core-version.mjs';

import { includeInSitemap } from './src/config/search-index.mjs';
import { sidebar } from './src/config/sidebar.mjs';

const zengridInk = {
  name: 'zengrid-ink',
  type: 'dark',
  colors: {
    'editor.background': '#111928',
    'editor.foreground': '#edf3ff'
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#9bacc6', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'keyword.operator.new', 'keyword.operator.expression', 'variable.language'], settings: { foreground: '#9dbaff' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string', 'constant.other.symbol'], settings: { foreground: '#86dfca' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.class', 'support.type', 'entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#abcfff' } },
    { scope: ['constant.numeric', 'constant.language.boolean', 'constant.language'], settings: { foreground: '#ffd28d' } },
    { scope: ['meta.object-literal.key', 'support.type.property-name', 'variable.other.property'], settings: { foreground: '#ddedff' } },
    { scope: ['punctuation', 'meta.brace'], settings: { foreground: '#bdcbe0' } }
  ]
};

// Match Enterprise to its local development build of core. All direct core
// imports in Community examples resolve to the published package in this app.
const localBundle = (path) => fileURLToPath(new URL(path, import.meta.url));
const enterpriseGrid = localBundle('../zengrid-enterprise/packages/enterprise/dist/grid.esm.js');
const enterpriseCore = localBundle('../zengrid/packages/core/dist/index.esm.js');

// https://astro.build/config
export default defineConfig({
  site: 'https://www.zengrid.dev',

  vite: {
    plugins: [
      tailwindcss(),
      {
        name: 'zengrid-enterprise-dependencies',
        enforce: 'pre',
        resolveId(id, importer) {
          if (id === '@zengrid/core' && importer === enterpriseGrid) return enterpriseCore;
        },
      },
    ],
    resolve: {
      alias: [
        // Community demos use the pinned npm package. Only the unpublished
        // commercial code and license manager need the local build aliases.
        { find: '@zengrid/enterprise/styles.css', replacement: localBundle('../zengrid-enterprise/packages/enterprise/dist/enterprise.css') },
        { find: /^@zengrid\/enterprise$/, replacement: enterpriseGrid },
        { find: /^@zengrid\/license$/, replacement: localBundle('../zengrid-enterprise/packages/license/dist/index.esm.js') },
      ]
    }
  },

  integrations: [
    starlight({
      title: 'ZenGrid',
      description: 'Documentation for ZenGrid — the performance-first virtual grid for the web.',
      // No right-hand "On this page" panel anywhere. Feature docs put a live,
      // editable demo inline (like the Getting Started page), not a ToC rail.
      tableOfContents: false,
      expressiveCode: {
        themes: [zengridInk],
        useStarlightDarkModeSwitch: false,
        styleOverrides: {
          borderRadius: '6px',
          borderColor: 'transparent',
          codeFontFamily: '"Geist Mono Variable", ui-monospace, monospace',
          codeFontSize: '0.84rem',
          codeLineHeight: '1.7',
          codeBackground: '#111928',
          frames: {
            editorTabBarBackground: '#0d1421',
            editorActiveTabBackground: '#111928',
            editorActiveTabIndicatorBottomColor: '#89acff',
            editorTabBarBorderBottomColor: '#ffffff1a',
            terminalTitlebarBackground: '#0d1421',
            terminalTitlebarBorderBottomColor: '#ffffff1a',
            terminalBackground: '#111928'
          }
        }
      },
      routeMiddleware: './src/docs-route.ts',
      components: {
        // Keep archived routes and scoped search, with only the native theme control.
        ThemeSelect: '@astrojs/starlight/components/ThemeSelect.astro',
        SiteTitle: './src/components/docs/SiteTitle.astro',
        Footer: './src/components/docs/Footer.astro'
      },
      customCss: [
        '@fontsource-variable/archivo',
        '@fontsource-variable/geist-mono',
        './src/styles/docs.css'
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/zengrid-dev/zengrid' }
      ],
      // Client script that adds the cross-version "available in vX.Y+" search hint.
      head: [
        {
          tag: 'script',
          attrs: { type: 'module', src: '/docs-feature-hint.js', defer: true }
        },
        {
          tag: 'script',
          attrs: { type: 'module', src: '/docs-enhance.js', defer: true }
        }
      ],
      sidebar,
      plugins: [
        starlightVersions({
          current: { label: currentDocsVersionLabel },
          versions: [{ slug: '1.3', label: 'v1.3' }]
        })
      ]
    }),
    mdx(),
    sitemap({ filter: includeInSitemap })
  ]
});

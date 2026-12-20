// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import starlight from '@astrojs/starlight';
import starlightVersions from 'starlight-versions';
import { currentDocsVersionLabel } from './src/config/core-version.mjs';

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

// https://astro.build/config
export default defineConfig({
  site: 'https://www.zengrid.dev',

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: [
        // The demo site consumes the grid through @zengrid/enterprise (its /grid
        // bundle re-exports the core API + enterprise features). @zengrid/core is
        // a transitive external of that bundle — resolved from the published npm
        // package (installed via package.json), not from local source. Enterprise
        // and license stay aliased to their local builds (both unpublished). Core
        // ships the base grid CSS; enterprise ships its own feature CSS (row-drag
        // indicator/handle, …). Demos load both stylesheets.
        { find: '@zengrid/enterprise/styles.css', replacement: '/home/balaji/workspace/personal/dev-tool/zengrid-enterprise/packages/enterprise/dist/enterprise.css' },
        { find: /^@zengrid\/enterprise$/, replacement: '/home/balaji/workspace/personal/dev-tool/zengrid-enterprise/packages/enterprise/dist/grid.esm.js' },
        { find: /^@zengrid\/license$/, replacement: '/home/balaji/workspace/personal/dev-tool/zengrid-enterprise/packages/license/dist/index.esm.js' },
        // DEV-ONLY (unpublished core): point @zengrid/core (external of the
        // enterprise bundle) + its stylesheet at the local build so unreleased
        // core changes (e.g. filterParams.caseSensitive) run in the demos.
        // Remove once core is published and the site dep is bumped.
        { find: '@zengrid/core/dist/styles.css', replacement: '/home/balaji/workspace/personal/dev-tool/zengrid/packages/core/dist/src/styles.css' },
        { find: /^@zengrid\/core$/, replacement: '/home/balaji/workspace/personal/dev-tool/zengrid/packages/core/dist/index.esm.js' }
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
      // Reuse the marketing site's Logo and Footer; leave every other Starlight
      // component intact so the versions plugin can own Search / the version
      // dropdown / the theme toggle and keep versioning working.
      components: {
        SiteTitle: './src/components/docs/SiteTitle.astro',
        Footer: './src/components/docs/Footer.astro'
      },
      customCss: [
        '@fontsource-variable/archivo',
        '@fontsource-variable/geist-mono',
        './src/styles/docs.css',
        './src/styles/docs-header.css'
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
    sitemap()
  ]
});

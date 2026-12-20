# Website vs. Implementation Audit — Swarm Playbook

This is the playbook for a **deep audit of every mismatch between this website and the
real ZenGrid implementation**. When the user says **"run the audit"**, read this file
and execute it end to end: swarm → report → fix → verify.

The user cares about one thing: **no fake info and no gaps** between what the site
(docs, marketing, pricing) claims and what the libraries actually do.

---

## Source of truth

Read the **actual source** — never `node_modules`, never `dist` type stubs:

- **Community lib:** `../zengrid/packages/core/src`
- **Enterprise lib:** `../zengrid-enterprise/packages/enterprise/src`
  (+ `../zengrid-enterprise/packages/license/src` for licensing claims)
- Tier truth comes from the source, never from a page's existing label — docs have
  mislabeled features before.

## What gets audited

- **Docs:** `src/content/docs/features/**/*.mdx` (~200 pages, 17 sections), plus
  `getting-started.mdx`, `feature-matrix.mdx`, `release-notes.mdx`
- **Marketing:** `src/pages/index.astro`, `enterprise.astro`, `buy.astro`, and
  `src/components/{Pricing,Hero,LiveGrid,CodeAndWhy,ProofStrip,Frameworks}.astro`
- **Sidebar:** `astro.config.mjs` (every lib feature has a page? every entry resolves?)

**Out of scope:**

- `src/content/docs/1.3/**` — frozen `starlight-versions` snapshot. Report-only; never
  edit published version history.
- `dist/`, `serverless/`, payment scripts (covered by `tests/payments-*.test.mjs`).

## Mismatch categories

| Category | Meaning |
|---|---|
| `fake-feature` | Docs/marketing describe something neither lib implements |
| `wrong-api` | Prop/method/option/event/enum name in prose or demo code doesn't exist or differs |
| `wrong-tier` | Page badged `community` but feature is enterprise-only, or vice versa |
| `wrong-default` | Documented default value differs from source |
| `broken-demo` | `<DemoPlayground>` variant/snippet references missing APIs, helpers, or CSS classes |
| `overreach` | Marketing claim (feature, perf number, framework support) not backed by code |
| `undocumented` | Real exported lib capability with no docs page (coverage gap) |

---

## Phase 1 — Audit swarm

Launch **16 explore agents in parallel** (AgentSwarm or parallel Agent calls). Every
agent prompt must include: its exact page list, the lib source roots above, the
mismatch-category table, and the required findings format. Agents must cite evidence
on **both sides** (page file:line and source file:line) for every finding — no
vague "seems wrong" reports.

**Required findings format (one line per finding):**

```
page | category | claim (file:line) | reality (source file:line) | severity (high/med/low)
```

Agent assignments:

1. **accessories** — `features/accessories/*.mdx` (14 pages): overlays, menus, tool panels, side bar, status bar
2. **aggregation + pivoting** — `features/aggregation/*.mdx` (6) + `features/pivoting/*.mdx` (4)
3. **cells** — `features/cells/*.mdx` (14)
4. **columns** — `features/columns/*.mdx` (13)
5. **editing** — `features/editing/**/*.mdx` (19, incl. `batch/` and `provided/`)
6. **filters** — `features/filters/*.mdx` (25 — largest section)
7. **formulas + non-excel import-export** — `features/formulas/*.mdx` (4) + clipboard, csv-export, drag-drop, printing (4)
8. **excel export/import** — `features/import-export/excel/*.mdx` (16) + `import-excel.mdx`
9. **interactivity + performance + root pages** — `features/interactivity/*.mdx` (6) + `features/performance/*.mdx` (6) + `state-lifecycle.mdx`, `virtual-scrolling.mdx`, `row-spanning.mdx`
10. **master-detail + row-grouping** — `features/master-detail/*.mdx` (7) + `features/row-grouping/*.mdx` (13)
11. **rows + selection** — `features/rows/**/*.mdx` (15) + `features/selection/*.mdx` (9)
12. **server-side** — `features/server-side/**/*.mdx` (26 — row models, SSRM, datasource protocol)
13. **tree-data + root docs** — `features/tree-data/*.mdx` (10) + `getting-started.mdx`, `release-notes.mdx`
14. **marketing & pricing claims** — the marketing pages/components listed above + `feature-matrix.mdx`; verify every feature claim, tier claim, and quantitative claim against the libs and both `package.json` files
15. **reverse coverage gap** — enumerate public exports of `../zengrid/packages/core/src/index.ts` and enterprise `src/entries/*`, `grid/index.ts`, `export/index.ts`, `formulas/index.ts`, `query/index.ts`; diff against the `astro.config.mjs` sidebar to list implemented-but-undocumented features
16. **demo code validity** — extract every `<DemoPlayground>` variant and snippet in the docs and in `src/components/docs/**`; check referenced APIs, options, and CSS classes exist in the libs; enforce the **all demos import `@zengrid/enterprise` only** rule (see DOCS-HANDOVER.md — never `@zengrid/core` in site/demo source)

## Phase 2 — Consolidate

Merge all agent findings into **`AUDIT-REPORT.md`** (repo root):

1. Summary table: counts by category and severity.
2. Per-section findings with dual-side file:line evidence.
3. **Deduplicate** — the same wrong API repeated across N pages is one finding with a page list.
4. Undocumented-features list (from agent 15).
5. Notes on the frozen `1.3` snapshot, if relevant (report-only).

## Phase 3 — Fix

Per AGENTS.md rules:

- **Docs-side mismatches** (wrong API/option/default/tier badge/broken demo): fix in the
  site. Tier badges via `<FeatureMeta tier="community|enterprise" />` + `tier:` in
  frontmatter. Keep every file ≤ 200 lines; reuse shared components in
  `src/components/docs/` — no copy-paste per page.
- **Marketing overreach:** correct or soften the claim in the page/component source.
- **Lib gaps** (site promises something the lib doesn't implement): **never paper over
  in the site.** Collect them in a dedicated *"Lib gaps — needs your decision"* section
  of `AUDIT-REPORT.md`, then **stop and inform the user** with specifics so a lib release
  can be planned. No changes to `../zengrid` or `../zengrid-enterprise` without explicit
  user sign-off.

## Phase 4 — Verify

- `npm run build` must pass — never bare `astro build` (`prebuild` clears `.astro`;
  skipping it resurrects the stale Starlight sidebar-index bug).
- Spot-check edited pages in dev: `npm run dev -- --background`, manage with
  `astro dev status/logs/stop`.
- Grep-sweep every mechanically fixed name (old API/option) to confirm zero remaining
  occurrences.

---

## Progress Log

Tick items off as they complete, so a long run can resume after context clears.
When resuming, read this file and continue from the first unchecked item.

### Phase 1 — swarm

- [x] 1. accessories
- [x] 2. aggregation + pivoting
- [x] 3. cells
- [x] 4. columns
- [x] 5. editing
- [x] 6. filters
- [x] 7. formulas + non-excel import-export
- [x] 8. excel export/import
- [x] 9. interactivity + performance + root pages
- [x] 10. master-detail + row-grouping
- [x] 11. rows + selection
- [x] 12. server-side
- [x] 13. tree-data + root docs
- [x] 14. marketing & pricing claims
- [x] 15. reverse coverage gap
- [x] 16. demo code validity (first attempt aborted; re-run completed — 0 broken demos)

### Phase 2 — report

- [x] `AUDIT-REPORT.md` consolidated (summary, deduped findings, undocumented list)

### Phase 3 — fixes

- [x] Docs-side fixes applied (wrong API/tier/defaults/demos) — 2026-10-15
- [x] Marketing/pricing fixes applied — 2026-10-15 (incl. hardcoded CodeAndWhy.astro display snippet)
- [x] Reported nine library gaps to the user

### Phase 4 — verify

- [x] `npm run build` passes (232 pages, 2026-10-15)
- [x] Edited demos render in dev (9 edited routes + homepage snippet smoke-tested 200)
- [x] Grep-sweeps clean (ZenGrid identifier, viewportHeight, 1M claims, tier badges, Multi Filter)

**Audit run 2026-10-15 complete.** Known leftovers: `checkbox.mdx` (295),
`group-rows.mdx` (241), `expanding-groups.mdx` (227), and `row-grouping/overview.mdx`
(216) exceed the 200-line cap — pre-existing, needs a split refactor.

The October audit recorded fixes for six of the nine library gaps. At the
next audit, recheck the header context menu, public access to locale, RTL,
touch and overlay modules, and repaint behavior after `rendering:clearCache`.
Also check sorting with an active filter, Angular demo version alignment
and Angular test coverage. Track feature documentation in `DOCS-HANDOVER.md`.

# ZenGrid website

Static Astro marketing pages and versioned Starlight documentation.

## Development

```sh
npm install
npm run dev -- --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

Always start through the npm script so its pre-hook clears the Astro content
cache. Community demos load `@zengrid/core` from npm. The Enterprise and license
bundles use local builds configured in `astro.config.mjs`.

## Build and verify

```sh
npm run deploy:prepare
npx playwright install chromium
npm run preview -- --host 127.0.0.1 --port 4337 --background
npm run test:site
```

The production build checks the reviewed checkout destinations and redirects.
The browser tests exercise the local preview without submitting orders. Set
`ZENGRID_PREVIEW_URL` to test a different preview port.

The [design system](DESIGN.md) documents the site tokens and responsive layout.
The [concept comparison](design/concepts/README.md) shows the three studies.

## Search and documentation

`npm run build` generates the sitemap, Pagefind index and `dist/llms-full.txt`
from the public guides. The Markdown export includes playground examples and
controls. `public/llms.txt` links to it and to the main entry points.

Use `<ComingSoon />` on unfinished feature pages. The build keeps their URLs
available while excluding them from search, the feature matrix and the sitemap.
Published features need a `tier` in frontmatter and their own editable demo.
Add mixed-tier details in `src/config/features.ts` when a guide covers both
packages. Use `since` only when the release is known.

The deployment check verifies canonical URLs, internal links, crawler settings
and both spellings of each legacy path. Keep `vercel-redirects.csv` in sync with
`vercel.json`. The local preview serves the built pages. Vercel applies redirects.

For browser measurements use `/benchmarks/`. Export results with the JSON
button and keep the browser, window size and power settings fixed across runs.
The measurement source lives in `src/components/benchmark/run.ts`.

## Payments

See [PAYMENT-SETUP.md](PAYMENT-SETUP.md) for the corrected live Polar catalog,
remaining account/fulfillment blockers, and the later backend work.

- `/buy/`: shared plan prices, checkout availability, delivery and order help.
- `/billing/`: Polar's hosted customer portal for invoices and subscriptions.
- `.env.example`: public checkout destinations and per-plan readiness flags.
- `src/config/plans.ts`: canonical Solo/Team pricing and seat counts.
- `src/config/checkout-validation.ts`: validates links and fulfillment readiness.
- `src/config/polar-catalog.ts`: public IDs of the reviewed live Polar offers.
- `npm run payments:audit`: private, read-only API check of pricing and account capabilities.

The production build uses the reviewed Solo and Team checkout links. Local
development defaults to email contact for plans without readiness flags.
A local `.env` API token can run the admin audit separately from the static site. Signing secrets belong outside this repository. The fulfillment
backend under `serverless/backend/` is deployed separately to Cloud Run.

## Production deployment

Vercel serves the reviewed `dist/` artifact committed to Git. It does not rebuild
the Astro source because the Enterprise and license demo packages are unpublished.
Prepare each production update on a trusted checkout before committing it.

```sh
npm ci
npm run deploy:prepare
git add dist
```

The Git-triggered Vercel build runs `npm run deploy:verify` and rejects an absent,
incomplete, or checkout-disabled artifact. After deployment, check the production
domain, apex redirect, legacy paths, search, demos and checkout links. If a
regression affects visitors, promote the last verified deployment in Vercel.

## Documentation work

Follow [AGENTS.md](AGENTS.md) and [DOCS-HANDOVER.md](DOCS-HANDOVER.md) for feature
documentation iterations.

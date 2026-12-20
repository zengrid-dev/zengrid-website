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
cache. The build uses local ZenGrid core, enterprise and license bundles configured in
`astro.config.mjs`.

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

## Production cutover

See [SITE-CUTOVER-PLAN.md](SITE-CUTOVER-PLAN.md) for replacing the existing
Vercel deployment while preserving the production domains, legacy URLs, private
commercial dependencies, and rollback path.

Vercel serves the reviewed `dist/` artifact committed to Git. It does not rebuild
the Astro source because the Enterprise and license demo packages are unpublished.
Prepare every production update on a trusted checkout before committing it:

```sh
npm ci
npm run deploy:prepare
git add dist
```

The Git-triggered Vercel build runs `npm run deploy:verify` to check the artifact,
the current package version, legacy redirects and both paid checkout links.

## Documentation work

Follow [AGENTS.md](AGENTS.md) and [DOCS-HANDOVER.md](DOCS-HANDOVER.md) for feature
documentation iterations.

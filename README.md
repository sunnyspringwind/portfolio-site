# Portfolio site

Personal portfolio for Ashish Limbu, served from a single Cloudflare Worker at
`https://ashishlimbu.info.np`. The Worker serves the built React app as static
assets and handles the contact form at `POST /api/contact` using Resend.

The React app lives at the repository root; `worker/` contains the Cloudflare
Worker. There is no separate backend.

## App

```bash
yarn install
yarn dev        # http://localhost:5173
yarn lint
yarn build      # writes ./dist, used by the Worker
yarn preview
```

`VITE_CONTACT_ENDPOINT` is optional and defaults to `/api/contact`. For local
development against a locally running Worker, set:

```bash
VITE_CONTACT_ENDPOINT=http://localhost:8787/api/contact
```

## Worker

```bash
yarn build      # from the repository root
cd worker
corepack yarn install
cp .dev.vars.example .dev.vars   # set a local test Resend key
corepack yarn dev                # http://localhost:8787
corepack yarn deploy             # publishes to ashishlimbu.info.np
corepack yarn typecheck
```

Cloudflare configuration (`worker/wrangler.toml`):

- Custom domain route: `ashishlimbu.info.np`
- Static assets: `../dist` (the root build output) with SPA fallback for client-side routes
- Worker-first routing so every response gets the security headers
- Non-secret vars: `ALLOWED_ORIGINS`, `FROM_EMAIL`, `TO_EMAIL`
- Secret (already set in production): `RESEND_API_KEY`

The contact endpoint allowlists `Origin`, rejects invalid input, sends
plain-text mail through Resend from `Portfolio <contact@ashishlimbu.info.np>` to
`aaseslimbu2@gmail.com`, and never returns upstream error details.

## Modern Web Guidance

This project's Baseline target is **Baseline Widely available**. The Modern Web
Guidance skill is installed in `.agents/skills/` and should be consulted before
front-end HTML/CSS/client-side JS changes.

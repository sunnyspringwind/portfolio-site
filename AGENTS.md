# Project guidance

This project's Baseline target is **Baseline Widely available**. Use modern web
platform features that are widely available; where a feature is only newly
available or limited availability, use the progressive-enhancement and fallback
strategies from Modern Web Guidance.

Frontend conventions:

- Prefer native HTML semantics (`<a>` for navigation, `<button>` for actions,
  `<dialog>`, `<details>`, `<main>`, labels) over custom ARIA widgets.
- Keep one `<h1>` per page, in the main content, not in the header.
- Give images meaningful `alt` text and intrinsic `width`/`height`. The LCP image
  uses `fetchpriority="high"`; off-screen images use `loading="lazy"`.
- Respect `prefers-reduced-motion` for animations and smooth scrolling.
- Use Modern Web Guidance (`npx modern-web-guidance@latest search/retrieve`)
  before changing HTML/CSS/client-side JS.

Hosting and mail:

- The React app lives at the repository root. Its build output is `dist/`.
- The Cloudflare Worker in `worker/` serves `dist/` and the contact API on
  `https://ashishlimbu.info.np`.
- Contact-form requests default to `/api/contact` via `VITE_CONTACT_ENDPOINT`.
- The Worker uses Resend with the `RESEND_API_KEY` secret; `ALLOWED_ORIGINS`,
  `FROM_EMAIL`, and `TO_EMAIL` are plain Worker vars in `worker/wrangler.toml`.
- There is no separate backend package.

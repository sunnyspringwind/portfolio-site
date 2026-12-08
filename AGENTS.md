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

All contact-form requests use `VITE_CONTACT_ENDPOINT` (default:
`/.netlify/functions/sendEmail`). The Netlify function requires `ALLOWED_ORIGIN`
and Google OAuth mail settings. The Express backend requires `ALLOWED_ORIGINS`,
`MONGODB_URI`, and `ADMIN_API_KEY` for read/delete routes.

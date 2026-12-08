# Portfolio site

Personal portfolio for Ashish Limbu, hosted on Netlify. The frontend is React +
TypeScript + Vite + Tailwind CSS; `netlify/functions/sendEmail.ts` handles the
contact form. The optional `backend/` is an Express + Mongoose message API.

## Frontend

```bash
cd frontend
yarn install
yarn dev        # http://localhost:5173
yarn lint
yarn build
```

Environment variables (Netlify site settings or a local `.env`):

- `VITE_CONTACT_ENDPOINT` — optional; defaults to `/.netlify/functions/sendEmail`
- `ALLOWED_ORIGIN` — comma-separated allowed origins for the mail function; required
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, `USER_MAIL` — Gmail OAuth2 settings for the mail function

The contact function rejects requests whose `Origin` is not allowlisted and sends
plain-text email only.

## Backend (optional)

```bash
cd backend
yarn install
yarn dev
yarn build
```

Environment variables:

- `PORT` — defaults to `3000`
- `NODE_ENV` — defaults to `development`
- `ALLOWED_ORIGINS` — comma-separated CORS allowlist (defaults to `http://localhost:5173`)
- `MONGODB_URI` — defaults to a local MongoDB instance
- `ADMIN_API_KEY` — required for `GET /api/message` and `DELETE /api/message/:id`

`POST /api/message` is public but rate-limited and validated.

## Modern Web Guidance

This project's Baseline target is **Baseline Widely available**. The Modern Web
Guidance skill is installed in `.agents/skills/` and should be consulted before
front-end HTML/CSS/client-side JS changes.

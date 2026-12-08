# Samiksha Nimje Portfolio

React/TypeScript frontend and Node/Express API for a recruiter-friendly creative portfolio.

## Run locally

1. Install Node.js 20+ and run `npm install` from this directory.
2. Copy `server/.env.example` to `server/.env`; a contact webhook is required for email delivery.
3. Run `npm run dev`. The site is at `http://localhost:5173`; the API health check is at `http://localhost:8787/api/health`.

## Contact delivery

The API validates and rate-limits contact submissions before forwarding them to an HTTPS webhook. Set `CONTACT_WEBHOOK_URL` in Render to a service you control (for example, a Zapier/Make workflow or a Resend edge function). Without it, the API deliberately returns a clear `503` response instead of claiming a visitor's message was delivered.

## Deploy

**Vercel (client):** Set root directory to `client`, build command `npm run build`, output directory `dist`, and `VITE_API_URL` to the Render API URL.

**Render (server):** Create a Node web service with root directory `server`, build command `npm install && npm run build`, and start command `npm start`. Add `ALLOWED_ORIGINS` with the Vercel domain and `CONTACT_WEBHOOK_URL` only through Render environment settings.

## Portfolio interactions

The portfolio includes an accessible project explorer with filter chips, keyboard-selectable project tabs, verified stack/source details, and a recruiter-focused quick profile. Project copy is grounded in the linked public repositories; add a headshot, résumé, demos, or project screenshots only when verified assets are available.

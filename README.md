# Samiksha Nimje Portfolio

React/TypeScript frontend and Node/Express API for a recruiter-friendly creative portfolio.

## Run locally

1. Install Node.js 20+ and run `npm install` from this directory.
2. Copy `server/.env.example` to `server/.env`; a contact webhook is required for email delivery.
3. Run `npm run dev`. The site is at `http://localhost:5173`; the API health check is at `http://localhost:8787/api/health`.

## Deploy

**Vercel (client):** Set root directory to `client`, build command `npm run build`, output directory `dist`, and `VITE_API_URL` to the Render API URL.

**Render (server):** Create a Node web service with root directory `server`, build command `npm install && npm run build`, and start command `npm start`. Add `ALLOWED_ORIGINS` with the Vercel domain and `CONTACT_WEBHOOK_URL` only through Render environment settings.

## Content intentionally awaiting source material

No direct email, résumé asset, headshot, project repositories/demos/screenshots, project roles/tech stacks, outcomes, or detailed research/IP facts were available in the supplied brief. Add those as verified content before launch.

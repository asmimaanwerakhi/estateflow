# EstateFlow

EstateFlow is a fictional real-estate agency website and workspace built for demonstrations. It showcases homes and office spaces around Dhanmondi and Uttara, Dhaka. The public site is React, TypeScript and Tailwind; the Express API uses Mongoose for the persistent demo and an in-memory preview mode for a no-Atlas walkthrough.

No real customer or employee information should be entered. Demo accounts and records are fictional. The public `/demo` page intentionally displays the role-based demo login credentials.

## Pages

- `/` — landing page, featured property, search filters, listings and agency sections.
- `/properties` — searchable listings with category filters.
- `/properties/:slug` — property gallery, details and inquiry link.
- `/about`, `/contact`, `/faq`, `/testimonials`, `/lifestyle` — dedicated public pages.
- `/demo` — all role-based workspace demo credentials.
- `/workspace` — authenticated demo workspace.

The landing page and public routes use bundled project images and fall back to fictional local listings if the API is unavailable. Listing and inquiry behavior uses the API when it is connected.

## Quick local demo without Atlas

Use Node.js 22.14 or a compatible newer LTS and npm. From the repository root:

```sh
cd frontend
npm ci
npm run build
cd ../backend
npm ci
npm run preview
```

Open `http://127.0.0.1:4180/`, then use `/workspace` to sign in. Visit `/demo` for the role login details. The preview uses the same Express handlers with temporary in-memory records; it does not connect to Atlas and its changes are discarded when the process stops. The preview writes an ignored local seed file for account setup/reference.

To run Vite with hot reload against the persistent API, set up and start the backend first, then run `npm run dev` in `frontend` in a second terminal. Vite proxies `/api` to `127.0.0.1:4000`.

## Persistent demo setup

1. Create an isolated MongoDB Atlas Free M0 cluster and a database user limited to the `estateflow_demo` database. Allow the development machine's IP in Atlas Network Access.
2. In `backend`, run `npm ci` and `npm run setup`. Set `DATABASE_URL` in the generated ignored `backend/.env` to the complete Atlas Drivers URI with `/estateflow_demo` as its database path. Keep `JWT_ACCESS_SECRET` private and at least 32 characters long.
3. Run `npm run seed` in `backend` once. The script creates the fictional showcase records and account hashes. The public demo credentials are available from `/demo`; do not use these credentials for any real service.
4. Run `npm start` in `backend`. In another terminal, run `npm ci` and `npm run dev` in `frontend`.
5. Open `http://localhost:5173/`. Check the API at `http://127.0.0.1:4000/api/v1/health`.

A missing or failed Atlas connection stops the persistent API. Never commit `.env` files, signing secrets, database URIs, or generated seed files. The demo reset option replaces the showcase document and account credentials; use it only when intentionally restoring demo data and follow the confirmation checks in `backend/scripts/seed.js`.

## Vercel deployment

The frontend and backend are separate Vercel projects:

1. Deploy `frontend` with **Root Directory** `frontend`, Vite as the framework, and `dist` as the output directory.
2. Deploy `backend` with **Root Directory** `backend`. Set `DATABASE_URL`, `JWT_ACCESS_SECRET`, and `FRONTEND_URL` in the backend project's Production environment. `FRONTEND_URL` must be the exact frontend origin with no trailing slash.
3. Seed the production demo database once from a trusted local terminal using the backend's production `DATABASE_URL` and `npm run seed`. Allow the backend's Vercel egress in Atlas Network Access.
4. Redeploy both projects after changing backend routes, Vercel rewrites, demo credentials or environment configuration.

`frontend/vercel.json` sends `/api/*` to the backend and `/sitemap.xml` to the backend-generated sitemap. It also rewrites public SPA routes and `/workspace` to the frontend entry point so direct visits and refreshes work. The frontend uses no backend URL environment variable. Check the backend at `/api/v1/health` and check the sitemap at `https://estateflow-coral.vercel.app/sitemap.xml`.

## SEO

The site includes route-specific document titles, descriptions, canonical URLs, Open Graph and Twitter metadata. The homepage includes Organization JSON-LD. `frontend/public/robots.txt` allows public pages and excludes the workspace and demo credentials page. The backend generates the sitemap from fixed public routes and published, available property listings.

After deploying, add `https://estateflow-coral.vercel.app/sitemap.xml` in Google Search Console and verify the deployment with URL Inspection. Search engines decide when to crawl and whether to display the supplied titles and descriptions.

## Demo roles and workflows

The `/demo` page lists Admin, Manager, HR, Sales, Employee, Accountant, Customer, Tenant, Owner, Auditor, Marketing and Property accounts. Each role has different access to sample records and workspace actions.

Suggested walkthroughs:

- **Sales:** submit an inquiry, assign a lead, record a visit and offer, approve and confirm a reservation, then inspect a partial installment.
- **Rentals:** inspect the Uttara agreement and dues, record a partial receipt, and try renewal.
- **People:** check in as Employee, request leave, then review it as Manager. HR can review corrections and prepare payroll previews.
- **Operations:** draft an article as Marketing, publish it as Admin, then check the public site.

Use Refresh after changing accounts. The workspace shows role-scoped snapshots and refreshes again when the visible tab returns.

## Project commands

| Directory | Command | Purpose |
| --- | --- | --- |
| `frontend` | `npm run dev` | Start the Vite development server. |
| `frontend` | `npm run build` | Type-check and create the production build in `dist`. |
| `frontend` | `npm run lint` | Run ESLint. |
| `frontend` | `npm run preview` | Preview the built frontend locally. |
| `backend` | `npm start` | Start the persistent API server. |
| `backend` | `npm run preview` | Start the isolated in-memory demo server. |
| `backend` | `npm test` | Run backend Node tests. |
| `backend` | `npm run seed` | Seed the persistent demo database. |

## Demo boundaries

EstateFlow is a presentation project. It does not send email, process payments, upload files, capture biometrics, or call AI services. Payment and receipt flows update fictional ledger records only. Keep real personal information and production secrets out of the demo.

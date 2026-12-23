# Sukriti Sonam Pattnaik — Developer Portfolio

Static developer portfolio for Sukriti Sonam Pattnaik. The site is a React + Vite + TypeScript app with verified case-study, experience, and skills data. There is no backend service and no invented metrics.

## Stack

- React, Vite, TypeScript
- Tailwind CSS with class-based dark mode
- Framer Motion
- React Router (`react-router-dom`)
- lucide-react
- Inter and JetBrains Mono

## Content

All copy lives in [`frontend/src/data/portfolio.ts`](frontend/src/data/portfolio.ts):

- Profile, GitHub, LinkedIn (`LINKEDIN_PROFILE_URL`), and email (`CONTACT_EMAIL`)
- Featured case studies with slugs `webhook-delivery-engine`, `ecommerce-data-pipeline`, and `indiecare-platform`, routed at `/projects/:slug`
- Experience, including the separated Cloud / Identity internship tracks
- Four skill groups with no progress bars

## Run locally

```bash
cd frontend
npm install
npm run dev
```

The app starts at `http://localhost:5173`.

## Verify

```bash
cd frontend
npx tsc --noEmit
npm run build
```

## Theme

The site defaults to dark mode. The Light/Dark toggle stores the preference in `localStorage` under the key `theme`.

## Previous backend

The `backend/` and `docs/` directories are leftover from an earlier full-stack version of this repository. The current portfolio is fully static and does not call those APIs.

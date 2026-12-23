# Sukriti Sonam Pattnaik — Developer Portfolio

Static developer portfolio. The site is a React single-page app with verified case-study, experience, and skills data. There is no backend service.

## Stack

- React, Vite, TypeScript
- Tailwind CSS with class-based dark mode
- Framer Motion
- React Router (`react-router-dom`)
- lucide-react
- Inter and JetBrains Mono

Copy lives in [`frontend/src/data/portfolio.ts`](frontend/src/data/portfolio.ts). Case studies are routed at `/projects/:slug`. Unknown routes render a 404 page that links back to `/`.

## Local development

From the repository root:

```bash
npm install
npm run dev
```

The app starts at `http://localhost:5173`. Root scripts delegate to `frontend/`.

## Production build

```bash
npm run build
```

Vite writes a static SPA to `frontend/dist/`. `frontend/public/` is copied into that directory, including `favicon.svg` and `_redirects`.

Check types before or with the build:

```bash
cd frontend
npx tsc --noEmit
```

`npm run build` already runs `tsc --noEmit` and then `vite build`.

## Deployment

Publish `frontend/dist` as a static site.

- Build command: `npm run build`
- Output directory: `frontend/dist`

`frontend/public/_redirects` contains:

```
/* /index.html 200
```

Cloudflare Pages and Netlify copy that rule into the published site, so direct visits to client routes such as `/projects/webhook-delivery-engine` serve `index.html` and React Router takes over. On Cloudflare Pages, set the project to a static Pages deployment. The same file is the Netlify SPA fallback.

The site defaults to dark mode. The Light/Dark toggle stores the preference in `localStorage` under the key `theme`.

## Previous backend

The `backend/` and `docs/` directories are leftover from an earlier full-stack version of this repository. The current portfolio does not call those APIs.

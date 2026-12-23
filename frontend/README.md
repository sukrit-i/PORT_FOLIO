# Frontend

Static React portfolio. See the [repository README](../README.md) for stack, development, build, and deployment notes.

```bash
npm install
npm run dev
npx tsc --noEmit
npm run build
```

The production build writes a static SPA to `dist/`. `wrangler.jsonc` serves that directory with Workers Static Assets and `not_found_handling: "single-page-application"`.

Edit content in `src/data/portfolio.ts`. Update the LinkedIn URL through `LINKEDIN_PROFILE_URL` and the contact address through `CONTACT_EMAIL`.

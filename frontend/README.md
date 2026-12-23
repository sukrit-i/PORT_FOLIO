# Frontend

Static React portfolio. See the [repository README](../README.md) for stack, development, build, and deployment notes.

```bash
npm install
npm run dev
npx tsc --noEmit
npm run build
```

The production build writes a static SPA to `dist/`. `public/_redirects` (`/* /index.html 200`) is copied into that output so client routes work on Cloudflare Pages and Netlify.

Edit content in `src/data/portfolio.ts`. Update the LinkedIn URL through `LINKEDIN_PROFILE_URL` and the contact address through `CONTACT_EMAIL`.

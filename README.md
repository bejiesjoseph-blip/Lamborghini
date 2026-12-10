# Lamborghini Revuelto — Scrollytelling Showcase

A cinematic Next.js showcase for the Lamborghini Revuelto: a 240-frame canvas scroll sequence, telemetry HUD, specs, features, and an inquiry section.

**Live site:** https://lamborghini.bejiesjoseph.workers.dev

## Stack

- Next.js 16 (App Router, static export)
- React 19, framer-motion
- Tailwind CSS 4
- Deployed as a static site on Cloudflare Workers Static Assets

## Local development

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build     # static export to ./out
npm run preview   # serve ./out locally with Wrangler (http://localhost:8787)
npm run lint
```

## Deploy to Cloudflare

The site is fully client-side, so it builds to static files in `./out` and deploys as an assets-only Worker. `wrangler.jsonc` points Cloudflare at that directory, and `public/_headers` adds caching and security headers.

1. Install dependencies and log in to Cloudflare:

   ```bash
   npm install
   npx wrangler login
   ```

2. Build and deploy:

   ```bash
   npm run deploy
   ```

   This runs `next build --webpack` and then `wrangler deploy`. The first deploy prints the Worker URL (`https://lamborghini.<subdomain>.workers.dev`).

3. Optional: add a custom domain under **Workers & Pages → lamborghini → Settings → Domains & Routes**.

### Continuous deployment (Workers Builds)

Connect the repository in the Cloudflare dashboard and use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview command: `npx wrangler preview` (default; runs for non-`main` branches when preview builds are enabled)

The build image ships Node.js 24 by default, which satisfies the Node.js 22.12+ requirement.

### Notes

- `next.config.ts` uses `output: "export"`. Server-only features (server actions, request-dependent route handlers, ISR, middleware, default image optimization) are not available in this mode. The current app uses none of them.
- The 240 sequence frames live in `public/images/lamborghini-sequence` (~6 MB total) and are copied as-is into `./out`.
- Asset requests on Workers Static Assets are free and unlimited; only Worker script invocations are billed, and this project has no Worker script.

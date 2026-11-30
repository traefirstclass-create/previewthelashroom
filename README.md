# The Lash Room Academy — Client Preview

Private, single-page client preview for The Lash Room Academy. `index.html` is a self-contained static page (inline CSS/JS, Google Fonts only).

Live at: https://thelashroomcourse.brandvisionpros.com (Vercel project `lash-room-preview`)

## Redeploy

- If the repo is connected to Vercel via Git: push to `main` and Vercel deploys automatically.
- Manually: `npx vercel --prod` from the repo root.

No build step. The output directory is the repo root (`.`).

## Hidden from search engines

`vercel.json` adds an `X-Robots-Tag: noindex, nofollow` header to every response, so search engines won't index the page. Keep this in place while the page is a private preview.

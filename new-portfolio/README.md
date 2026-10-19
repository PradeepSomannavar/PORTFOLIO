# Pradeep Somannavar — portfolio

This is Pradeep Somannavar's standalone portfolio, built with TypeScript/TSX, React, and Vite.
The portrait, résumé, and organization logos in `assets/` are Pradeep's supplied portfolio assets.

## Preview locally

From this directory, run:

```powershell
npm install
npm run dev
```

Then open the local URL printed by Vite (usually <http://localhost:5173>).

## Deploy to Vercel

This repository keeps the Vite app in `new-portfolio/`. When importing the repository in Vercel, set **Root Directory** to `new-portfolio` and leave **Include files outside the root directory** disabled. The included `vercel.json` configures the production build and `dist` output directory.

No environment variables are required for the static portfolio. The résumé in `public/assets/` is intentionally available as the downloadable CV.

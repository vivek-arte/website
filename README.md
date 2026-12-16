# vivekarte.in (Astro)

The personal website, migrated from Jekyll to [Astro](https://astro.build) 7. Running it needs Node 22.23.4 or newer
(`.nvmrc` pins Node 24, so `nvm use` picks it).

```bash
nvm use            # switch to Node 24 if your shell isn't on it already
npm install        # once
npm run dev        # local preview at http://localhost:4321
npm run build      # static site in dist/ (what gets deployed)
npm run preview    # serve the built dist/ locally
```

## Where things live

| What | File |
| --- | --- |
| Name, tagline, nav menu | `src/site.ts` |
| Home page text | `src/pages/index.md` |
| Research page (papers, manuscripts, ZIPs, talks) | `src/data/research.ts` (add new entries at the top of the right list) |
| About, Blog, Contact pages | `src/pages/*.astro` |
| CV page (cards) | `src/data/cv.ts`; replace `public/assets/CV_VivekArte.pdf` to update the PDF, and add logos to `src/assets/logos/` |
| Header photo and background | `src/assets/images/` (resized and converted to WebP at build time) |
| Shared page layout | `src/layouts/Base.astro`, `src/components/` |
| Global styles and fonts | `src/styles/global.css`, `public/fonts/` |
| Keybase domain proof | `public/.well-known/keybase.txt` (keep it; Keybase checks it) |

Pages build to the same URLs as the old site (`/about.html`, `/contact.html`, …). Two pages have moved: `/publications.html` redirects to `/research.html`, and `/teaching.html` to the Teaching section of `/CV.html`. The PDFs keep their
`/assets/...` paths, so existing links keep working.

The npm scripts start Astro with the same Node that runs npm (`$npm_node_execpath`), rather than whichever `node`
comes first on the PATH. This guards against a stray `node` npm package in a parent folder (one in `~/node_modules`
used to put an old Node 22.16 ahead of the nvm one).

## Publishing

Pushing to the `main` branch on GitHub publishes the site. `.github/workflows/deploy.yml` builds it with Node 24
and deploys it to GitHub Pages, usually within a couple of minutes; progress shows under the repository's
**Actions** tab. There is nothing to upload by hand.

```bash
git add -A
git commit -m "Describe the change"
git push
```

Repository settings this relies on: **Settings → Pages → Source: GitHub Actions**, and **Custom domain:
vivekarte.in** with **Enforce HTTPS** on.

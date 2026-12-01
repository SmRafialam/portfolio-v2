# Portfolio v2 — S. M. Rafi Alam

3D interactive portfolio: spinning project gallery, scroll-driven arch with stats,
filterable work grid, YouTube showcase and three colour modes
(Midnight Blue, Emerald, Burgundy).

Pure HTML, CSS and JavaScript — no build step.

## Run on localhost

Needs [Node.js](https://nodejs.org) (LTS).

```bash
npm run dev
```

Then open http://localhost:3000

No Node? Open `index.html` in VS Code and use the **Live Server** extension.

## Deploy on Vercel

1. Go to https://vercel.com/new and import this repo.
2. Framework preset: **Other**. Leave build command and output directory empty.
3. Click **Deploy**. Every `git push` to `main` updates the live site.

## Edit content

All content lives in the `<script>` at the bottom of `index.html`:

| What | Variable |
|---|---|
| Stats in the arch section | `STATS` |
| Skills | `SKILLS` |
| Jobs | `JOBS` |
| Projects (image in `assets/`) | `PROJECTS` |
| YouTube videos and Shorts | `VIDS`, `SHORTS` |
| Certifications | `AWARDS` |

Colour modes are the `[data-mode=...]` blocks in the `<style>` section.

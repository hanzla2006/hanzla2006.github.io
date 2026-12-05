# Hanzla Hamid — Personal Research & Portfolio Site

Static GitHub Pages website for [hanzla2006.github.io](https://hanzla2006.github.io).

## Structure

- `index.html` — Main single-page research & engineering portfolio
- `styles.css` — Dark/light theme styles (`Space Grotesk`, `Inter`, `JetBrains Mono`)
- `script.js` — Theme toggle, domain filters, and one-click BibTeX / email copy
- `assets/Hanzla_Hamid_CV.pdf` — Curriculum Vitae PDF
- `.github/workflows/pages-deploy.yml` — Static GitHub Actions deployment workflow
- `.nojekyll` — Allows branch-based or Actions-based static deployment without Jekyll
- `404.html`, `robots.txt`, `sitemap.xml` — Static error page and SEO metadata

## Local Preview

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploying Updates

```bash
git push origin main
```

GitHub Actions automatically deploys the updated static files to `https://hanzla2006.github.io`. (The previous Chirpy starter template was preserved locally on the `archive-chirpy` branch.)

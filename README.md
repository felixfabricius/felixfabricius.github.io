# felixfabricius.github.io

Personal website, built with [Astro](https://astro.build) and deployed to GitHub Pages
automatically on every push to `main`.

## Editing content

| What | Where |
|---|---|
| Bio on the home page | `src/content/about.md` |
| Projects (one file each) | `src/content/projects/*.md` |
| Name, site description, social links, email | `src/config.ts` |
| Photo | `src/assets/photo.jpeg` (keep the file name) |
| CV | `public/cv.pdf` (keep the file name, so links stay stable) |
| MSc thesis | `public/msc-thesis.pdf` (keep the file name) |

### Adding a project

Copy an existing file in `src/content/projects/` and edit it:

```yaml
---
title: My project
order: 4                 # lower numbers appear first
meta:                    # short facts under the title, joined with " · "
  - Personal project
  - 2027
summary: One or two sentences, always visible.
links:                   # buttons; all open in a new tab
  - label: Write-up (Substack)
    href: https://...
citation: |              # optional BibTeX block
  @misc{...}
---

- **Bullet.** Everything below the frontmatter is hidden behind the
  "More: what I did and what I think" toggle.
```

Each project gets a link of the form `/projects/#<file-name>`, which opens and scrolls to
that project.

### Stable links

- `/msc-thesis` redirects to the thesis on the Projects page (set in `astro.config.mjs`).
  Use this one in your CV.
- `/msc-thesis.pdf` and `/cv.pdf` are the PDFs.

When you replace `msc-thesis.pdf`, check the `#page=N` links in
`src/content/projects/msc-thesis.md`. They use PDF page numbers, which are currently the
printed page number + 5.

## Running locally

```sh
npm install        # once
npm run dev        # live preview at http://localhost:4321
npm run build      # production build into dist/
```

## Deploying

Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
(One-time setting: repo → Settings → Pages → Source: **GitHub Actions**.)

## Later: custom domain

Add the domain under repo → Settings → Pages → Custom domain. Then add a `public/CNAME`
file containing the domain and change `site` in `astro.config.mjs`. Old `github.io` links
redirect automatically.

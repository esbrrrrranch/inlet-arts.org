# Project guidance

Read [README.md](README.md) before starting work. Keep it current when
development, image attribution, or deployment procedures change.

## Public repository

This repository is public. Treat every tracked file as public, including
`AGENTS.md`, `PROJECT.md`, drafts, and archived images. Files excluded from
the website remain visible on GitHub.

- Record decisions and their rationale in terms suitable for public readers.
  Keep private discussions, personal contact details, credentials, and
  confidential plans out of the repository.
- Before committing, review staged changes and image metadata for information
  or material that has not been cleared for public release.

## Editing the site

- Edit pages in `src/` and shared Nunjucks templates in `src/_includes/`.
  Update both menus through `src/_data/navigation.json`.
- Preserve existing `.html` URLs and the `/danceblast/` short link.
- Keep shared styles in `src/styles.css` and browser behavior in `src/script.js`.
- Give images descriptive, lowercase, hyphenated filenames. Record non-logo
  images in `src/_data/attribution.json`. Display confirmed credits alongside
  the images and use `null` for unknown photographers.
- Keep unused images in `archive/images/` outside the published site.

## Development and deployment

- Use pnpm with pinned dependencies and retain `pnpm-lock.yaml`.
- Run `pnpm dev` for live reload on port 8000. Eleventy generates `dist/`
  from `src/`. Edit only the source files.
- Run `pnpm format:check` and `pnpm test` before pushing. The tests build
  the site and check routes, links, images, and credits.
- Publish only `dist/` through `.github/workflows/deploy.yml`.
  Push only when explicitly asked.

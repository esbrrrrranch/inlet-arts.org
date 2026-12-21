# Inlet Arts

Eleventy builds [inlet-arts.org](https://inlet-arts.org) as static HTML, CSS, and JavaScript.

## Local development

Use Node.js 22.18 or newer and pnpm 12.4.1. From the repository root, run
`pnpm install --frozen-lockfile`, then `pnpm dev`. Open
[localhost:8000](http://localhost:8000) for automatic reloads as you edit.

- `pnpm build` generates the site in `dist/` and removes stale output.
- `pnpm test` builds the site and checks routes, links, images, and credits.
- `pnpm format` formats HTML, CSS, and JavaScript. Use `pnpm format:check` to check without writing.

## Editing the site

Edit the HTML files in `src/`. Each page starts with its description, layout,
and title. The source path determines the published URL. Keep the existing
`.html` links and the `/danceblast/` short link.

- `src/_includes/base.njk` defines the document. Shared navigation, footer,
  breadcrumbs, and program photos live alongside it.
- `src/_data/navigation.json` supplies both versions of the menu.
- `src/styles.css` defines the palette and typography. The site loads
  Cormorant Garamond and DM Sans from Google Fonts on interior pages.
  The homepage uses Warnock Pro when available, with Georgia as a fallback.
  For local previews, `pnpm dev` serves `src/fonts/warnock-pro-regular.otf`
  if present. The font file stays out of Git and the production build.
- `src/_data/gallery.json` groups the homepage photos by row. Keep the
  original pixel dimensions and update the grid proportions in `src/styles.css`
  when changing the composition.
- `src/script.js` handles menus, active links, and the video player.

## Images and credits

Put published images in `src/images/` with descriptive lowercase names and
hyphens. Add each non-logo path relative to that folder to
[attribution.json](src/_data/attribution.json). Use the photographer’s name
or `null` for an unknown credit. Reference confirmed names in the adjacent
caption, following the [master class example](src/_includes/master-class-photo.html).
Write alt text for the image in context.

The original captions identify Bret Doss and Rex Tranter. Embedded metadata
identifies Quinn Hallenbeck, Steve Korn, and Michael B. Maine. Matching
photos in the RISE repository’s `images/attribution.json` identify Louis
Kavouras and Hayley Meier. Unused files stay in `archive/images/`, outside
the build. Christopher Duggan photographed the archived Jacob’s Pillow duet.

## GitHub Pages

Before merging the migration, select **GitHub Actions** as the Pages source
in repository settings and verify the custom domain is `inlet-arts.org`.
The [deployment workflow](.github/workflows/deploy.yml) checks formatting,
builds and tests the site, and publishes only `dist/` from the default branch.

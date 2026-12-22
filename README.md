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

- `src/_includes/base.njk` defines the document, navigation, and footer.
  Use `page.njk` for an interior page with a shared content width and optional
  `heading` and `introduction`. Program pages get a breadcrumb automatically.
- `src/_data/navigation.json` orders both menus and the program listing.
  Each program key matches its page filename without the extension.
  Edit `src/_data/programs.json` for the shared label, date line, photo,
  summary, and action text. The `programBlock` macro in
  `src/_includes/program.njk` renders both summaries and detail introductions.
- Update the Dance Blast season, dates, schools, and registration URLs in
  `src/_data/sessions.json`. Omit `registration` to show “Registration coming soon”.
- `src/styles.css` defines the global palette, fonts, type scale, spacing,
  and rules in `:root`. Use `.split` for responsive columns, `.divided` for
  separated sections, and `.action` for links and buttons with the curved arrow.
  The site and typography preview load Source Serif 4 from Google Fonts,
  with Georgia as the fallback.
- `src/_data/gallery.json` groups the homepage photos by row. Keep the
  original pixel dimensions and update the grid proportions in `src/styles.css`
  when changing the composition.
- `src/script.js` handles menus, active links, the video player, the gallery,
  and the animated waves. The contact form opens a draft in the visitor’s
  email app. The visitor sends it there.

## Images and credits

Put published images in `src/images/` with descriptive lowercase names and
hyphens. Add each non-logo path relative to that folder to
[attribution.json](src/_data/attribution.json). Use the photographer’s name
or `null` for an unknown credit. Reference confirmed names in the adjacent
caption, using the [photo macro](src/_includes/program.njk) for program images.
Write alt text for the image in context.
To leave a credit off one home page gallery photo, set `hideCredit` on its
entry in [gallery.json](src/_data/gallery.json).

The original captions identify Bret Doss and Rex Tranter. Embedded metadata
identifies Quinn Hallenbeck, Steve Korn, and Michael B. Maine. Matching
photos in the RISE repository’s `images/attribution.json` identify Louis
Kavouras and Hayley Meier. Unused files stay in `archive/images/`, outside
the build. Christopher Duggan photographed the archived Jacob’s Pillow duet.

## GitHub Pages

GitHub Pages uses GitHub Actions for `inlet-arts.org`.
The [deployment workflow](.github/workflows/deploy.yml) checks formatting,
builds and tests the site, and publishes only `dist/` from the default branch.

Eleventy builds `src/404.html` as `dist/404.html`. Use root-relative paths
for assets and links because the browser retains the missing URL. Preview
the error page at [a missing URL](http://localhost:8000/missing/nested/page).

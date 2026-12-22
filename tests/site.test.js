import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const read = (file) => readFileSync("dist/" + file, "utf8");
const files = new Set(readdirSync("dist", { recursive: true }));
const pages = [
  "404",
  "about",
  "chopshop",
  "contact",
  "danceblast",
  "experience",
  "give",
  "index",
  "programs",
  "rise",
];

test("Public pages retain their URLs and shared layout", () => {
  for (const name of pages) {
    const html = read(name + ".html");
    for (const tag of ["title", "nav", "main", "h1", "footer"]) {
      assert.equal(
        html.match(new RegExp(`<${tag}\\b`, "g"))?.length,
        1,
        name + " " + tag,
      );
    }
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.doesNotMatch(html, /{{|{%/);
  }
  assert.equal(read("CNAME").trim(), "inlet-arts.org");
  assert.match(
    read("danceblast/index.html"),
    /url=\/programs\.html#dance-blast/,
  );
  assert.match(read("programs.html"), /id="dance-blast"/);
});

test("The GitHub Pages error page works at nested URLs", () => {
  const html = read("404.html");
  assert.match(html, /<meta name="robots" content="noindex"/);
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
  assert.match(main, /href="\/"/);
  assert.match(main, /href="\/programs\.html"/);
  for (const [, value] of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
    assert.match(value, /^(?:\/(?!\/)|#|https:\/\/)/, value);
  }
});

test("Menus, program summaries and detail pages share program data", () => {
  const data = (name) =>
    JSON.parse(readFileSync("src/_data/" + name + ".json", "utf8"));
  const programs = data("programs");
  const order = data("navigation").programs;
  assert.deepEqual([...order].sort(), Object.keys(programs).sort());
  const listing = read("programs.html");
  for (const slug of order) {
    const { label, tag } = programs[slug];
    const link = 'href="/' + slug + '.html"';
    const page = read(slug + ".html");
    assert.equal(read("index.html").split(link).length - 1, 2, slug);
    assert.ok(listing.includes(link + ">" + label + "</a>"), slug);
    assert.ok(page.includes("<h1>" + label + "</h1>"), slug);
    assert.ok(listing.includes(tag) && page.includes(tag), slug);
  }
});

test("Local links and assets resolve in the generated site", () => {
  const origin = "https://inlet-arts.org";
  for (const file of files) {
    if (!file.endsWith(".html")) continue;
    for (const [, value] of read(file).matchAll(/\s(?:src|href)="([^"]+)"/g)) {
      const url = new URL(value, origin + "/" + file);
      if (url.origin !== origin) continue;
      const target =
        decodeURIComponent(url.pathname.slice(1)) +
        (url.pathname.endsWith("/") ? "index.html" : "");
      assert.ok(files.has(target), file + " links to " + value);
      if (url.hash)
        assert.ok(
          read(target).includes('id="' + url.hash.slice(1) + '"'),
          value,
        );
    }
  }
});

test("Published photos have attribution records and display known credits", () => {
  const credits = JSON.parse(
    readFileSync("src/_data/attribution.json", "utf8"),
  );
  const photos = [...files]
    .filter((file) => /^images\/(?!logos\/).*\.(jpg|png|webp|avif)$/.test(file))
    .map((file) => file.slice(7));
  assert.deepEqual(photos.sort(), Object.keys(credits).sort());
  const gallery = JSON.parse(
    readFileSync("src/_data/gallery.json", "utf8"),
  ).flat();
  const documents = [...files]
    .filter((file) => file.endsWith(".html"))
    .map(read);
  for (const photo of photos) {
    const uses = documents.filter((html) => html.includes("/images/" + photo));
    assert.ok(uses.length, photo);
    if (credits[photo]) {
      // Gallery entries marked hideCredit are uncredited on the home page only.
      const hidden = gallery.some(
        (item) => item.file === photo && item.hideCredit,
      );
      for (const html of uses) {
        if (hidden && html === read("index.html")) continue;
        assert.ok(html.includes(credits[photo]), photo);
      }
    }
  }
});

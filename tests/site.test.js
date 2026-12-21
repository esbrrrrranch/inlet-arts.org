import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const read = (file) => readFileSync("dist/" + file, "utf8");
const files = new Set(readdirSync("dist", { recursive: true }));
const pages = [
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
    for (const tag of ["title", "nav", "main", "footer"]) {
      assert.equal(
        html.match(new RegExp(`<${tag}\\b`, "g"))?.length,
        1,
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
  const documents = [...files]
    .filter((file) => file.endsWith(".html"))
    .map(read);
  for (const photo of photos) {
    const uses = documents.filter((html) => html.includes("/images/" + photo));
    assert.ok(uses.length, photo);
    if (credits[photo]) {
      for (const html of uses) assert.ok(html.includes(credits[photo]), photo);
    }
  }
});

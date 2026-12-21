import { existsSync } from "node:fs";
import { readFile, readdir, unlink } from "node:fs/promises";
import path from "node:path";

export default (config) => {
  const font = "src/fonts/warnock-pro-regular.otf";
  const previewFont =
    process.env.ELEVENTY_RUN_MODE === "serve" && existsSync(font);
  config.addGlobalData("previewFont", previewFont);
  if (previewFont) {
    config.setServerOptions({
      onRequest: {
        "/fonts/warnock-pro-regular.otf": async () =>
          new Response(await readFile(font), {
            headers: { "Content-Type": "font/otf" },
          }),
      },
    });
  }

  const assets = ["CNAME", "images", "script.js", "styles.css"];
  for (const asset of assets) config.addPassthroughCopy("src/" + asset);

  config.setNunjucksEnvironmentOptions({
    autoescape: true,
    throwOnUndefined: true,
  });
  config.addGlobalData(
    "permalink",
    () =>
      ({ page }) =>
        path.relative("src", page.inputPath).split(path.sep).join("/"),
  );

  // Remove obsolete pages and assets after a successful full build.
  config.on(
    "eleventy.after",
    async ({ directories, incremental, outputMode, results }) => {
      if (
        incremental ||
        outputMode !== "fs" ||
        path.resolve(directories.output) !== path.resolve("dist")
      )
        return;
      const keep = new Set(
        results.map(({ outputPath }) => path.resolve(outputPath)),
      );
      for (const file of await readdir("src", { recursive: true })) {
        if (assets.includes(file.split(path.sep)[0]))
          keep.add(path.resolve("dist", file));
      }
      for (const entry of await readdir("dist", {
        recursive: true,
        withFileTypes: true,
      })) {
        const file = path.resolve(entry.parentPath, entry.name);
        if (entry.isFile() && !keep.has(file)) await unlink(file);
      }
    },
  );

  return {
    dir: { input: "src", output: "dist" },
    htmlTemplateEngine: "njk",
    templateFormats: ["html"],
  };
};

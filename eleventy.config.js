import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import { HtmlBasePlugin } from "@11ty/eleventy";

const site = JSON.parse(await readFile("site.config.json", "utf8"));
// "/" on calebcohoe.com; "/repo-name/" while previewing at username.github.io/repo-name/.
const prefix = (process.env.PATH_PREFIX || "/").replace(/\/?$/, "/");

// Self-hosted fonts, as on endoxa.blog: GFS Didot and Fira Sans, Latin and Greek subsets.
const FONTS = [
  { pkg: "@fontsource/gfs-didot", css: ["400.css"] },
  { pkg: "@fontsource/fira-sans", css: ["400.css", "400-italic.css", "500.css", "600.css"] },
];
const SUBSETS = /-(latin|latin-ext|greek|greek-ext)-\d{3}-(normal|italic)\.woff2$/;

export default async function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  // Files copied from the old WordPress site keep their old addresses, so links to them still work.
  eleventyConfig.addPassthroughCopy({ "src/wp-content": "wp-content" });

  eleventyConfig.on("eleventy.after", async ({ dir }) => {
    const out = path.join(dir.output, "assets/fonts");
    await mkdir(out, { recursive: true });
    let css = "";
    for (const { pkg, css: files } of FONTS) {
      const base = path.join("node_modules", pkg);
      for (const f of files) {
        const text = await readFile(path.join(base, f), "utf8");
        for (const block of text.split(/(?=\/\* )/)) {
          const m = block.match(/url\(\.\/files\/([^)]+\.woff2)\)/);
          if (!m || !SUBSETS.test(m[1])) continue;
          await copyFile(path.join(base, "files", m[1]), path.join(out, m[1]));
          css += block.replace(/src: [^;]+;/, `src: url(${prefix}assets/fonts/${m[1]}) format('woff2');`);
        }
      }
    }
    await writeFile(path.join(out, "fonts.css"), css);
  });

  // The email address is put together in the visitor's browser (assets/site.js),
  // so it never appears whole in the page source. Without JavaScript the text stays readable.
  eleventyConfig.addShortcode("email", (text, subject) => {
    const s = subject ? ` data-s="${subject}"` : "";
    const keep = text ? ` data-keep="1"` : "";
    const label = text || `${site.email.user} (at) ${site.email.domain}`;
    return `<a class="email" data-u="${site.email.user}" data-d="${site.email.domain}"${s}${keep}>${label}</a>`;
  });

  eleventyConfig.addFilter("startsWith", (s, p) => String(s || "").startsWith(p));
  eleventyConfig.addFilter("isExternal", (u) => /^https?:/.test(u));

  return {
    pathPrefix: prefix,
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}

import { readFileSync } from "node:fs";

const site = JSON.parse(readFileSync(new URL("../../site.config.json", import.meta.url), "utf8"));

export default {
  ...site,
  base: (process.env.PATH_PREFIX || "").replace(/\/$/, ""),
  year: new Date().getUTCFullYear(),
  nav: [
    { label: "Research", url: "/research/" },
    { label: "Teaching", url: "/teaching/" },
    { label: "Way of life", url: "/way-of-life/" },
    { label: "CV and talks", url: "/cv/" },
    { label: "Real Nous ↗", url: site.substack.url },
    { label: "endoxa ↗", url: site.links.endoxa },
  ],
};

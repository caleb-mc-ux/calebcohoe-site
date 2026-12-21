// One-time copy of files from the old WordPress site (ccohoe.com) into this repository.
// PDFs keep their old addresses under /wp-content/uploads/, so existing links to them keep working.
// Run from the Actions tab ("Import files from ccohoe.com") while the old site is still online.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const OLD = "https://www.ccohoe.com/wp-content/uploads/";
const CDN = "https://i0.wp.com/www.ccohoe.com/wp-content/uploads/";
const FILES = [
  // PDFs, at their old paths
  { from: OLD + "2024/12/COHOE-CV-DEC24-public.pdf", to: "src/wp-content/uploads/2024/12/COHOE-CV-DEC24-public.pdf", type: "pdf" },
  { from: OLD + "2010/08/ccohoe-ancient-sample-syllabi-oct17.pdf", to: "src/wp-content/uploads/2010/08/ccohoe-ancient-sample-syllabi-oct17.pdf", type: "pdf" },
  { from: OLD + "2019/11/ccohoe-teaching-statement-ancient-nov19.pdf", to: "src/wp-content/uploads/2019/11/ccohoe-teaching-statement-ancient-nov19.pdf", type: "pdf" },
  // Portrait and workshop photos, resized by WordPress's image service
  { from: CDN + "2024/12/Caleb1.jpg?w=880&ssl=1", to: "src/assets/img/caleb-cohoe.jpg", type: "image" },
  ...[
    ["2025/04/IMG_2405-scaled.jpg", "IMG_2405.jpg"],
    ["2025/04/IMG_2411-scaled.jpg", "IMG_2411.jpg"],
    ["2025/02/IMG_8048-scaled.jpg", "IMG_8048.jpg"],
    ["2018/05/IMG_2367.jpg", "IMG_2367.jpg"],
    ["2018/05/IMG_2361.jpg", "IMG_2361.jpg"],
    ["2018/05/IMG_2359.jpg", "IMG_2359.jpg"],
  ].map(([src, name]) => ({ from: CDN + src + "?w=1280&ssl=1", to: "src/assets/img/frap/" + name, type: "image" })),
];

let failed = 0;
for (const f of FILES) {
  const res = await fetch(f.from, { redirect: "follow" });
  const ct = res.headers.get("content-type") || "";
  if (!res.ok || !ct.includes(f.type === "pdf" ? "pdf" : "image")) {
    console.error(`FAILED ${f.from}: ${res.status} ${ct}`);
    failed++;
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(path.dirname(f.to), { recursive: true });
  await writeFile(f.to, buf);
  console.log(`saved ${f.to} (${Math.round(buf.length / 1024)} KB)`);
}
if (failed) process.exitCode = 1;

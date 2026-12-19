import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { page } from "./page.mjs";
import zh from "./locales/zh.mjs";
import en from "./locales/en.mjs";

const root = new URL("../", import.meta.url);
const site = "https://" + readFileSync(new URL("CNAME", root), "utf8").trim() + "/";

// Fail before writing either page if a translation or a project is missing.
function checkKeys(a, b, path = "copy") {
  if (typeof a !== typeof b) throw new Error("Mismatched translation: " + path);
  if (typeof a !== "object") return;
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    checkKeys(a[key], b[key], path + "." + key);
  }
}

checkKeys(zh, en);
const pages = [
  ["index.html", page(zh, "zh-Hant", site)],
  ["en/index.html", page(en, "en", site)]
];

mkdirSync(new URL("en/", root), { recursive: true });
for (const [file, html] of pages) {
  writeFileSync(new URL(file, root), html.replace(/[ \t]+$/gm, ""));
}

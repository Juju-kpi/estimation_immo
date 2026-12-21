// Vérifie qu'aucune page générée n'affiche de tiret cadratin (—) ou demi-cadratin (–),
// ni de trait d'union utilisé comme fourchette entre deux nombres (« 2023-2024 »).
// À lancer après `next build` : node scripts/check-dashes.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = ".next/server/app";
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) files.push(p);
  }
})(ROOT);

const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;|&#160;/g, " ");
let found = 0;
for (const f of files) {
  const html = readFileSync(f, "utf8");
  const head = (html.match(/<title>(.*?)<\/title>/) || [, ""])[1] + " " + [...html.matchAll(/<meta (?:name|property)="(?:description|og:title|og:description)" content="([^"]*)"/g)].map((m) => m[1]).join(" ");
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
  // Les numéros d'articles et de textes de loi (« article 815-3 », « loi n° 70-9 ») sont des références officielles : on les ignore
  const text = decode(head + " " + body).replace(/articles? \d+(?:-\d+)+/gi, "article").replace(/\b(?:n°|no\.)\s?\d+(?:-\d+)+/gi, "n°");
  const hits = [...text.matchAll(/.{0,30}(?:[–—]|(?<![\w/.:-])\d{1,4}-\d{1,4}(?![\w/])).{0,30}/g)].map((m) => m[0].trim());
  if (hits.length) {
    found += hits.length;
    console.log(`${f.replace(ROOT, "")}\n  ${hits.slice(0, 5).join("\n  ")}`);
  }
}
console.log(found ? `\n${found} tiret(s) trouvé(s) dans ${files.length} pages.` : `Aucun tiret dans ${files.length} pages.`);
process.exit(found ? 1 : 0);

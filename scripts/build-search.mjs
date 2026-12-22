/*
 * Write the companion's search index into out/pagefind/, after `next build`. One entry for each record of
 * src/lib/records.ts. It stops the build if a record leads to a page or a part of a page that does not exist, or shows
 * words its page does not have. Pagefind runs here, at build time, and asks the network for nothing.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import * as pagefind from "pagefind";
import { records } from "../src/lib/records.ts";

const fail = (why) => {
  console.error(`FAIL  search index: ${why}`);
  process.exit(1);
};
const safe = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const bare = (s) => s.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&#x27;|&quot;|&amp;/g, " ").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

const { index, errors } = await pagefind.createIndex({ forceLanguage: "en" });
if (!index) fail(errors.join("; "));
const list = records();
for (const r of list) {
  if (!r.his) {
    const [where, part] = r.url.split("#");
    const html = await readFile(path.join("out", where, "index.html"), "utf8").catch(() => fail(`${r.url} has no page`));
    if (part && !html.includes(`id="${part}"`)) fail(`${where} has no part called #${part}`);
    if (part && !bare(html).includes(bare(r.title))) fail(`${r.url} does not say: ${r.title}`);
  }
  const { errors: wrong } = await index.addHTMLFile({
    url: r.url,
    content: `<!doctype html><html lang="en"><body><main data-pagefind-body><span data-pagefind-meta="id" data-pagefind-ignore>${r.id}</span><h1>${safe(r.title)}</h1><p>${safe(r.text)} ${safe(r.also)}</p></main></body></html>`,
  });
  if (wrong.length) fail(wrong.join("; "));
}
let bytes = 0;
let kept = 0;
for (const f of (await index.getFiles()).files) {
  if (/ui|component|highlight|playground/.test(path.basename(f.path))) continue; // ready-made screens the site does not use
  const to = path.join("out", "pagefind", f.path);
  await mkdir(path.dirname(to), { recursive: true });
  await writeFile(to, f.content);
  bytes += f.content.length;
  kept++;
}
await pagefind.close();
console.log(`ok    search index: ${list.length} records, ${kept} files, ${Math.round(bytes / 1024)} KB`);

/* The Give page and window: what their one data file may hold, and that both draw from it. His video: a link, never a player. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { give } from "../src/data/give.ts";
import { site } from "../src/data/site.ts";

const read = (f: string) => readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8");

test("a way to give is a page, with where it was found and the day it was read", () => {
  for (const way of give.ways) {
    assert.equal(new URL(way.href).protocol, "https:");
    for (const words of [way.name, way.where, way.read, way.open]) assert.notEqual(words.trim(), "");
  }
});

test("the kept place is plain, and never an ask", () => {
  assert.match(give.kept, /No way to give is published yet/);
  assert.doesNotMatch(`${give.kept} ${give.funding} ${give.foot}`, /soon|please/i);
  assert.match(give.foot, /takes no payment and holds nothing/);
});

test("the page and the window show the same thing, and nothing in them could take anything", () => {
  const files = ["components/GiveWindow.tsx", "app/give/page.tsx", "components/GiveWays.tsx"].map(read);
  assert.match(files[0], /<GiveWays /);
  assert.match(files[1], /<GiveWays /);
  assert.match(files[0], /href=\{give\.path\}/);
  for (const file of files) assert.doesNotMatch(file, /<(form|input|iframe|script)\b|\bfetch\(/);
});

test("his video is a link to YouTube with a picture from this site, and no player", () => {
  assert.equal(new URL(site.video.href).host, "www.youtube.com");
  assert.match(site.video.still.src, /^\/[^/]/);
  assert.doesNotMatch(read("app/page.tsx"), /<(iframe|video|embed)\b/);
});

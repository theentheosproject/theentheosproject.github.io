/*
 * Search, all of it in the browser. Two finders, joined: a plain lookup over the records, ready at once, and Pagefind
 * over the index the build wrote (it knows word forms and small slips). If Pagefind's files do not load, the lookup
 * carries on alone. Neither asks any other site for anything.
 */
import { plain } from "./guard.ts";
import { records, type Found } from "./records.ts";

const COMMON = new Set("a about am an and any are as at be but by can do does for from he her his how i in is it me my of on or she so that the their there this to was we what when where which who why will with you your".split(" "));
const words = (text: string) => plain(text).match(/[\p{L}\p{N}]+/gu) ?? [];
const root = (w: string) => (w.length > 4 ? w.replace(/(ing|ies|es|ed|s)$/, "") : w.replace(/s$/, ""));

const list = records().map((r) => ({ r, title: words(r.title).map(root), body: words(`${r.text} ${r.also}`).map(root) }));

/** The plain lookup. A question's own small words are let go, unless they are all it has. */
export function lookUp(query: string): Found[] {
  const all = words(query);
  const asked = all.filter((w) => !COMMON.has(w));
  const want = (asked.length ? asked : all).map(root).filter(Boolean);
  if (!want.length) return [];
  const hit = (have: string[], w: string) => have.some((h) => h === w || (w.length > 1 && h.startsWith(w)));
  return list
    .map(({ r, title, body }) => {
      const found = want.filter((w) => hit(title, w) || hit(body, w));
      return { r, share: found.length / want.length, score: want.reduce((s, w) => s + (hit(title, w) ? 3 : hit(body, w) ? 1 : 0), 0) };
    })
    .filter((x) => x.share >= 0.5)
    .sort((a, b) => b.share - a.share || b.score - a.score)
    .map((x) => x.r);
}

interface Pagefind {
  init(): Promise<void>;
  search(q: string): Promise<{ results: { data(): Promise<{ meta?: Record<string, string> }> }[] }>;
}
let loading: Promise<Pagefind | null> | null = null;

/** Fetched once, from this site, when someone first reaches for the box. */
export function warmUp(): Promise<Pagefind | null> {
  const where = "/pagefind/pagefind.js";
  loading ??= import(/* webpackIgnore: true */ /* turbopackIgnore: true */ where)
    .then(async (p: Pagefind) => {
      await p.init();
      return p;
    })
    .catch(() => null);
  return loading;
}

export async function search(query: string): Promise<Found[]> {
  const first = lookUp(query);
  if (query.trim().length < 3) return first;
  const p = await warmUp();
  if (!p) return first;
  try {
    const { results } = await p.search(query);
    const ids = await Promise.all(results.slice(0, 8).map(async (x) => (await x.data()).meta?.id));
    const more = ids.map((id) => list.find((x) => x.r.id === id)?.r).filter((r): r is Found => !!r && !first.includes(r));
    return [...first, ...more];
  } catch {
    return first;
  }
}

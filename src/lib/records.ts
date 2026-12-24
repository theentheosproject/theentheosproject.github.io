/*
 * Everything the companion can find: each question, each page of this site, and each of his pages this site points to.
 * The build's index (scripts/build-search.mjs) and the page's own lookup read this one list. Nothing of his site is
 * indexed: his pages are found by the few words this site uses to point at them.
 */
import { give } from "../data/give.ts";
import { questions, questionsText } from "../data/questions.ts";
import { site } from "../data/site.ts";

export interface Found {
  id: string;
  title: string;
  text: string;
  url: string;
  /** True when the link leaves this site for his. */
  his: boolean;
  /** Words that find it and are not shown. */
  also: string;
}

export function records(): Found[] {
  const out: Found[] = [
    { id: "front", title: "The front page", text: site.front.lead, url: "/", his: false, also: "home door start front" },
    { id: "questions", title: questionsText.title, text: questionsText.lead, url: questionsText.path, his: false, also: "faq ask answers help" },
    { id: "bgd", title: site.bgd.label, text: site.bgd.lead, url: site.bgd.path, his: false, also: "by god's design collective umbrella" },
    { id: "replay", title: "Play it again", text: "The moving pictures from this home’s GitHub page, each with a button.", url: "/replay/", his: false, also: "banner constellation mark animation video" },
    { id: "give", title: give.title, text: give.ways.length ? give.lead : give.kept, url: give.path, his: false, also: "donate donation gift support fund money" },
    { id: "video", title: site.video.title, text: site.video.channel, url: "/#video", his: false, also: "video youtube watch new" },
  ];
  for (const group of questions)
    for (const q of group.items)
      out.push({ id: `q-${q.id}`, title: q.ask, text: q.quote ? `${q.say} “${q.quote.words}”` : q.say, url: `${questionsText.path}#${q.id}`, his: false, also: `${group.title} ${(q.links ?? []).map((l) => l.label).join(" ")}` });
  const seen = new Set<string>();
  for (const door of [...site.doors, ...site.bgd.doors]) {
    if (seen.has(door.href)) continue;
    seen.add(door.href);
    out.push({ id: `his-${door.href.split("/").pop()}`, title: door.label, text: door.note, url: door.href, his: true, also: "his site theentheosproject.com david wade pope" });
  }
  return out;
}

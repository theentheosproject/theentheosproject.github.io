/*
 * The companion in the corner: a concept of how a helper could meet people on this site.
 *
 * There is no model behind it, and nothing it is given leaves the page. It finds things on this site, gives the fixed
 * replies below, and shows the 988 line at once when someone sounds as if they are in trouble (src/lib/guard.ts).
 * It is "the helper", a concept, and nothing more. It says nothing about any helper the founder may have or plan: nothing
 * about one may be added here, inferred or made up (the founder's request, through Christopher, Dec 22, 2026).
 */
const HIS = "https://theentheosproject.com";

export interface FixedReply {
  ask: string;
  /** This home's words. His own are inside “ ”, exactly as his page has them. */
  say: string;
  links: { label: string; href: string }[];
}

export const helper = {
  title: "The helper",
  tag: "a concept",
  what: "This is only a concept of how a helper could meet people on this site. It does not speak for The Entheos Project or its founder.",
  today: "For now, it finds things on this site.",

  open: "Open the helper, a concept",
  minimise: "Minimize",
  label: "Find something here",
  placeholder: "Type a word or a question",
  clear: "Clear",
  or: "Or start with one of these",
  back: "Something else",
  here: "On this site",
  his: "On his own site",
  nothing: "Nothing here matches that. His own site may.",
  nothingLink: { label: "Go to his site", href: `${HIS}/` },
  privacy: "No model is behind this. Nothing you type leaves this page.",
  said: { found: "{n} found.", one: "1 found.", none: "Nothing found." },

  /** Shown above everything else, while the person is still typing. */
  crisis: { danger: "If someone is in danger right now, call 911.", notHere: "This page cannot help in a crisis. These people can, at any hour." },
  struggling: "I am struggling",

  replies: [
    { ask: "What is this?", say: "A small search of this site, and a few fixed replies. Nobody is reading what you type.", links: [{ label: "Questions about this home", href: "/questions/#this-home" }] },
    { ask: "Who is he?", say: "David Wade Pope is the founder of The Entheos Project. His own page says the rest.", links: [{ label: "About, on his site", href: `${HIS}/about` }] },
    {
      ask: "What is BGD?",
      say: "“BGD Collective carries the social half.” That is from his page on where the work stands.",
      links: [
        { label: "Where he writes about BGD", href: "/by-gods-design/" },
        { label: "Where the work stands, on his site", href: `${HIS}/status` },
      ],
    },
    { ask: "Can I read the books?", say: "Not yet. “Nothing is for sale here yet.”", links: [{ label: "The books, on his site", href: `${HIS}/books` }] },
  ] satisfies FixedReply[],
};

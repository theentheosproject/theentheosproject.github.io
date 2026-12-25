/*
 * The questions page. The first group is about this home. The rest is about his work, and each answer there only points to
 * his own page, or quotes a few of his words exactly (`quote`, set in the serif) with the page they came from.
 * Never answer for him. The rules for words are in AGENTS.md.
 */
const HIS = "https://theentheosproject.com";

export interface Question {
  id: string;
  ask: string;
  /** This home's words. */
  say: string;
  /** His words, exactly as his page has them. */
  quote?: { words: string; label: string; href: string };
  links?: { label: string; href: string }[];
}

export const questions: { id: string; title: string; items: Question[] }[] = [
  {
    id: "first",
    title: "First",
    items: [
      {
        id: "struggling",
        ask: "I am struggling, or someone I love is.",
        say: "In the US, call or text 988 now. If someone is in danger, call 911. He has a page for this moment.",
        links: [{ label: "His page for anyone who is struggling", href: `${HIS}/start` }],
      },
    ],
  },
  {
    id: "his-work",
    title: "About his work",
    items: [
      {
        id: "what-is-it",
        ask: "What is The Entheos Project?",
        say: "His front page says it exists",
        quote: { words: "for the person every system touches and no system holds.", label: "theentheosproject.com", href: `${HIS}/` },
      },
      { id: "who-is-he", ask: "Who is David Wade Pope?", say: "The founder of The Entheos Project. His own page says the rest.", links: [{ label: "About, on his site", href: `${HIS}/about` }] },
      {
        id: "what-is-bgd",
        ask: "What is BGD?",
        say: "His status page places it:",
        quote: { words: "BGD Collective carries the social half.", label: "theentheosproject.com/status", href: `${HIS}/status` },
        links: [{ label: "Where he writes about BGD", href: "/by-gods-design/" }],
      },
      {
        id: "books",
        ask: "Can I read the books?",
        say: "Not yet. There are three, called By God’s Design. His page says:",
        quote: { words: "Being prepared for publication. Nothing is for sale here yet.", label: "theentheosproject.com/books", href: `${HIS}/books` },
      },
      { id: "how-far-along", ask: "How far along is the work?", say: "He keeps one page that says so, part by part.", links: [{ label: "Where the work stands, on his site", href: `${HIS}/status` }] },
      {
        id: "care",
        ask: "Does his site offer care?",
        say: "No, and neither does this one. Nothing here is medical advice. His page says:",
        quote: { words: "This site offers no medical care, counseling or crisis service.", label: "theentheosproject.com/questions", href: `${HIS}/questions` },
      },
      { id: "harder", ask: "Where are the harder questions?", say: "About faith, recovery and medicine, he answers in his own words.", links: [{ label: "Questions people ask, on his site", href: `${HIS}/questions` }] },
    ],
  },
  {
    id: "this-home",
    title: "About this home",
    items: [
      {
        id: "who-made-this",
        ask: "Who made this?",
        say: "A friend, Christopher (drasticstatic on GitHub). Nothing here speaks for The Entheos Project.",
        links: [{ label: "drasticstatic on GitHub", href: "https://github.com/drasticstatic" }],
      },
      { id: "is-this-his-site", ask: "Is this The Entheos Project’s own site?", say: "No. This is a doorway beside it.", links: [{ label: "His own site", href: `${HIS}/` }] },
      { id: "write-to-him", ask: "Can I write to him here?", say: "No. There is a form on his own site.", links: [{ label: "About, on his site", href: `${HIS}/about` }] },
      {
        id: "the-mark",
        ask: "Does his mark here mean this home is connected?",
        say: "No. Here it only shows whose work these pages point to. His site gives it a meaning of its own:",
        quote: { words: "An organization that connects to the work would carry it under the standard.", label: "theentheosproject.com/questions", href: `${HIS}/questions` },
      },
      { id: "the-companion", ask: "What is the small door in the corner?", say: "A concept of how a helper could meet people here. Today it only finds things on this site. No model is behind it, and nothing you type leaves this page." },
      {
        id: "privacy",
        ask: "What does this site keep about me?",
        say: "No cookies, no analytics, and nothing you type leaves the page. Your own browser remembers one thing: whether the small door in the corner is open. The cookie at the foot of the page is a drawing: it shows that one thing, and has a button that asks this site not to remember. GitHub serves these pages and keeps its own records.",
      },
      { id: "take-it-down", ask: "Can any of this be changed or taken down?", say: "Yes. One word from him changes any page, or takes it all down." },
    ],
  },
];

export const questionsText = {
  path: "/questions/",
  label: "Questions",
  title: "Questions",
  lead: "Short answers. Where a question is about his work, the answer is his.",
  from: "His words, from",
};

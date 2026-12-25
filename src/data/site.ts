/*
 * Every word and every setting of this site lives in this file.
 * To change what the site says, change the text between the quote marks and save.
 *
 * The rules for words are in AGENTS.md. In short: only his own published pages are
 * a source, his words are quoted exactly with their page, no medical claim, and
 * nothing here speaks for The Entheos Project.
 */

const HIS = "https://theentheosproject.com";

export interface Door {
  /** The name of his page. */
  label: string;
  href: string;
  /** What the page is. Words inside “ ” are his, copied exactly. */
  note: string;
}

export const site = {
  /** His project's name, as his own site writes it. */
  name: "The Entheos Project",
  organisation: "theentheosproject",
  address: "https://theentheosproject.github.io/",
  language: "en-US",

  /** false = search engines are asked not to list the site. It changes only on his word. */
  indexable: false,

  /** The day his pages were read for every quotation and note below. */
  read: "December 22, 2026",

  /** The colour family, harbor. The whole site is drawn from these six values. */
  tone: {
    primary: "#0f6b96",
    deep: "#0b2a3a",
    mid: "#0c4f70",
    tint: "#e8f4fa",
    onDark: "#7cc4e6",
    onDarkSoft: "#c2e4f5",
  },

  /** The first line of every page. It stays first. */
  crisis: {
    line: "In the US, call or text 988.",
    call: "Call 988",
    text: "Text 988",
    page: { label: "His page for anyone who is struggling", href: `${HIS}/start` },
  },

  /** Said on every page. */
  friend: {
    before: "Set up by a friend, Christopher (",
    name: "drasticstatic",
    href: "https://github.com/drasticstatic",
    after: " on GitHub). Nothing here speaks for The Entheos Project.",
  },

  front: {
    title: "The Entheos Project",
    lead: "The work of David Wade Pope lives on his own site. This page is a door to it.",
    quote: "Keep the walls. Build the doors.",
    quoteFrom: { label: "theentheosproject.com/work", href: `${HIS}/work` },
    door: { label: "Go to his site", address: "theentheosproject.com", href: `${HIS}/` },
    roomsTitle: "On his own site",
  },

  /** His own video, as a still picture that links to YouTube. No player: nothing loads from YouTube until someone goes there. */
  video: {
    sectionTitle: "His new video",
    title: "Intentions of the Work",
    href: "https://www.youtube.com/watch?v=osaw_XGLUq8",
    open: "Watch it on YouTube",
    channel: "On his own channel, David Wade Pope. The link was read on December 24, 2026.",
    off: "One word from him and it comes off this page.",
    /** From YouTube, once: see PROVENANCE.md. All rights are his. */
    still: { src: "/intentions-of-the-work.jpg", width: 1280, height: 720 },
  },

  doors: [
    { label: "About", href: `${HIS}/about`, note: "Who he is, on his own page." },
    { label: "Where the work stands", href: `${HIS}/status`, note: "“What is written, what is built, what is being stood up.”" },
    { label: "The books", href: `${HIS}/books`, note: "By God’s Design, three books. “Nothing is for sale here yet.”" },
    { label: "Foundations", href: `${HIS}/foundations`, note: "His teachings, one page each." },
  ] satisfies Door[],

  bgd: {
    path: "/by-gods-design/",
    label: "BGD, on his own pages",
    title: "BGD, on his own pages",
    lead: "This page holds no writing about BGD. It lists where he writes about it.",
    umbrella: "The Entheos Project is the umbrella.",
    half: "BGD Collective carries the social half.",
    quoteFrom: { label: "theentheosproject.com/status", href: `${HIS}/status` },
    doors: [
      { label: "The books", href: `${HIS}/books`, note: "By God’s Design: “Archaeology of the Soul”, “The Answer Is Not the Person” and “The Entheos Project”. “Being prepared for publication.”" },
      { label: "The Refuge", href: `${HIS}/refuge`, note: "His page. “Being stood up now.”" },
      { label: "Breaking the Cycle", href: `${HIS}/cycle`, note: "His page. “Being stood up now.”" },
      { label: "Operation Hands & Feet", href: `${HIS}/serve`, note: "His page about serving." },
      { label: "Listen", href: `${HIS}/listen`, note: "His recordings." },
      { label: "Questions people ask", href: `${HIS}/questions`, note: "His answers, and the words he uses." },
    ] satisfies Door[],
    back: "Back to the front door",
  },

  notFound: {
    title: "Nobody is lost here.",
    line: "There is no page at this address. The door back is open.",
    door: { label: "Back to the front door", note: "theentheosproject.github.io" },
    others: "Or go straight to:",
  },

  foot: {
    notAdvice: "Nothing on this page is medical advice.",
    readOn: "His pages were read on",
    links: [
      { label: "This home on GitHub", href: "https://github.com/theentheosproject" },
      { label: "Play the pictures again", href: "/replay/" },
      { label: "The record of what was done here", href: "https://theentheosproject.github.io/changelog-astro-public/" },
    ],
  },

  /** The bar that stays at the foot of the window. 988 is first there too. */
  bar: {
    label: "Always at hand",
    links: [
      { label: "Call 988", href: "tel:988" },
      { label: "Front door", href: "/" },
      { label: "Give", href: "/give/" },
      { label: "The record", href: "https://theentheosproject.github.io/changelog-astro-public/" },
      { label: "On GitHub", href: "https://github.com/theentheosproject" },
    ],
  },

  /** The rooms of this site, in the bar. */
  nav: { label: "Rooms", front: "Front door", bgd: "BGD" },

  ui: { skip: "Skip to the page" },
};

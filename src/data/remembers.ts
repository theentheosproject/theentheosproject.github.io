/*
 * What this site remembers: the one list of everything this site keeps on a visitor's device, and every word on the card
 * that the cookie at the foot of the page opens. It is one thing, whether the small door in the corner is open
 * (src/components/Companion.tsx), or, once a visitor asks the site not to remember, that answer in its place.
 *
 * The cookie is public/cookie/cookie.js and src/styles/cookie.css, copied unchanged from my-template patterns/the-cookie.
 * Before this site keeps anything else, the name goes here first; python3 -I scripts/check-remembers.py . must print ok.
 */
export const remembers = {
  prefix: "theentheosproject-",
  address: "theentheosproject.github.io",

  items: [
    {
      key: "theentheosproject-companion",
      name: "The small door in the corner",
      text: "Whether you left it open or minimized, so the next page opens the same way.",
      shown: true,
    },
  ],

  answer: {
    key: "theentheosproject-remember",
    name: "Your answer",
    text: "Kept only if you ask this site not to remember: the one word “no”. While it is there, the site keeps nothing else.",
    shown: true,
  },

  /* Another set of pages at this same address shares its storage (read from its own repository on December 24, 2026). */
  beside: [
    {
      title: "Kept by the record",
      lead: "The record of what was done here is a separate set of pages at this same address, so what it keeps sits in the same storage.",
      items: [
        { key: "theentheosproject-record", name: "How those pages look", text: "The light, the motion and the size of the words, once you choose them there, and that you have seen its welcome.", shown: false },
        { key: "theentheosproject-record:visits", name: "The last visit there", text: "When those pages were last opened on this device, so they can show what is new since.", shown: false },
        { key: "theentheosproject-record:remember", name: "The answer given there", text: "Kept only if you ask those pages not to remember.", shown: true },
      ],
      caveat: "The button here also clears what the record has kept. The record may keep its own again when you next use it, unless you ask it not to, there.",
    },
  ],

  /* The only file here that touches the browser's storage. */
  writers: {
    "src/components/Companion.tsx": "reads and keeps whether the small door is open, and only when keeping is allowed",
  },

  /* Every file a page needs comes from this address: the typefaces are files in this repository. */
  loadsFrom: [],

  words: {
    label: "What this site remembers",
    title: "What this site remembers",
    lead: "What this site keeps is kept on this device, in this browser's own storage, under the names below. There is nothing else.",
    sent: "Nothing is sent anywhere. Every file a page needs, the typefaces too, comes from this address: there are no trackers and no cookies, and nothing you type leaves the page. The cookie at the foot of the page is a drawing.",
    close: "Close",
  },
};

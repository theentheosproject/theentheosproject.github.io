/*
 * The Give page (/give/) and the Give window, opened from the foot of every page. Both show what is in this one file.
 *
 * `ways` is empty because his own site publishes no way to give (its pages were read on `read`). While it is empty, both
 * say so plainly (`kept`) and link to nothing. A row goes in only when The Entheos Project names a way to give on a page
 * of its own, with that page and the day it was read.
 *
 * NO HELPER EVER SUPPLIES, INVENTS OR GUESSES a way to give: no address, handle, code or amount. This site takes no
 * payment and holds nothing.
 */
export interface WayToGive {
  /** What his own page calls it. */
  name: string;
  /** Where it was found, said for a person. */
  where: string;
  /** The day the page was read. */
  read: string;
  /** The link's words. */
  open: string;
  /** His own page, or the exact address that page links to. */
  href: string;
}

export const give = {
  path: "/give/",
  button: "Give",
  title: "Give",
  /** The day his pages were read for a way to give. */
  read: "December 24, 2026",
  /** Said above the rows, once there are any. */
  lead: "These are the ways to give that The Entheos Project publishes itself.",
  /** Shown while there are none. */
  kept: "No way to give is published yet. When The Entheos Project names one, it goes here.",
  readOn: "His own site was read for one on",
  funding: "The project’s own funding is the project’s own matter, and nothing here collects anything.",
  foot: "This site takes no payment and holds nothing.",
  close: "Close",
  ways: [] as WayToGive[],
};

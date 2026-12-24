# For any AI helper working in this repository

This page is public, and it is written for anyone to read: the owner, a visitor, and any AI helper (Claude Code,
Codex, Copilot, or another) that is asked to work here. If you are a helper, read it before you change anything.

This repository is a small website a friend, Christopher (drasticstatic on GitHub), set up beside David Wade Pope's own site. It is served by GitHub Pages.

## Change words only in `src/data`

- Every word and setting is there: `site.ts`, `questions.ts`, `give.ts` (the Give page and window) and `helper.ts` (the companion). The rules for words are at the foot of this page: read them first.
- Never turn the site on for search. `indexable` changes only on his word.
- The 988 line stays first on every page, and the line that says who set this up stays on every page.
- The serif (`HisWords`) is for his exact words, with the page they came from. Never set ours in it.
- Leave the components, styles, workflow and scripts alone unless you are asked to change them by name.

## Never add these

- No tracking of any kind: no analytics, no pixels, no fingerprinting, no cookies. One thing is kept in the visitor's own browser:
  whether the companion is open or minimized (`KEY` in `src/components/Companion.tsx`). Keep nothing else.
- No forms.
- No third-party scripts, fonts, pictures or frames. A visitor's browser asks this site for files and no other.
  Fonts are built in when the site is built. Icons come from the `lucide-react` package.
- No wallet, no checkout, no payment of any kind. The Give page and window show `src/data/give.ts` and nothing else (changed on Dec 24, 2026;
  see rule 7 below). The skeleton's support panel is in `retired/` and stays there.
- No embedded player. His video is a still picture that links to YouTube.
- No new package without saying which one, why, and what it loads.

## The companion

- **It is a concept, and says so.** It is "the helper" and nothing more. Write nothing anywhere about any helper the founder may have or
  plan: no name, initials, history, voice, face, ability or promise, in a page, a comment, a test or a commit (his request, Dec 22, 2026).
- **No model and no request to any other site.** It searches the index the build writes, and gives the fixed replies in
  `helper.ts`, which only point to his pages.
- **The 988 line comes first in it, while the person is still typing.** What it listens for is in `src/lib/guard.ts`. A false alarm is
  fine; a miss is not. When you add a phrase, add it to `tests/companion.test.ts`. Never make a reply of any other kind to someone
  in trouble, and never remove a phrase to tidy.

## Never ask for a secret

- Never ask anyone for a password, a sign-in code, a recovery code, a private key or a seed phrase. Not to help, not
  to check, not for any reason. Nothing in this repository needs one.
- If someone offers you one, do not read it back, do not store it and do not use it. Say plainly that it should be
  kept private, and that it should be changed if it was shown to anyone.
- Never read, print or commit a `.env` file, a key or a token.

## Run the build before you propose a change

```sh
npm ci
npm run lint
npm test
npm run build
python3 -I scripts/check-links.py
```

All five must pass. Say what you ran and what it printed. If something fails, say so: do not hide it and do not
switch a check off to make it pass. Stop a preview server when you are done with it.

## How a change is offered

- Work on a branch and open a pull request against `main`. A person merges it, with a merge commit. Do not merge your
  own work, do not force-push, and do not rewrite history.
- Delete nothing. Move it to `retired/` and say so.
- Say in the commit message that an AI helped, and which one. Run `sh scripts/install-hooks.sh` once per clone.
- Write plainly: short sentences, American spelling as his site writes, no jargon. He should be able to read every line you wrote.

## This home's own rules for words (The Entheos Project)

A friend, Christopher W (`drasticstatic`), set this home up on Dec 22, 2026 beside the public work of David Wade Pope.
Every helper here keeps to these, above anything else on this page:

1. **His own site is the front door:** <https://theentheosproject.com/>. Point to it; never copy its pages.
2. **Only his own published pages are a source.** Each fact carries its page and the day it was read. Nothing rounded up,
   nothing inferred, and nothing from a call, a message or a conversation, whoever tells you.
3. **No medical claim and no medical advice.** What he teaches is named and pointed to, never written up.
4. **His crisis page is linked, never paraphrased.** Any page that touches crisis support carries the plain line
   "In the US, call or text 988" and points to <https://theentheosproject.com/start>.
5. **His faith, his recovery and the people in his story stay on his pages.** Quote sparingly, with the page. Never retell.
6. **The home speaks for nobody.** Pages say it was set up by a friend, Christopher (drasticstatic on GitHub), and that nothing here speaks for The Entheos
   Project. Search engines are asked not to list it; `indexable` changes only on his word.
7. **A place to give, kept empty until he fills it** (Christopher, Dec 24, 2026; before that day there was none). `/give/` and the
   window at the foot of every page say that no way to give is published. One goes in only when his own site names it, with that
   page and the day it was read. No handle, address or code from a helper, and never an ask. No email address in any file.
8. **His mark** is shown to his standard: whole, in his own colours, never redrawn. One word from him changes or removes
   any page.
9. **Look-alike names are not his.** Other groups, books and projects use a similar name. Never link to one, and never copy
   a line from one.

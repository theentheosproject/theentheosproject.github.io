<!-- readme-standard: 2026-11-02 -->
<div align="center">

<img src="assets/banner.svg" width="100%" alt="theentheosproject.github.io: an arch of thirteen stones in harbor lights from both sides inward until its keystone is reached.">

# theentheosproject.github.io

*A friend's doorway to his own site, theentheosproject.com.*

[![Site](https://img.shields.io/badge/Site-theentheosproject.github.io-0f6b96?style=flat-square)](https://theentheosproject.github.io/)
![Search](https://img.shields.io/badge/Search_engines-asked_not_to_list_it-0b2a3a?style=flat-square)
![Set up](https://img.shields.io/badge/Set_up-2026--12--22-0c4f70?style=flat-square)
![For](https://img.shields.io/badge/For-The_Entheos_Project-64748b?style=flat-square)

<img src="assets/icons/map-pin.svg" width="16" height="16" alt=""> **You are here:** theentheosproject › `theentheosproject.github.io` · public · `main` is the working branch

</div>

**Set up by a friend, Christopher ([drasticstatic](https://github.com/drasticstatic) on GitHub).** Nothing here speaks for The Entheos Project.

## <img src="assets/icons/compass.svg" width="24" height="24" alt=""> TL;DR

1. <img src="assets/icons/sprout.svg" width="16" height="16" alt=""> **What this is.** A small website. The front page puts 988 first, then one large door to [theentheosproject.com](https://theentheosproject.com/). The second lists his own pages about BGD. The front page also links to his new video on YouTube. [Give](https://theentheosproject.github.io/give/) is a kept place: no way to give is published yet. [Questions](https://theentheosproject.github.io/questions/) gives short answers that lead to his pages, and one page plays the pictures from the GitHub page again.
2. <img src="assets/icons/users-round.svg" width="16" height="16" alt=""> **Who it is for.** Anyone who looks for The Entheos Project on GitHub. His own site is the place to go.
3. <img src="assets/icons/footprints.svg" width="16" height="16" alt=""> **Do this first.** Go to [his site](https://theentheosproject.com/). If you are struggling: in the US, call or text 988. [His page](https://theentheosproject.com/start).

## <img src="assets/icons/door-open.svg" width="24" height="24" alt=""> The small door in the corner

A concept of how a helper could meet people here; it does not speak for The Entheos Project or its founder. Today it finds things on this site as you type and gives a few fixed replies that point to his pages.
There is no model behind it. If what someone types sounds like trouble, the 988 line comes up at once, above everything else.
Every word it says is in [`src/data/helper.ts`](./src/data/helper.ts).

## <img src="assets/icons/pencil-line.svg" width="24" height="24" alt=""> Change the words

Every word, link and colour is in [`src/data/`](./src/data): `site.ts` for the pages, `questions.ts` for the questions, `give.ts` for the Give page and window, `helper.ts` for the companion. Press the pencil on GitHub, change the
words between the quote marks, and commit. Before you do, read the rules in [`AGENTS.md`](./AGENTS.md): only his own
published pages are a source, his words are quoted exactly with their page, and no page makes a medical claim.

| Setting | Today | What it does |
| --- | --- | --- |
| `indexable` | `false` | search engines are asked not to list the site. It becomes `true` only on his word |
| `tone` | harbor | the six colours everything is mixed from, for light and dark |
| `read` | December 22, 2026 | the day his pages were read. Change it when they are read again |

## <img src="assets/icons/eye.svg" width="24" height="24" alt=""> See it live

Every change to `main` starts a build. Open the [Actions](../../actions) tab to watch it. It takes about two minutes.

- **A green tick** means the change is live at [theentheosproject.github.io](https://theentheosproject.github.io/). If the old page still shows, refresh it.
- **A red cross** means the build stopped, usually over a missing quote mark or comma. Nothing breaks: the site that was live stays exactly as it was until a change builds cleanly.

## <img src="assets/icons/history.svg" width="24" height="24" alt=""> Undo a change

Nothing is ever lost. GitHub keeps every version of every file.

That cuts both ways. While this repository is public, anyone can read those earlier versions, and anyone can copy the repository. Words, a picture or an address that were published and then undone stay readable in the history, and making the repository private later does not take back copies already made. So put up only what is fine to stay public.

1. Open the file and press **History** at the top right.
2. Open the version from before the change, and copy the old words.
3. Go back to the file, press the pencil, put the old words back, and commit.

A helper with the repository on a computer can do the same with `git revert <commit>`. That adds a new change that undoes the old one, and erases nothing.

## <img src="assets/icons/key-round.svg" width="24" height="24" alt=""> Who keeps it, and how it comes down

Christopher W ([@drasticstatic](https://github.com/drasticstatic)) set it up and looks after it, with his helpers Alfred
(Claude Code) and Littlebird. An owner's seat is kept for David Wade Pope. One word from him changes any page, or takes it
all down: **Settings › Pages › Unpublish site** takes it off the web, and an owner can delete the repository or the whole
organisation from its settings. Words that were public once can stay in copies other people made.

## <img src="assets/icons/shield-check.svg" width="24" height="24" alt=""> What it never does

- No sign-in, cookies, analytics or trackers. It takes no payment and holds nothing: the Give page and window are an empty place until he names a way to give.
- Nothing typed into the small door in the corner leaves the page. One thing is remembered, in the visitor's own browser: whether it is open or minimized. The cookie at the foot of every page (a drawing) shows it, from `src/data/remembers.ts`, with one button that asks the site not to remember; `python3 -I scripts/check-remembers.py .` checks the list.
- A visitor's browser asks this site for its files and no other site for anything.
- It holds no copy of his writing, only short quotations with their page.

## <img src="assets/icons/layers.svg" width="24" height="24" alt=""> How it is built

Next.js 16, React 19, Tailwind 4 and TypeScript, written out as plain files and served by GitHub Pages.

```sh
npm ci                              # install, exactly as package-lock.json says
npm run lint
npm test                            # who is heard as being in trouble, and what is found
npm run build                       # writes the site to out/, and the companion's index to out/pagefind/
python3 -I scripts/check-links.py   # every link and file in out/ resolves; nothing loads from elsewhere
```

| Path | What it holds |
| --- | --- |
| [`src/data/`](./src/data) | every word and setting |
| [`src/lib/`](./src/lib) | what the companion listens for (`guard.ts`), what it can find (`records.ts`) and how (`search.ts`) |
| [`src/app/`](./src/app) | the pages: `/`, `/questions/`, `/by-gods-design/`, `/replay/` (written by `my-template`'s `make-replay.py`: run it again, never edit it) and the page for a wrong address |
| [`src/components/`](./src/components) | the 988 line, the header, his words, the list of doors, the footer |
| [`src/fonts/`](./src/fonts) | the two typefaces, their licences and where they came from. The serif is used for his words and nothing else |
| [`retired/`](./retired) | the parts of the skeleton this home does not use, kept as text and never built |

## <img src="assets/icons/git-pull-request.svg" width="24" height="24" alt=""> Suggest a change

Noticed something? Open an [issue](../../issues) or a pull request against `main`. Christopher reads them, he decides what stays, and a person with the role merges with a merge commit, never a squash. Not on GitHub? Tell Christopher in your own words. Commit subjects start with one gitmoji ([GITMOJI.md](https://github.com/drasticstatic/my-template/blob/main/GITMOJI.md)); run `sh scripts/install-hooks.sh` once per clone.

<sub>The front door follows the living [README standard](https://github.com/drasticstatic/my-template/blob/main/README-STANDARD.md). No licence has been chosen for this repository. His name, his words and his mark (the tab icon, `public/icon.svg`, and the turning picture on `/replay/`) are his. This home's own door icon is kept in `retired/icon-door.svg`. The typefaces keep their own licence. Icons: Lucide (ISC). Kept by the drasticstatic lab.</sub>

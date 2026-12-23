# Rebuild the portfolio in Next.js

## Context

The live site is a 2021 single page with old projects, an old city and a Firebase contact form. `docs/PortfolioPRD.md` describes its replacement: six hand-drawn pages, all fed by one content file, so a new job, city, trip or hobby is a small text edit. You want to start clean on a `rebuild` branch and review it in small steps, with nothing pushed until you ask.

**Decisions made**
- Next.js static export
- `README.md` is kept, because it is your GitHub profile page. It was updated at the end to match the new site
- Design comes from your drafts (below)

## Current deployment (to be saved in `docs/deployment.md` before deleting)

| Item | Finding |
| --- | --- |
| Host | GitHub Pages, from this public repo |
| How | GitHub's built-in "pages build and deployment" run on every push to `main`. No workflow file in the repo |
| Address | https://aiswaryyaa.github.io/aiswaryyaa/ (a subpath, not the domain root) |
| Custom domain | None found: no `CNAME` in the files or in git history, and the address above answers without redirecting. Nothing to carry over |
| Last deploy | Commit `b6d3136`, 23 Dec 2026 |
| Outside service | Contact form writes to Firebase project `contact-form-15355`. The new site has no form |

The exact Pages setting (branch and folder) is only visible in the repo's Settings > Pages; I couldn't read it because `gh` isn't installed. Please check it before launch.

The old code stays on `main` and in git history. The live site doesn't change while we work on `rebuild`.

## Design sources

1. **Current web page draft** ("Aiswarya Pradeep", artifact `1f61a014…`): wins wherever the two differ. It is newer and has the real photo, trips, CV link and drawings.
2. **"Aiswarya Pradeep Portfolio"** (artifact `aed57983…`), Scrapbook page, `project/Scrap.dc.html`: reference for the phone, tablet and dark layouts. Its "First design" page is not used.

Reuse from them: colours for both themes, the SVG drawings and icons, paper-plane cursor, wording, and `me.jpg`. The code is rewritten, not pasted.

## Approach

- **Stack:** current stable Next.js (App Router), TypeScript, plain CSS. `output: 'export'`, `trailingSlash: true`, and `basePath: '/aiswaryyaa'` set in one place so a personal domain is easy later.
- **Node:** not installed on this Mac. Install the LTS version with Homebrew.
- **Content:** one commented file, `content/site.yaml`, holding profile, work, journey, trips, hobbies and links. Each list starts with a short note and an example to copy. YAML can be edited directly on GitHub.
- **Checks and rules:** `lib/content/` has one entry point, `getSite()`, which gives pages ready-to-show data. Inside are two parts:
  - `rules.ts`: checks the data with Zod, drops `hidden` items and works out everything derived (role line, date ranges, stop numbers, "here now", current city, pass colours, which pages exist). It never reads files or imports React or Next.js, so tests can run it on plain data.
  - `index.ts`: reads `site.yaml` and passes it to the rules.
- **Mistakes:** the build fails with a message saying which item is wrong, why, and how to fix it.
- **Pages:** `/`, `/journey/`, `/work/`, `/beyond-code/`, `/travel-stories/`, `/say-hello/`. All text is in the HTML; browser JavaScript is only needed for the theme button, the current-page mark and redirects.
- **Fonts:** Caveat, Courier Prime and Atkinson Hyperlegible, served from the site itself through `next/font`, so visitors' browsers don't contact Google. The five Noto greeting fonts are cut down to the letters the greetings use and stored in the repo; a changed greeting falls back to the device's font until they are cut again. Target: under 200 KB of fonts on Home.
- **Text:** 18 px body, lines no longer than 65 characters, headings balanced so no word is left alone on a line.
- **Photo:** the main image on Home, so it is saved as WebP at the sizes shown, has fixed dimensions and loads first. Next.js doesn't resize images in a static export, so a small script does it.

Main files: `next.config.ts`, `app/layout.tsx`, `app/globals.css`, `app/<page>/page.tsx`, `components/`, `lib/content/`, `content/site.yaml`.

## Reusable code

- **One source for each thing:** content in `site.yaml`, rules in `lib/content/`, colours, spacing and type sizes as CSS variables in `globals.css`. Pages only arrange components; they hold no content or rules.
- **Shared components**, used by every page that needs them:

| Component | Used by |
| --- | --- |
| `Header` (includes the skip link and theme button) | Every page, through the layout |
| `PageIntro` (title and line below) | The five inner pages |
| `NextLink` (hides itself if the next page is gone) | Journey, Work, Beyond code, Travel stories |
| `Polaroid` | Home photo, Beyond code |
| `card` style (a style only, as it holds no logic) | Work, Say hello |
| `Drawing` (one named set of SVGs, with the default) | Home, Beyond code, Travel stories |
| `ContentLink` (looks up a link by name, shows nothing if removed) | Work, Beyond code, Travel stories, Say hello |

- **One page list** drives the header, Home drawings and "next" links, so a page is added or removed in one place.
- **Reuse what is real:** a component is shared when a second place needs it, not in case one might. `BoardingPass` and `RouteStop` stay specific to their pages.

## Test-driven development

Every change from step 2 onwards starts with its tests:

1. **Red:** write tests for the new behaviour, run them, and see them fail for the expected reason.
2. **Green:** write the least code that makes them pass.
3. **Tidy:** remove duplication and improve names while the tests stay green.

A bug fix starts the same way, with a test that shows the bug.

| What changes | Test | Command |
| --- | --- | --- |
| Content rules | Plain data in, expected result out | `npm test` |
| Components and pages | What a visitor sees and can do, using made-up content, so editing `site.yaml` never breaks a test | `npm test` |
| Layout, contrast, links, keyboard, themes | The built site in real Chrome | `npm run check` |

- The header and Home were built before this rule, so their tests were added afterwards. Because those tests never failed first, each was checked by breaking the code on purpose in a copy.
- Tests describe behaviour, not styling or internal structure. How a page looks is reviewed from screenshots.
- A step is committed only when both commands pass, and its review note lists the tests added.

## Where links open

| Link | Opens in | Why |
| --- | --- | --- |
| Another site: CV, GitHub, LinkedIn, Instagram, Behance | New tab | Visitors keep their place on the portfolio |
| The site's own pages: menu, drawings, "next" links | Same tab | The back button keeps working, as people expect |
| Email | The mail app | There is no page to open |

- **What the plugins say:** `ux-heuristics` is the only one that covers this. It counts a new tab as a problem when people expect the same tab. So each link that opens one shows a small icon, and tells screen readers "(opens in a new tab)".
- **One place:** `SmartLink` applies this from the address, so nothing needs setting per link. `ContentLink`, which shows the CV, GitHub and Instagram links, the Behance polaroid and the contact cards all use it.

## Plugins for decisions

The plugins enabled in `.claude/settings.json` guide decisions at the points below. Each step's review note says which skills were used and what they changed. If their advice conflicts, the order is: your instructions, the PRD, the drafts, then the skill.

| When | Skills | Decision |
| --- | --- | --- |
| Before step 1 (plan reviewed) | `software-design-philosophy`, `clean-architecture` | Component boundaries, and keeping content rules separate from pages |
| Before step 1 (plan reviewed) | `frontend-design`, `web-typography` | Turning the drafts into shared colours, type and spacing |
| Each page, before building (`ux-heuristics` also used on this plan) | `refactoring-ui`, `ux-heuristics` | Hierarchy, spacing and ease of use |
| Step 1 | `microinteractions` | Theme button, hover and page transition |
| Steps 1 and 6 | `storybrand-messaging`, `cro-methodology` | Whether a recruiter finds the role and contact details quickly. Wording changes are suggested to you, not made |
| Each step, before commit | `clean-code`, `refactoring-patterns`, then `code-review` | Naming, duplication and bugs |
| Steps 1 and 7 (plan reviewed) | `high-perf-browser` | The PRD's 2.5 second target |
| Step 7 | `technical-documentation` | Review of `CLAUDE.md` |

The sales, strategy, team and most product plugins are for running a business, so they are not used unless a question comes up that they fit.

### What the skills changed in this plan

| Skill | Change |
| --- | --- |
| `software-design-philosophy` | Skip link and theme button folded into `Header`; content has one entry point, `getSite()` |
| `clean-architecture` | Content rules kept free of files, React and Next.js |
| `ux-heuristics` | Name shown in the header at every width; theme button says what it will do ("Switch to dark theme"); error messages say how to fix the problem |
| `ux-heuristics`, `frontend-design` | Only things you can click move on hover |
| `web-typography` | Font size budget, cut-down greeting fonts, line length limit |
| `high-perf-browser` | Photo handling above; speed measured from step 1, not only at the end |

**Phone header, changed after launch:** the six-link menu took up 214px at the top of every page. On phones the drawings on Home are now the menu, and the other pages show a home icon beside the theme button. Tablets and computers keep the full menu.

**Two of these differ from your draft:** it hides your name in the header on wide screens, and it lifts polaroids and boarding passes on hover even though most of them don't open anything.

**Advice not taken:** `web-typography` suggests at most two typefaces and `frontend-design` is wary of typewriter labels, but the PRD asks for handwriting, typewriter and a readable body font. `ux-heuristics` looks for a search box, which six short pages don't need.

## Steps

**Approving this plan approves only the "Plan review" step below.** Everything after it waits until you have reviewed `plan.md` and told me to go on.

**Plan review (first, then stop)**
- Create the `rebuild` branch from `main` and save this plan as `plan.md` in the repo root, uncommitted.
- Stop. Nothing is installed, deleted or built. You review or edit `plan.md`; I apply your changes and commit it once you approve it.

After that, one commit per step. **I stop after each step from 1 onwards so you can review it.**

**0. Prepare** (two commits, no stop)
- Write and commit `docs/deployment.md`.
- Delete `index.html`, `style.css`, `script.js` and `images/`; commit. Keep `.git`, `docs/`, `.claude/`, `CLAUDE.md`, `README.md` and `plan.md`.

**1. Header and Home (first visible prototype)**
- Project setup, `.gitignore`, both themes, header, skip link, theme button, page transition.
- Home: photo and greeting first, five smaller drawings below. The role line comes from Work, the city from the last Journey stop.
- `site.yaml` with profile, work, journey and links data, because Home needs them.
- The other five pages exist as simple titled placeholders, so no link is dead.

**2. Journey:** numbered dotted route, highlighted "here now" stop, "Next stop?" at the end. "Now in…" is worked out from the list.

**3. Work:** companies and projects, newest first, with CV and GitHub links. Includes the between-jobs line.

**4. Beyond code:** polaroids, with a default drawing for hobbies without a picture. Hobbies choose from the site's drawings; own photos come with trip photos in release 2.

**5. Travel stories:** the six boarding passes, colours in turn, with a default drawing. Trip photos, dates and memories are release 2 in the PRD, so not included.

**6. Say hello:** contact cards from the links list. Build fails if no contact method is left.

**7. Launch readiness**
- Empty Trips or Hobbies lists remove that page from the header, Home and "next" links. Old links to it go Home; old trip links go to Travel stories.
- GitHub Actions workflow that checks, builds and deploys from `main` only. A failed build leaves the live site as it was.
- Review `CLAUDE.md`, which was rewritten in step 1 with the project setup and is kept up to date in every step.

## Verification

At every step:
- `npm run build` passes; view the exported site at `http://localhost:3000/aiswaryyaa/`
- Screenshots in Chrome at 320, 390, 834 and 1440 px, light and dark, compared with the drafts; no sideways scrolling
- From step 1: main content within 2.5 seconds in Lighthouse's mobile test, no layout jumps, and page and font sizes noted
- Keyboard use, visible focus, reduced motion and 200% text; automated accessibility check (axe)

Automated tests, written before the code they cover (see Test-driven development). For `lib/content/rules.ts` they include: add, hide and delete a company, city, trip and hobby; between jobs; repeated city; missing required field; empty lists.

At step 7: try the PRD's growth case (5 companies, 15 stops, 30 trips, 15 hobbies) with temporary data that is not committed.

## Status

Steps 0 to 7 are built and committed on `rebuild`. Measured on this Mac on 23 December 2026: Home's main content in 1.7 seconds (simulated mobile), 110 KB of fonts, and the growth case passes `npm run check`.

## Launch, later and only when you ask

The full steps are in `docs/deployment.md`.

1. Push `rebuild` and open a pull request.
2. **Before merging**, set Settings > Pages > Source to "GitHub Actions". Otherwise GitHub would publish the raw repo instead of the built site.
3. Merge, then check the live address.

Yours to check before launch:
- The CV opens in a private window and shows no phone number or home address.
- The old Firebase database still accepts whatever its rules allow, even after the form is gone. Save any messages you want, then lock or delete it.

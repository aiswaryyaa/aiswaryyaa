# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Aiswarya's personal portfolio: six hand-drawn pages built with Next.js and exported as plain files. `docs/PortfolioPRD.md` says what it must do, `plan.md` holds the steps and decisions, and `docs/deployment.md` covers hosting.

The repo is named after its owner's GitHub username, so it has two public faces:

- `README.md` is the GitHub **profile page**, not project documentation. Don't add setup or developer notes to it.
- The site is served by GitHub Pages at https://aiswaryyaa.github.io/aiswaryyaa/, under a subpath. `basePath` in `next.config.ts` handles this for `next/link` and imported images. A path typed by hand, such as `<img src="/me.webp">`, will break.

## Setup

On a Mac, with [Homebrew](https://brew.sh) and Google Chrome (used by `npm run check`) already installed:

```sh
brew install node@24   # Node.js 24 LTS, which includes npm
npm install            # everything listed below
npm run dev            # then open http://localhost:3000/aiswaryyaa/
```

When you install or remove anything, update this section in the same commit.

| Package | Why it is here |
| --- | --- |
| `next`, `react`, `react-dom` | The site itself |
| `yaml` | Reads `content/site.yaml` |
| `zod` | Checks the content |
| `typescript`, `@types/*` | Type checking, which runs as part of the build |
| `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/dom` | Tests for the content rules, components and pages |
| `sharp` | Resizes photos |
| `playwright-core`, `@axe-core/playwright` | Drive the installed Chrome and check accessibility in `npm run check` |

Lighthouse, for measuring speed, is not a dependency: run it with `npx lighthouse <address>`.

## Commands

```sh
npm test                               # content rules, components and pages
npx vitest                             # the same, rerun on every save
npx vitest run -t "between jobs"       # one test, by name
npm run build                          # type check, check the content, export to out/
npm run check                          # check out/ in Chrome; build first
npm run check -- some/folder           # the same, and save screenshots there
npm run photos                         # resize photos/originals into photos/
```

The build downloads the three Google fonts, so it needs a network connection.

## Tests come first

Follow test-driven development, as set out in `plan.md`: write a failing test, make it pass, then tidy. Bug fixes start with a test that shows the bug.

- Tests sit next to the code they cover, such as `components/Header.test.tsx`.
- Use the made-up content in `tests/content.ts`, not `site.yaml`, so that editing the site never breaks a test. The one exception checks that `site.yaml` is valid.
- Test what a visitor sees or can do, by role and name, not class names or structure.
- Before committing, `npm test` and `npm run check` must both pass.

## Publishing

`.github/workflows/deploy.yml` tests every pull request, and publishes the site when `main` changes. If a step fails, the live site stays as it was. See `docs/deployment.md`.

The address `/aiswaryyaa` is set in two places that must match: `basePath` in `next.config.ts` and `base` in `scripts/check-site.mjs`.

## Architecture

**Content flows one way:** `content/site.yaml` → `lib/content/index.ts` (reads the file) → `lib/content/rules.ts` (checks it and works out everything derived) → pages, through `getSite()`.

- Text that changes over time belongs in `site.yaml`. Anything that can be worked out from it, such as the role line or current city, belongs in `rules.ts`, not in a page.
- `rules.ts` must not read files or import React or Next.js, so tests can run it on plain objects.
- Unknown fields are errors, so a new field needs adding to the schema. Error messages are for the site's owner: name the item and say how to fix it.
- `getSite()` reads files, so only server components can call it.
- Links are looked up by id with `<ContentLink id="cv" />`, which shows nothing if the link was removed. A new id needs adding to `linkIds` in `rules.ts`.
- Links to other sites open in a new tab and say so, with an icon and hidden text. The site's own pages and email links don't. `SmartLink` works this out from the address, so use it (or `ContentLink`, which is built on it) for every link that isn't to one of the site's own pages.
- A new drawing needs its art in `components/Drawing.tsx`. For hobbies and trips, also add its name to `drawingNames` in `rules.ts` and to the comment in `site.yaml`.

**Pages:** `lib/pages.ts` is the one list of pages. The header, the drawings on Home and the "next" links are made from it.

- `shownPages()` leaves out Beyond code or Travel stories while its list is empty. Use it, not `pages`, for anything visitors see.
- On phones (760px and under) the drawings on Home are the menu. The header has no menu on Home, and only a home icon on the other pages. `npm run check` covers this.
- The file of an empty page is still exported, and sends visitors Home. The "not found" page sends any address under `/travel-stories/` to Travel stories.

**Styling:** plain CSS in `app/globals.css`, with shared values as variables at the top. Dark theme changes only those variables, through `data-theme` on `<html>`, which the script in `lib/theme.ts` sets before the first paint. Drawings and polaroids keep their paper colours in both themes.

**Hover movement** is only for things that can be clicked, and all motion sits inside the `prefers-reduced-motion: no-preference` block.

**Greeting fonts:** the files in `app/fonts/` hold only the letters in the current greetings. If a greeting changes, download them again from Google Fonts with `&text=` set to the new word, or it will show in the device's own font.

**Photos:** put the full-size photo in `photos/originals/`, run `npm run photos`, and import the WebP copies. The repo is public and the originals are in it, so remove location details from a photo before committing it.

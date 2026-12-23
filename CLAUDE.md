# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A single-page personal portfolio in plain HTML, CSS and JavaScript. There is no build step, package manager, linter or test suite.

The repo is named after its owner's GitHub username, so it has two public faces:

- `README.md` is the GitHub **profile page**, not project documentation. Don't add setup or developer notes to it.
- `index.html` is the portfolio site, served by GitHub Pages at https://aiswaryyaa.github.io/aiswaryyaa/. The site lives under a subpath, so keep asset URLs relative (`images/...`, not `/images/...`).

The two describe the owner separately (role, skills, social links), so a change to one may need the same change in the other.

## Running locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Fonts, icons and Firebase load from CDNs, so the page needs a network connection to render and work fully.

## Architecture

**Contact form (`script.js`)**: the form writes directly from the browser to the `messages` node of a Firebase Realtime Database; there is no backend.

- `script.js` uses the global `firebase` object (v8 namespaced API) from the CDN script at the bottom of `index.html`. That script must load before `script.js`, and v9+ modular syntax won't work without changing the import.
- There is no separate dev database: submitting the form locally writes to the live one.
- The Firebase config in `script.js` is a client-side identifier, public by design. Access control depends on the database's security rules, which are not in this repo.
- The "Thanks" alert shows on every submit without waiting for the write, so it doesn't prove the message was saved.

**Styling (`style.css`)**

- Each page block is a translucent card made with the `border` class (it sets the card's width, background and radius, not a CSS border). Sections use `class="section border"` with an inner `.content` wrapper.
- Bare element selectors (`a`, `i`, `p`, `input`, `h2::before`) carry much of the styling, so new markup inherits margins, hover effects and the `❱` heading prefix.
- The main responsive breakpoint is 700px, with further overrides at 320px. `.alert`, `.bor` and a `min-width: 700px` rule come after the media queries at the end of the file.

**Projects**: each project is a hand-written `.project-tile` in `index.html`. Tiles use `row-reverse`, so the image comes first in the markup but appears on the right on wide screens. The first tile also has `first-proj`, which reduces its top margin.

**Icons**: Font Awesome loads through a kit script tied to an account (`kit.fontawesome.com`), not from local files.

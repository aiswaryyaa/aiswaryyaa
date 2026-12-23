# Deployment notes

How the 2021 site was deployed, recorded on 23 December 2026 before its files were removed from the `rebuild` branch.

| Item | Finding |
| --- | --- |
| Host | GitHub Pages, from this public repo |
| How | GitHub's built-in "pages build and deployment" run on every push to `main`. The repo has no workflow file |
| Address | https://aiswaryyaa.github.io/aiswaryyaa/ (a subpath, not the domain root) |
| Custom domain | None found: no `CNAME` file now or in git history, and the address above answers without redirecting |
| Last deploy | Commit `b6d3136`, 23 December 2026 |
| Outside service | The contact form wrote to the Firebase project `contact-form-15355` |

Not checked: the branch and folder chosen in the repo's Settings > Pages, which only the owner can see.

## Getting the old site back

Its files are still on `main`, and in git history at commit `b6d3136`:

```sh
git checkout b6d3136 -- index.html style.css script.js images
```

## Before the new site goes live

1. In Settings > Pages, set Source to "GitHub Actions" **before** merging into `main`. Otherwise GitHub publishes the raw repo instead of the built site.
2. The old Firebase database still accepts whatever its rules allow. Save any messages worth keeping, then lock or delete it.

# Deployment

How the portfolio gets online, for whoever maintains it. For setup and code, see `CLAUDE.md`.

## How publishing works

The site is on GitHub Pages at https://aiswaryyaa.github.io/aiswaryyaa/. When `main` changes, the workflow in `.github/workflows/deploy.yml` runs the tests, builds the site, checks it in Chrome and publishes it. If any step fails, the live site stays as it was, and the **Actions** tab on GitHub shows the reason.

## Launch the new site

Do these steps in order:

1. In the old Firebase project `contact-form-15355`, save any messages worth keeping, then lock or delete the database. It accepts whatever its rules allow, even without the old form.
2. Open the CV link in a private browser window. Confirm that it opens, and shows no phone number or home address.
3. Push the `rebuild` branch and open a pull request into `main`. Wait for the **test** job to pass.
4. On GitHub, go to **Settings** > **Pages** and note the current branch and folder, in case you need them to go back. Then set **Source** to **GitHub Actions**. The old site stays online. If you skip this step, GitHub publishes the raw repo instead of the built site.
5. Merge the pull request. In the **Actions** tab, wait for **Test and publish** to finish.
6. Open the site and confirm that all six pages work.

## Update the content

1. On GitHub, open `content/site.yaml` and select the pencil icon.
2. Make the change, following the notes in the file, and commit it to `main`.
3. In the **Actions** tab, confirm that **Test and publish** passes. If it fails, the message in the build step names the item to fix.

To undo a change, open the file's history on GitHub and copy the old text back.

## Move to a personal domain

1. In `next.config.ts`, remove the `basePath` line. In `scripts/check-site.mjs`, set `base` to an empty string.
2. In **Settings** > **Pages**, enter the domain under **Custom domain** and follow GitHub's steps for its DNS records.

## The 2021 site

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

### Get the old site back

Its files are in git history at commit `b6d3136`:

```sh
git checkout b6d3136 -- index.html style.css script.js images
```

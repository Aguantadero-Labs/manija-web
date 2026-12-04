# manija-web

The website of [Manija](https://github.com/Aguantadero-Labs/manija), the macOS
terminal and agent manager, at [manija.sh](https://manija.sh/). It also holds
the screenshots and films the app's README shows, which load from here.

| Path | What it is |
| --- | --- |
| `site/` | the website: plain HTML, one stylesheet and a small script, no build step. Only this folder is published. |
| `site/img/` | the screenshots, films, theme windows, logo and link preview |
| `scripts/social-card.html` | makes `site/img/social.png`, the link preview's picture |
| `.github/workflows/pages.yml` | publishes `site/` to GitHub Pages on a push to `main` that changes it |
| [docs/pictures.md](docs/pictures.md) | how the screenshots and films are taken, sized and checked |
| [docs/gaps.md](docs/gaps.md) | what the website is known not to do, and the decisions behind it |

The site was part of the app's repository until 2026-12-04; its history came
with it.

## Working on it

Open `site/index.html` in a browser, or serve the folder:
`python3 -m http.server -d site 8000`. Look at a change from 320 pixels wide
up, in both color schemes: nothing may scroll sideways.

The site repeats some of what the app's docs say: the list of agents, what
each gets, the install steps and the requirements. The app's
[agent-support.md](https://github.com/Aguantadero-Labs/manija/blob/main/docs/agent-support.md)
and [installing.md](https://github.com/Aguantadero-Labs/manija/blob/main/docs/installing.md)
are the ones to trust.

The download buttons and the release lookup in `site/script.js` decide where
people get the app from. A change to them is reviewed as the app's release
files are, in the app's
[releasing.md](https://github.com/Aguantadero-Labs/manija/blob/main/docs/releasing.md#reviewing-pull-requests).

## Publishing

A push to `main` that touches `site/` publishes it. Until the repository is on
GitHub, these are left to do, once:

1. Create `Aguantadero-Labs/manija-web` on GitHub and push `main` to it.
2. In `Aguantadero-Labs/manija`, Settings > Pages: remove the custom domain
   `manija.sh` (a domain belongs to one repository at a time), and unpublish
   the site there.
3. In `Aguantadero-Labs/manija-web`, Settings > Pages: set Source to "GitHub
   Actions" and the custom domain to `manija.sh`, with HTTPS enforced. The DNS
   records already point at GitHub Pages and do not change.
4. Run the Pages workflow by hand once (Actions > Pages > Run workflow), and
   check that https://manija.sh/ and https://manija.sh/img/hero-dark.png load.

Between steps 2 and 4 manija.sh, and with it the app README's pictures, is
down: do them together. Then delete the first gap in [docs/gaps.md](docs/gaps.md).

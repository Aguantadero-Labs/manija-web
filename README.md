# manija-web

The website of [Manija](https://github.com/Aguantadero-Labs/manija), the macOS
terminal and agent manager, at [manija.sh](https://manija.sh/). It also holds
the screenshots and films the app's README shows, which load from here.

| Path | What it is |
| --- | --- |
| `site/` | the website: plain HTML, one stylesheet and a small script, no build step. Only this folder is published. |
| `site/img/` | the screenshots, films, theme windows, logo and link preview |
| `scripts/social-card.html` | makes `site/img/social.png`, the link preview's picture |
| `scripts/github-avatar.svg` | the source of the GitHub organization's avatar |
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
each gets, the install steps and the requirements, and `site/llms.txt` sums
them up once more. The app's
[agent-support.md](https://github.com/Aguantadero-Labs/manija/blob/main/docs/agent-support.md)
and [installing.md](https://github.com/Aguantadero-Labs/manija/blob/main/docs/installing.md)
are the ones to trust.

The download buttons and the release lookup in `site/script.js` decide where
people get the app from. A change to them is reviewed as the app's release
files are, in the app's
[releasing.md](https://github.com/Aguantadero-Labs/manija/blob/main/docs/releasing.md#reviewing-pull-requests).

## Publishing

A push to `main` that touches `site/` publishes it; Actions > Pages > Run
workflow publishes it by hand. Only `site/` is served. The custom domain,
`manija.sh`, and HTTPS are set in this repository's Settings > Pages, whose
Source is "GitHub Actions"; the DNS records point at GitHub Pages. manija.sh
has been served from here since 2026-12-04.

What a release of the app changes here goes in a pull request titled
`Website for <version>`, labelled `release`, merged once the release is
published; the app's
[releasing.md](https://github.com/Aguantadero-Labs/manija/blob/main/docs/releasing.md#releasing-the-next-version)
has the steps. Nothing enforces it: `main` has no branch protection.

# Pictures and films

The screenshots and films of Manija on [manija.sh](https://manija.sh/), and in
the app's README, which loads them from the website's address. They are all in
`site/img/`. This says what each one is, how it is made and what to check
before it is kept. [gaps.md](gaps.md) says what is not right about them yet.

## Where they come from

Nothing in this repository takes them. They are staged and captured in a
macOS virtual machine by the scripts in `../manija-vm`, a local repository
beside this one that is not published. Its README has the setup (done once,
by hand) and every script; this page is the order to run them in and where
the results go.

Two rules, without exception:

- **Only in the virtual machine.** Never launch a staged copy of Manija or
  capture windows on the Mac the app is developed on: it gets in the way of
  the work there, and a real desktop has real paths and account names in it.
- **No private information in a picture.** No `/Users/<name>` paths, and the
  usage card's account email must not show. Look at every picture with the
  usage card in it before keeping it. `film.py` checks each frame of a film
  for it, but a still is checked by eye.

## Taking them again

Retake them when the interface they show changes, in the change that
releases it or just after (the README shows the website's pictures as soon
as the website is published, see [gaps.md](gaps.md)).

From `../manija-vm`:

1. `host/sync.sh` builds Manija from `../manija-app` as it is in the working
   tree, names it as the production app and copies it and the guest scripts
   into the virtual machine.
2. For each scene, `host/ssh.sh 'sh ~/manija-demo/stage.sh <scene> [theme]'`,
   wait for the agents and the usage reading to settle, then
   `host/shot.sh out/<name>.png`. The scenes are in `guest/scenes.py`.
3. Films: `host/record.py` captures over and over, `host/film.py` makes the
   MP4 and refuses one with an unknown label on the usage card. The restart
   film is `host/restart.sh`.
4. Composites: `host/compose.py themes|windows|closeups|accounts`.
5. Size them as below, copy them into `site/img/` here under the same names,
   and look at each one.
6. If the hero changed, make the link preview again (below).

`out/` and `build/` in `../manija-vm` are not tracked: what is kept is what is
copied here.

## What each one is

| File | Scene | Shown on | Size |
| --- | --- | --- | --- |
| `hero-dark.png`, `hero-light.png` | `hero`, in Dark and in Light | home page top, README top | 2144 wide |
| `demo.mp4` | `hero`, filmed | home, features, README (link) | as it comes |
| `agents.png` | `agents`, the Agents tab cropped (`compose.py closeups`) | home, features, README | captures' own two pixels per point, shown at half |
| `restart.mp4` | `restart` (`host/restart.sh`) | home, features, README (link) | as it comes |
| `usage.png` | `accounts`, the usage card (`compose.py accounts`) | home, features, README | two pixels per point, shown at half |
| `windows.png` | `windows` (`compose.py windows`) | home, features, README | 2144 wide |
| `search.png` | `search`, ⌘P opened and a query typed | home, features, README | 2144 wide |
| `outputs.png` | `outputs`, after `outputs.py` | features, README | 2144 wide |
| `git.png` | `outputs`, with the Git tab clicked | features, README | 2144 wide |
| `processes.png` | `processes` | features, README | 2144 wide |
| `viewer.png` | `viewer`, the agent's Markdown file open in the viewer beside it | features | 2144 wide |
| `themes/<theme>.webp` | `theme <name>`, one per theme | the themes' carousel on home and features | 2144 wide, lossless WebP |
| `themes.png` | the twenty-four theme shots (`compose.py themes`) | README only, where nothing can turn a carousel | 3104 wide |
| `social.png` | made from `hero-dark.png` (below) | link previews (`og:image`) | 1200 by 630 |
| `logo.svg` | the app's `Resources/logo.svg` | every page | |

Sizes, and why:

- A capture of a whole window comes out 3104 pixels wide, at two pixels per
  point on the guest's virtual display. It is made **2144 wide** and shown at
  1072, the text column's width, so a Retina display shows each of its pixels
  as one of its own; at other widths it was stretched by an odd amount and its
  text blurred.
- The close-ups (the Agents tab, the usage card) stay at the captures' **own
  two pixels per point** and are shown at half (`width` in the HTML and in the
  README).
- The themes are one window each, 2144 wide like the others, as **lossless
  WebP**, about 120 KB each.
- The films are left as `film.py` makes them. GitHub does not play a video
  from a path in a README, so the README links to the copy on the website.

A new picture or a changed size needs the same `width`, `height` and `alt`
in `site/index.html`, `site/features.html` and the app's `README.md`.

## The link preview

`site/img/social.png` is `hero-dark.png` under the logo and the tagline, at
1200 by 630. `scripts/social-card.html` lays it out; make it again after the
hero changes, from this repository's root, with the command in that file's
first lines.

## The GitHub avatar

`scripts/github-avatar.svg` is the avatar of the Aguantadero-Labs
organization: the app icon made square for GitHub, which rounds the corners
itself. The app's own icon, with its rounded tile and margin, showed two sets
of corners there. It is not served by the website. Make it again after the
logo or the app icon changes, and upload it by hand; the command is in the
file's first lines.

## Names and addresses

The README in `../manija-app` loads each picture from
`https://manija.sh/img/<name>`. Renaming or removing one here breaks it there:
change both, and publish the website before the README's change is merged.

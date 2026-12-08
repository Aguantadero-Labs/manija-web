# Gaps and decisions: the website

What the website and its pictures are known not to do, what was left for
later or not verified, and why things were built the way they were. The
app's own list is
[`docs/gaps.md` in manija-app](https://github.com/Aguantadero-Labs/manija/blob/main/docs/gaps.md);
this one holds only what belongs to the website. Add to it in the same change,
delete what is closed, and put a choice between real alternatives under
Decisions with its reason.

## Gaps

- **The site repeats what the app's docs say**, and the app's README loads
  its pictures from here. Both are recorded on the app's side, under
  Distribution in its gaps; [pictures.md](pictures.md) says what to change
  together.
- **The website's download link is the release page, not the zip.** A few
  lines in `site/script.js` ask GitHub's API for the latest release and, when
  there is one, show its version and point the buttons at its
  `Manija-<version>.zip`. It was seen doing so with 0.1.3-alpha on
  2026-12-04. Without JavaScript, or past the API's limit of 60 requests an
  hour per address, the buttons stay on the release page, which still works,
  and no version is named. A placeholder stands where it goes while GitHub
  is asked; if `script.js` itself never arrives, or the request hangs, the
  placeholder stays. The places to change by hand are marked
  `<!-- TBD: download link -->` in `site/index.html`.
- **The pictures show the old themes, and no Grey or Ash.** After the
  pictures were taken, the app made Dark and Light black and white, gave
  the light colored themes stronger colors around their white terminals,
  set Pink, Orange and Brown Dark further apart from Red and each other, and
  added a dark and a light Grey and Ash. Every whole-window picture and
  film in Dark, Light, a light colored theme or those three, `themes.png` (the README's
  grid) and the carousel of `site/img/themes/` on both pages are stale, and
  the pages' text, brought up to date for 0.1.6-alpha, which ships them,
  no longer matches them. Take them again. The file viewer, new in that
  release, has no picture yet, on the features page or the home page.
- **Nothing in this repository makes the screenshots again**
  ([pictures.md](pictures.md) says how they are made). They are
  `site/img/*.png` and `site/img/demo.mp4`, used by both the app's README and
  the website, and they go stale as the interface changes. The scripts that
  staged and took them are in a folder beside this one, `../manija-vm`,
  which is not published: they drive a macOS virtual machine, and its first
  setup and Claude Code's login there need a person. The pictures of a
  whole window come out 3104 pixels wide and are made 2144 wide by hand,
  so the website shows each of their pixels as one of a Retina display's
  (`.shot.full` in `site/style.css`); the films are left as they come.
  The close-ups (the Agents tab and the usage card) and the themes' windows are
  kept at the captures' own two pixels per point and shown at half.
- **The screenshots are taken on a display that is not there.** The virtual
  machine's own display is 1920 by 1200 pixels, set by agent-desktop, and
  its largest HiDPI mode is 1024 by 640 points, too small for a 1440 by 900
  window. So the windows are drawn on a virtual display made in the guest
  with `CGVirtualDisplay`, 1920 by 1200 points at two pixels each, which is
  private to macOS and is what tools such as BetterDisplay use. A macOS
  update could take it away; the shots would then be at one pixel per point
  again, as they were before 0.1.0-alpha.
- **The Agents tab's picture does not show the model badge.**
  `site/img/agents.png` was taken before 0.1.5-alpha, whose rows carry a
  badge with the agent's model and effort ("Opus 5.5 · high"). The text of
  the home and features pages says so; the picture, its alt text and the
  app's README, which loads it, show the rows without it until it is taken
  again in the virtual machine ([pictures.md](pictures.md)).
- **The film is captures put together, not a recording.** Nothing in the
  guest that can record the screen has the permission to, so
  `site/img/demo.mp4` is about 14 captures a second, eight taken at once,
  played at twice the speed: some 25 different frames a second, unevenly
  spaced, with no pointer. A recorder in the guest given Screen Recording by a person would
  make it smooth. GitHub does not play a video from a path in a README: a
  link to the file opens a page that offers it as a download. So the README
  links to the copy on the website, which a browser plays, and the link
  shows the film the website was last published with.
- **The usage card in the pictures has real numbers under a placeholder
  name, and two accounts that are made up.** The first account's
  percentages and reset times are those of the account that was logged in
  when they were taken; its label is `you@example.com`. The virtual machine
  has that one login, so the card's other two are invented: a Claude Code
  login at work, `you@work.example`, and a Codex login. The Codex one is
  only files, a login and a session note with its limits, which Manija
  reads as it would real ones. The work login's limits come from a hook
  that `../manija-vm` puts into a copy of the source for the virtual
  machine's build only, never the app's repository: an account whose folder
  holds `mock-usage.json` is shown what is in it. The agents of that scene
  are stand-ins named `claude` and `codex` that only wait.
- **The film of a restart is of the whole display, not of each window.** A
  capture of one window fails while the app is quitting or starting, which
  is the moment the film is for. So the virtual machine's display is
  captured whole, with a black window behind everything instead of the
  desktop and the Dock hidden, and cut to the two windows. One capture came
  back after a later one and was left out: captures taken side by side can
  finish out of order. Every frame used is read for the real email and
  name with Vision's text recognition before the film is made. A second of
  the black display while the app starts again is cut out, leaving 0.4
  seconds of it, so the film is in real time except there. The one made
  again for 0.1.3-alpha went past the moment every terminal types its
  resume command too quickly to see, so the earlier film was kept.
- **The Outputs and Git pictures show pull requests, an artifact and links
  that were never made.** The virtual machine has no GitHub login and
  publishes nothing, so after the agent in the picture has done its work
  for real (the code, the test, the Markdown file it wrote), a script in
  `../manija-vm` (`guest/outputs.py`) adds lines to its conversation as
  Claude Code writes them: two pull requests on `acme-shop/storefront`, an
  artifact and three links. The demo repository has that GitHub remote so
  the Git tab lists them. Manija reads them as it would real ones.
- **The website was looked at in Chrome only.** Both pages, the home page
  and `features.html`, were checked from 320 to 1440 pixels wide on
  2026-12-04 (the home page earlier from 320 to 1920, in both schemes),
  with the real screenshots: nothing scrolls sideways,
  and a picture of a whole window is as wide as the text column, 1072
  pixels, and no wider. It used to grow past the text, up to 1552 pixels;
  at most widths that stretched it by an odd amount, which blurred its text.
  The themes' carousel does the same from 1300 pixels wide, where its
  window in front is 1072; narrower, it takes a share of the width and is
  scaled. Chrome's own window goes no narrower
  than 500 pixels, so phone widths are measured with the page in frames of
  those widths; checked only at a window's width, the page scrolled sideways
  on phones for a while, unseen. Safari, Firefox and a real phone are
  unchecked.
- **The link preview's picture goes stale with the hero.**
  `site/img/social.png` is `site/img/hero-dark.png` under the logo and the
  tagline. `scripts/social-card.html` makes it again in headless Chrome, with
  the command in its first lines, but nothing runs it when the hero changes.
- **Whether search engines have been told about the site isn't recorded
  here.** It has a sitemap and `robots.txt`, but Google Search Console and
  Bing Webmaster Tools, which say how the site is indexed and what goes
  wrong, are set up on their side, with a DNS record that proves the domain.

## Decisions

- **Screenshots are taken in a virtual machine, never on the desktop the app
  is developed on.** Staging windows there got in the way of the work going
  on, and a real desktop has real paths and account names in it. The guest
  has an account called `user`, demo projects in `~/code`, and Claude Code's
  profile is given a placeholder email before each shot. Claude Code puts
  the real email back each time it saves its settings, so while a scene
  runs the placeholder is put back within a tenth of a second of every
  save. That is not never: every picture with the usage card in it is
  looked at before it is kept, and each frame of the film is checked
  against the card's known labels before the film is made.
- **The website is plain HTML in `site/`, published by a workflow.** Two
  HTML pages, one stylesheet and a small script need no build step, no
  theme and no dependency to keep up. It began as Jekyll's alternative for
  the app's repository, where Pages serving `docs/` would have made every
  documentation file a page; the site links to the docs on GitHub rather
  than rendering them. `.github/workflows/pages.yml` publishes `site/`
  alone, so this repository's own notes and scripts are not served.
- **The website counts its visits with Google Analytics**, through a Google
  Tag Manager container (`GTM-WB4VZ547`, in the head of `site/index.html`),
  so there is some measure of who comes once the app is public. What the
  container does is set in Tag Manager, not here. The page's other requests
  elsewhere are for its font and the release lookup to GitHub's API, and it
  is whole without any of them. The footer says so about the counting. The
  app itself has no analytics.
- **The website's font is Inter, loaded from Google Fonts**, on every page,
  the 404 one included, rather than served from `site/` or left to the
  system. Google therefore gets each visitor's address, which no consent is
  asked for either (below). Until it arrives, or where it is blocked, the
  system's font shows. Code stays in the system's monospace.
- **The website tells search engines and link previews what it is**: a
  canonical address, `robots.txt` and a sitemap of its two pages, Open Graph
  and X tags, and schema.org data that calls the app free macOS software.
  The data names no version, since the page learns it from GitHub's API only
  after it loads, and no ratings, since there are none. Google shows software
  as a rich result only with ratings, so Search Console will say the markup
  is missing `aggregateRating`; that is expected, and making ratings up is
  against Google's rules.
- **Language models get `site/llms.txt`**, a short summary with links to
  both pages and to the app's docs as raw Markdown, so there is no second
  full copy of them to keep up. `robots.txt` turns no crawler away, the ones
  that gather training data included: the app is public and wants to be
  found. The releases feed the pages announce is GitHub's own. There is no
  `security.txt`, whose required expiry date nothing would renew, and no web
  app manifest, since the site is not something to install.
- **Link previews get a picture of their own**, `site/img/social.png` at
  1200 by 630, rather than the hero screenshot. Previews are cut to about 1.9
  to 1, which took the hero's title bar off, and its transparent margin was
  filled with whatever colour each site picks.
- **The website asks no consent for its cookies.** Google Analytics sets
  them, and visitors from the European Union and the United Kingdom are
  owed a choice before it loads. There is no banner yet; adding one, or
  moving to a counter that sets no cookies, closes this. Serving Inter from
  `site/` would keep visitors' addresses from Google Fonts.
- **The GitHub organization's avatar is a drawing of its own**,
  `scripts/github-avatar.svg`, not the app icon: GitHub rounds the corners, so
  it is square to the edges. It holds a copy of the logo and of the icon's
  colors, so it renders as one file (`rsvg-convert` will not read the logo
  from `../site/img/`), and nothing keeps it in step with them or uploads it:
  GitHub's API sets no avatar.

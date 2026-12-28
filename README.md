# jorgelillo7.github.io

Personal site of Jorge Lillo, served by GitHub Pages. Plain static HTML/CSS, no build step.

| Path | Content |
|---|---|
| `/` · `/en/` | Home in Spanish and English: the name and a launcher (every project's icon, each opening its Google Play page or its website), the newest project in a block of its own with its screens, every project on one shelf with a filter (apps, games, websites and bots, and what works on an iPhone) and the code behind them, the profile and experience, education. Each page has a CSP `<meta>` with its inline script's hash (see [Content Security Policy](#content-security-policy)) |
| `/lillomon/` · `/en/lillomon/` | The page of the game Lillomon in Spanish and English: what it is, the map of the Way of Stamps whole and stretch by stretch, some creatures and screens. Its CSP allows no inline script or style. The two change together. Its styles are `assets/lillomon.css?v=N` and its pictures `assets/lillomon/`, drawn from the game's own maps, creatures and store screenshots; a picture with names that differ in English has an `-en` twin |
| `/privacy/<app>/` | Privacy policy for each Android app |
| `/t/` · `/p/` · `/c/` | Share-link landing pages, one letter per app (see [Share links](#share-links)). Each has a CSP `<meta>` with the hashes of its inline script and style |
| `/.well-known/assetlinks.json` | Lets Android open those links straight in the app (App Links): one entry per app that verifies App Links |
| `/stadium/events.json` | Feed of the "¿Hay jaleo? Metropolitano" app: upcoming events at the Riyadh Air Metropolitano, rebuilt daily by the **Stadium events** workflow (`scripts/stadium_events.py`) from the stadium's agenda, Atlético de Madrid's fixtures and `scripts/stadium_overrides.json`. Don't edit it by hand |
| `assets/` | Shared stylesheet (light and dark, linked as `site.css?v=N` from every page that uses it: bump it when classes change), the Instrument Sans font (and Jersey 15, the game's lettering, for the Lillomon pages) with their OFL licences, `theme.js` (the header's light/dark button, loaded by every page that links the stylesheet, so a pinned scheme holds site-wide), favicons, app icons (`apps/<app>.png`, 192 px, read by the homes, the privacy pages and the share card), the screens of the newest project (`apps/<app>-<screen>.webp`, 440 px wide) and `og-card.png` (the 1200×630 share preview of both homes) |
| `robots.txt` · `sitemap.xml` | The homes, the Lillomon pages and the privacy pages are listed for search engines; the share-link pages carry `noindex` instead (blocking them in robots.txt would also hide their link previews). Each URL's `<lastmod>` is the date its content last changed: a policy's "last updated" date, or the day a home's text changed |

## Content Security Policy

The homes and the share-link pages carry a CSP `<meta>` that allows only the page's own inline
script (and, on the share-link pages, its inline style) by SHA-256 hash. After editing either, run
`python3 scripts/check_csp.py --fix`; the **Site checks** workflow fails on a stale hash. The policy
governs only what the page loads and runs: the share-link pages' `intent://` and Google Play links
are navigations, which it leaves alone.

## Share links

Each app that shares something gets a one-letter path. The payload travels in the link's `#`, so it
never reaches the server; the page only opens the app, or sends to its Play listing when the app is
not installed.

| Path | App (repo folder in `lillo-android-apps`) | What the link carries |
|---|---|---|
| `/t/` | ¿Solo quedará uno? · *Last one standing?* (`tournaments`) | A tournament |
| `/p/` | ¿Quién miente? · *Who's lying?* (`whos-lying`) | An impostor word pack |
| `/c/` | ¿Te pilla la chancla? · *Will the slipper get you?* (`slipper`) | A slipper challenge |
| `/g/` | ¿Hoyo en uno? · *Putt Dash* (`engine/minigolf`) | A day's round or a one-hole challenge: the player's name, ball, trail and flag, the day's twist, each hole's time and strokes, and the ghost the game races against. The page decodes it with the game's own checks; "Open in the game" hands it to the game |

The letter is part of every link already shared and of the `pathPrefix` in each app's manifest, so it
never changes. A new app takes a free letter, adds its page here and its entry to `assetlinks.json`.

When the interactive fiction reader publishes a new story, add it to the list in the Historias card
of both `index.html` and `en/index.html`: one `<li>` in `ul.stories`, with the series' own small icon
(96 px, in `assets/apps/`), its name linked to its share page (`/leer/<series>/`) and one line saying
what it is and who wrote it.

Keep `/privacy/<app>/` URLs stable: published Google Play listings and the apps link to them.

When adding an app: add its card (one `<li>` in the shelf, with its `data-kind`) and its icon in the launcher
(one `<li>` in `nav.launcher`, linking where the project opens) to both `index.html` and `en/index.html`, and
redraw the share card (see `CLAUDE.md`); its icon goes to `assets/apps/`, its policy under `privacy/<app>/`
(with its `canonical` link), and that policy's URL to `sitemap.xml`. Launcher and shelf keep one
order: apps and games from newest to oldest, then websites and bots. In a card, the first link is where the
project opens, every link ends with the project's name in a `sr-only` span (so no two links on the page are
named alike), and a project that opens in any phone's browser says `data-on="iphone"` on its kind line: that
puts it in the iPhone filter (`/#iphone`). The `feature` block and the "Nueva" / "New" badges (launcher, block
and card) belong to the newest project: move them when a newer one arrives. A
second `feature` block, without the badge, holds the project with a page of its own (Lillomon), in its own colours.

When neither official page gives a time or competition (a national-team match, say), add it to
`scripts/stadium_overrides.json` by event id; an official value always wins, and an id that has gone
from the agenda is simply ignored. The workflow keeps one issue open, assigned to the owner, listing
the events of the next 7 days that still have no time, and closes it once none is missing.

Keep `/stadium/events.json` stable too: installed apps read it. If the workflow fails, a source page
changed its layout: fix `scripts/stadium_events.py`, run `python3 scripts/test_stadium_events.py`, and the
next run publishes again (the last good file stays meanwhile). A 403 from Cloudflare is not a failure: the
scheduled run then starts one more run, from another runner, and only that one can fail.

Preview locally: `python3 -m http.server 8765` and open http://127.0.0.1:8765/.

Rules for an AI agent working here, and what installed apps depend on, are in [`CLAUDE.md`](CLAUDE.md);
open work in [`PENDING.md`](PENDING.md).

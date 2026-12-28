# CLAUDE.md — jorgelillo7.github.io

The owner's personal site on GitHub Pages: plain static HTML and CSS, no build
step, published from `main` as it is. Read the [README](README.md) for what
each path serves.

The owner's habits that hold in every repo (language, git and PRs, comments,
working style) are personal rules in `~/.claude/rules/`, versioned in
lillorepo `system/rules/`; a session that cannot read `~/.claude/` reads them
there. This file holds only what is true of this repo.

## What depends on this site

The site is also infrastructure for the Android apps in `lillo-android-apps`.
A change that looks cosmetic here can break an installed app.

| Path | Who reads it | What breaks if it moves or changes shape |
|---|---|---|
| `/privacy/<app>/` | Google Play listings and each app's About sheet | The listing's policy link; Play can suspend the app |
| `/.well-known/assetlinks.json` | Android, to verify App Links | Shared links stop opening the app |
| `/t/` `/p/` `/c/` | Links already shared by users (data in the `#` fragment) | Every link shared so far |
| `/stadium/events.json` | The installed "¿Hay jaleo? Metropolitano" app | The app's events, reminders and widget |

## Ground rules

- **Published URLs never move.** Add paths; do not rename or remove the ones
  in the table above.
- **`/stadium/events.json` is written by the workflow only.** Change
  `scripts/stadium_events.py`, never the JSON. Its fields are a contract with
  installed apps: add fields, never rename or drop one.
- **The home exists twice.** `index.html` (Spanish) and `en/index.html` change
  together, card for card. The filter's counts come from the cards, so a
  new project is one `<li>` in the shelf of each home, with its `data-kind`
  (`apps`, `games` or `webs`), and one `<li>` in the launcher of each.
- **The share card script reads the Spanish home by pattern.** Keep these
  shapes: a bare `<h1>`, `<p class="role">`, `<ul class="focus">` with plain
  `<li>`s, `<ul class="shelf">` closing right before `<div class="code"`, and
  each card opening as `<li class="card project-card" data-kind="…">` followed
  by its icon. Every `<img>` inside the shelf is drawn as a project icon, so
  screenshots stay outside it, and an extra attribute on a card's `<li>`
  drops it from the Play developer art.
- **A new project also redraws the share card.** `og-card.png` shows every
  project's icon, read from the home's shelf: after adding a card, run
  `python3 scripts/site_share_images.py ~/Projects/jorgelillo7.github.io` from
  lillorepo (Pillow and fontTools). It also draws the favicon and touch icon.
- **No build step, no dependencies.** Pages serves the tree as committed
  (`.nojekyll`); scripts use the Python standard library only.
- **A page that is not live yet stays out of `main`.**

## Commands

```bash
python3 -m http.server 8765              # preview at http://127.0.0.1:8765/
python3 scripts/test_stadium_events.py   # the feed's tests (what the workflow runs)
python3 scripts/stadium_events.py /tmp/events.json   # build the feed without touching the published one
gh workflow run "Stadium events"         # refresh the published feed now
```

## Pending work

Open work lives in `PENDING.md`, one line per item.

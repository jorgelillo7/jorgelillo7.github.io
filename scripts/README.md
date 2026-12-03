# scripts/

The site's scripts. Each states its contract in its own docstring; this is the index.
`scripts/check_scripts_index.py`, run by the Site checks workflow, fails when a script
here is not in this index or the index names one that is gone.

| Script | What it does | Runs |
|---|---|---|
| `check_csp.py` | Each page's CSP allows exactly the hash of its inline script and style; `--fix` rewrites the hashes | CI (Site checks) |
| `check_scripts_index.py` | Every `scripts/` folder has a README naming each of its scripts | CI (Site checks) |
| `stadium_events.py` | Builds `stadium/events.json`, the feed of the "¿Hay jaleo? Metropolitano" app, from the stadium's agenda and Atlético's fixtures | CI (Stadium events, daily) |

`test_stadium_events.py` is the feed's test, run by both workflows, and
`stadium_overrides.json` holds hand corrections the feed applies by event id.

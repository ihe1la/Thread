# Contributing to Thread — Hackerboard

Thread is a deliberately vulnerable lab. Contributions add or improve
*intentional, toggleable* vulnerabilities — never accidental ones, and
never anything that makes the lab unsafe to run on a local network
(e.g. binding ports beyond `127.0.0.1`, phoning home, or real secrets).

## Adding a bug class

Every new vulnerability needs all four parts in one PR:

1. **The vulnerable path** — reachable over HTTP from the running stack.
   Code that no route calls does not count (see the SVG/SSRF entries in
   the README for why).
2. **A toggle** — a `security_toggles` column (or reuse of an existing
   one) so an instructor can turn the defense on/off, defaulting to the
   *safe* setting in `db/init/01-schema.sql`.
3. **A repro** — exact steps or a `curl` command, the seeded account and
   toggle state required, and the expected signal (what the attacker sees).
4. **A fixed version** — the same code path with the defense applied,
   either behind the toggle or in a `docs/fixes/<bug-class>.md` snippet
   explaining the correct fix and why the vulnerable version fails.

Also update the vulnerability table in `README.md` (bug class, where to
start, expected signal). Only list bugs you have actually reproduced
against a clean `docker compose up --build`.

## Ground rules

- **Local-only safety:** ports stay bound to `127.0.0.1`; seeded
  credentials are lab-only and documented; no real tokens, keys, or
  personal data in code, seed data, or tests.
- **No hype, no false claims:** if a bug is not reachable end-to-end,
  say so in the README instead of listing it as working.
- **Keep it readable:** small React + PHP + MySQL, no new framework
  without discussing it in an issue first.
- **Verify before you PR:** from a clean checkout,
  `docker compose down -v && docker compose up --build`, log in as
  `admin`/`admin123` and `alice`/`alice123`, and run your repro.
  CI (`.github/workflows/ci.yml`) does the same smoke check.

## Reporting a problem

- Lab bug that is *not* intentional (won't boot, wrong docs, broken
  toggle): open a normal issue with your OS, Docker version, and logs.
- New bug-class idea: use the "Bug class proposal" issue template.
- Anything that could harm someone running the lab locally (escape from
  the container, host file access): do not open a public issue with a
  working exploit — contact the maintainer first. TODO(maintainer):
  add a private contact / enable GitHub private vulnerability reporting
  in Settings → Security, then replace this line with the real channel.

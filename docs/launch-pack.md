# Launch pack (drafts — do not post until the stack is verified on a clean machine)

Repo: https://github.com/ihe1la/Thread

Before posting anywhere: push the launch commit, confirm CI is green,
upload `docs/social-preview.png` as the social preview (Settings → Social preview),
set the About description/topics (see `docs/repo-settings.md` if present,
or the maintainer notes in the launch summary),. Check each community's self-promotion rules first.

---

## Show HN

**Title:**
Show HN: Thread – a deliberately vulnerable forum with per-bug security toggles

**First comment:**
Hi HN — I built Thread (Hackerboard), a small deliberately vulnerable
forum (React + PHP + MySQL, Docker Compose, localhost-only) for
practicing web security: https://github.com/ihe1la/Thread

The part I wanted that other labs didn't give me: an admin panel that
toggles each defense independently — sanitization level, SVG upload,
external fetch, CSP, OAuth redirect matching — so you can attack the
same bug with the control on, off, and half-configured, and reset to a
clean seed with one command. Seeded users/threads/OAuth clients are
included; defaults are the safe toggles.

Honest limitations, documented in the README: there is no SQL
injection yet (queries are prepared statements), toggles are global
rather than per-student, and the base images will need periodic EOL
upgrades. The README's vulnerability
table only lists bugs confirmed in the code, including the ones that
work with no auth at all (unauthenticated admin toggles, unsigned
tokens). Feedback and new bug classes welcome — CONTRIBUTING asks for
a repro plus a fixed version for each.

It's intentionally vulnerable: run it locally or on an isolated
network only.

---

## r/netsec (one paragraph)

I open-sourced Thread, a deliberately vulnerable React/PHP/MySQL forum
for local pentest practice and CTFs: https://github.com/ihe1la/Thread —
its distinguishing feature is per-defense admin toggles (sanitization,
SVG upload, external fetch, CSP, OAuth redirect matching) so the same
bug can be attacked with the control on, off, or misconfigured, with a
one-command clean reset and seeded users. The README only claims bugs
confirmed in code (stored XSS, unauthenticated admin, unsigned-token
privilege escalation, OAuth redirect weaknesses, user enumeration) and
explicitly flags what isn't there yet (SQLi). Local/isolated network only — ports bind to 127.0.0.1.

## r/selfhosted (one paragraph)

Thread is a self-hostable security lab — a deliberately vulnerable
forum (React + PHP + MySQL) you run with `docker compose up --build`
and open at http://localhost:3000: https://github.com/ihe1la/Thread —
it's meant for learning/practicing web security at home or in a class,
with seeded accounts, an admin panel that toggles each defense, and an
hourly-reset cron example for workshops. Because it is intentionally
vulnerable, it binds to 127.0.0.1 only and should never be exposed to
the internet or put behind a public reverse proxy; treat the database
volume as disposable and reset with `docker compose down -v`.

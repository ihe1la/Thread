# Good-first-issue seed list

Maintainer: create these as real issues (label `good first issue`) when
ready — this file is the seed list, not a substitute for the issues.
Each is scoped to be finishable without understanding the whole lab.

1. **Toggleable SQL-injection challenge** — currently absent (all
   queries are PDO prepared statements, no search endpoint). Add a
   thread-search endpoint whose query is string-concatenated only when
   a new `allow_sqli` toggle is on, parameterized when off, plus README
   table row and repro. Acceptance: toggle on → UNION-based extraction
   works; toggle off → same payload returns no rows.

2. **Publish a GHCR image** — GitHub Actions job that builds and pushes
   `ghcr.io/ihe1la/thread-api` and `ghcr.io/ihe1la/thread-frontend` on
   tag, plus a `docker-compose.ghcr.yml` that pulls instead of builds.
   Acceptance: clean machine runs the stack with no local build.
   TODO(maintainer): confirm GHCR package visibility/permissions first.

3. **Vulnerable/fixed toggle UI** — in the Admin Panel, show for each
   toggle what the vulnerable and fixed code paths do (one line each,
   linking to the file). Acceptance: a first-time user can predict the
   expected signal for each bug class before attacking it.

4. **CSP that actually covers the frontend** — the CSP toggle currently
   sets a header on API JSON responses, not on the React page where XSS
   executes. Serve the frontend with a toggleable CSP and document the
   bypass exercise honestly. Acceptance: CSP on → stored-XSS payload is
   blocked in the browser console; CSP off → it fires.

5. **Per-student instances / flag submission** — a small compose
   override or script that spins up N isolated instances on distinct
   localhost ports, or a flag-check endpoint for scored CTFs.
   Acceptance: two instances run side by side with independent toggles
   and seeds.

Also welcome: more bug classes (IDOR, CSRF, JWT confusion — see the
bug-class issue template), and a GitHub Actions self-check that asserts
each documented bug still reproduces.

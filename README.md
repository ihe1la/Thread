# Thread — Hackerboard

A deliberately vulnerable React + PHP + MySQL app to practice web security, run CTFs, and train pentest workflows locally in 60 seconds.

[![GitHub stars](https://img.shields.io/github/stars/ihe1la/Thread?style=flat)](https://github.com/ihe1la/Thread/stargazers)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Docker](https://img.shields.io/badge/docker-compose-2496ED?logo=docker&logoColor=white)](docker-compose.yml)
[![CI](https://github.com/ihe1la/Thread/actions/workflows/ci.yml/badge.svg)](https://github.com/ihe1la/Thread/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/frontend-React-61DAFB?logo=react&logoColor=black)](frontend/package.json)
[![PHP](https://img.shields.io/badge/api-PHP-777BB4?logo=php&logoColor=white)](api/index.php)
[![MySQL](https://img.shields.io/badge/db-MySQL-4479A1?logo=mysql&logoColor=white)](db/init/01-schema.sql)

![Thread — Hackerboard demo](docs/demo.gif)

> [!WARNING]
> **Intentionally vulnerable. Local / isolated network only.**
> Never deploy Thread to production or expose it to the public internet.
> Compose binds every port to `127.0.0.1`; keep it that way. Seeded
> credentials and toggles exist so attacks succeed — treat the whole
> stack, including its database volume, as disposable.

## Why Thread?

A small forum ("Hackerboard") with an admin panel that toggles each
defense on and off, so you can attack the same bug with the control
enabled, disabled, and half-configured:

- **CTF practice** — seeded users, threads, and OAuth clients; reset in one command.
- **Workshops** — flip one toggle per exercise; no per-student setup beyond Docker.
- **Scanner / pentest training** — a known-vulnerable target with predictable signals to tune tools against.
- **Secure-coding demos** — show the vulnerable path and the toggle that stops it, side by side.

## Quick start

```bash
git clone https://github.com/ihe1la/Thread.git
cd Thread
docker compose up --build
```

Then open <http://localhost:3000> (API on <http://localhost:8000>, MySQL on `127.0.0.1:3306`).

Seeded logins (from [`db/init/01-schema.sql`](db/init/01-schema.sql)):

| Username | Password   | Role  |
|----------|------------|-------|
| `admin`  | `admin123` | admin |
| `alice`  | `alice123` | user  |
| `bob`    | `bob123`   | user  |
| `chuck`  | `chuck123` | user  |

Defaults are the *safe* toggles (`strict` sanitization, SVG upload off,
external fetch off, CSP on, strict OAuth redirect matching). Log in as
`admin`, open the Admin Panel, and weaken one control at a time.

Reset to a clean seed: `docker compose down -v && docker compose up --build`
(the `-v` drops the MySQL volume, so the init SQL runs again).

## Vulnerabilities

Only bugs confirmed in the code are listed. "Toggle" bugs need the
matching admin control weakened first; the rest work out of the box.

| Bug class | Where to start | Expected signal |
|---|---|---|
| Stored XSS (toggle: sanitization `none`) | Create a thread with HTML/JS content; rendering is `dangerouslySetInnerHTML` in `frontend/src/components/ThreadList.js`, input handling in `api/src/Security.php` | Script executes when the thread list loads |
| Broken access control — unauthenticated admin | `PUT /api/admin` (`api/src/controllers/AdminController.php`); no auth check anywhere in the API | Security toggles change with no token at all |
| Unsigned auth token / privilege escalation | `POST /api/users/login` (`api/src/controllers/UserController.php`) returns base64 JSON, no signature; `frontend/src/App.js` trusts its `is_admin` | Edit the token, reload, Admin Panel appears |
| Unauthenticated thread creation, forged author | `POST /api/threads` (`api/src/controllers/ThreadController.php`, author hard-coded to user 1) | Thread appears as `admin` without logging in |
| User enumeration | `GET /api/users` (`api/src/controllers/UserController.php`) | Full user list with admin flags, no auth |
| OAuth open redirect / weak validation (toggle: strict match off) | `POST /api/oauth/register` + `/api/oauth/authorize` (`api/src/controllers/OAuthController.php`, `api/src/Security.php`); authorize never compares against the registered URI or checks the client secret | Auth code issued for an attacker redirect URI |
| SVG upload → stored XSS (toggle: SVG on) | `POST /api/upload` (`api/src/controllers/UploadController.php`, `api/src/ImageService.php` stores raw SVG, `api/src/Security.php` trusts the client-supplied MIME type); attach via Create Thread | Uploaded SVG served from `/uploads/…` with its script intact; rejected while the toggle is off |
| SSRF via URL fetch (toggle: external fetch on) | `POST /api/webhook/fetch` (`api/src/controllers/WebhookController.php`, `api/src/WebhookService.php` fetches arbitrary URLs, follows redirects, no private-IP blocklist); try it in the Admin Panel | Server returns the body of an internal-only URL (e.g. `http://localhost/api/users` from inside the API container); refused while the toggle is off |

Not present, despite older docs: **SQL injection**. Every query goes
through PDO prepared statements (`api/src/Database.php`); there is no
search endpoint. Adding one as a toggleable challenge is a good-first-issue.

## Architecture

```text
Browser ── http://localhost:3000 ──▶ frontend (React, CRA dev server)
   │                                      │ REACT_APP_API_URL
   └──── http://localhost:8000 ──▶ api (PHP 8.2 + Apache, api/index.php)
                                          │ PDO prepared statements
                                          ▼
                                     db (MySQL 8, seed: db/init/01-schema.sql)
                                          │
                              security_toggles row ──▶ api/src/Security.php
                              (sanitization · SVG · fetch · CSP · OAuth)
```

## Repo layout

| Path | What it is |
|---|---|
| `frontend/` | React app (`src/components/`, `src/services/api.js`) |
| `api/` | PHP API: `index.php` router, `src/controllers/`, `src/Security.php` toggles |
| `db/init/` | MySQL schema + seed (users, threads, OAuth clients, toggles) |
| `docker-compose.yml` | Whole stack, localhost-only ports, DB healthcheck |
| `docs/` | Launch pack and demo-recording notes |
| `.github/` | CI workflow, issue templates, good-first-issue seed list |

## Deploy it for a class or CTF

Run one instance per student/team on an isolated network (or one shared
instance if resets are coordinated — toggles are global). Reset hourly
so every cohort starts from the same seed:

```cron
# m h dom mon dow command — reset Thread every hour on the hour
0 * * * * cd /opt/Thread && docker compose down -v && docker compose up -d --build >> /var/log/thread-reset.log 2>&1
```

TODO(maintainer): verify the cron line on the actual class host (path,
Docker permissions, and whether `-v` is acceptable there) before relying on it.

## Roadmap

- [x] Wire HTTP routes for image upload + webhook fetch so the SVG/SSRF toggles are reachable end-to-end
- [ ] Vulnerable/fixed toggle per bug class, with the fixed code path shown in the UI
- [ ] Toggleable SQL injection challenge (search endpoint) — currently absent, see above
- [x] Record `docs/demo.gif` and enable the image at the top of this README
- [ ] Publish a GHCR image so `docker compose up` needs no local build
- [ ] Keep base images current (PHP 8.2 / Node 20 at launch; re-check EOL dates each release)
- [ ] Per-student instances / flag submission for scored CTFs

## Contributing

New bug classes are welcome — each one needs a repro and a fixed
version. See [CONTRIBUTING.md](CONTRIBUTING.md) and the
[good-first-issue seed list](.github/GOOD_FIRST_ISSUES.md).

## Star this repo if…

- you teach or run web-security workshops and want a toggle-per-bug target that resets cleanly;
- you are learning pentesting and want predictable, documented signals instead of guessing what a lab contains;
- you want a small, readable codebase (React + PHP + MySQL, no framework magic) to fork for your own CTF.

## License

[MIT](LICENSE) © 2026 ihe1la. The vulnerabilities are intentional and
for education; the license does not make exposing this app safe.

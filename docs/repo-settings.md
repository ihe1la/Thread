# Repo settings checklist (maintainer — needs your GitHub login)

These could not be applied from the launch-prep environment (no GitHub
credentials there). Apply them yourself; with the `gh` CLI logged in as
the repo owner, the first two are one command each.

## About description

```text
Deliberately vulnerable React + PHP + MySQL lab for practicing web security, CTFs, and pentesting locally.
```

```bash
gh repo edit ihe1la/Thread --description "Deliberately vulnerable React + PHP + MySQL lab for practicing web security, CTFs, and pentesting locally."
```

## Topics

```bash
gh repo edit ihe1la/Thread \
  --add-topic security-lab --add-topic ctf --add-topic web-security \
  --add-topic pentest --add-topic vulnerable-app --add-topic react \
  --add-topic php --add-topic mysql --add-topic docker --add-topic education
```

Note: `nextjs`/`prisma` topics were considered and deliberately not
used — the codebase is React (Create React App) + PHP + MySQL, and
topics should describe what is actually in the repo.

## Social preview image

Upload the prepared `docs/social-preview.png` (1280×640) at
**Settings → Social preview**. It contains no credentials or personal
data. Replace it with your own design any time.

## Also enable

- Settings → Security → Private vulnerability reporting (then update
  the contact TODO in `CONTRIBUTING.md`).
- Create the five issues from `.github/GOOD_FIRST_ISSUES.md` with the
  `good first issue` label.
- Confirm the CI workflow's first run is green before announcing.

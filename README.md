# Accessibility Baseline & Repository Architecture Audit

## Architecture
```
a11y-baseline/
├── client/   # UI: HTML and browser JS
├── server/   # HTTP server, /api/issues
├── test/     # API test
├── docs/     # audit report, CSV, screenshots
└── package.json
```

## Boundaries
- `client` talks to `server` only over HTTP. It never reads server files.
- `server` owns the data (`server/issues.json`) and serves the static client.
- `test` checks the public API.
- `docs` holds evidence and has no runtime code.

## Local setup
Requires Node.js 18+. No dependencies to install.
```
npm start   # http://localhost:3000
npm test
```

## First vertical slice
List audit issues: `issues.json` → `GET /api/issues` → list in the browser.
Each entry: `{ "id": "WEB-001", "severity": "High", "title": "..." }`

## Audit
See [docs/audit-report.md](docs/audit-report.md).

## Features
- Add, search, filter and delete issues (saved in the browser)
- Import failed checks from a Lighthouse JSON report
- AI fix suggestions (Groq), key stays on the server
- Export CSV and Markdown report
- Skip link, keyboard focus, light and dark mode, CI tests

## Enable AI
```
GROQ_API_KEY=your_key npm start
```
Optional: `GROQ_MODEL` (default `openai/gpt-oss-20b`). AI output must be checked by a person.

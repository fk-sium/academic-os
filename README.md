# Academic OS

A standalone, zero-cost academic workspace combining Research Lab, Statistics Lab, Knowledge Base, and Learning Hub. Academic OS is intentionally **non-AI**: all core features use predictable, local, user-controlled tools.

## Non-negotiable cost policy

Academic OS is designed to run at **৳0**. The project will not require paid hosting, paid APIs, paid databases, paid domains, paid software licences, subscriptions, or services that can generate surprise bills.

## Zero-cost architecture

- **Frontend:** React, TypeScript, Vite
- **Hosting:** GitHub Pages (free for public repositories)
- **Primary data store:** IndexedDB in the user's browser
- **Local database wrapper:** Dexie.js
- **File storage:** IndexedDB with explicit export/backup tools
- **Privacy:** Browser-local data; optional local encryption may be added without a hosted account
- **Statistics:** Browser-side JavaScript calculations; optional Pyodide for Python-in-browser workflows
- **Charts:** Plotly.js
- **Search:** Local indexing and deterministic text search
- **Source control:** GitHub

## Important trade-offs

1. Local-first storage means data stays in the browser/device unless the user exports it. There is no automatic cloud sync in the baseline.
2. Clearing browser data can remove local records. Regular backups are essential.
3. GitHub Pages is static hosting. No private secrets, privileged credentials, or server-only logic may be placed in the frontend.
4. A free public GitHub repository is source code, not a place to store private academic records.
5. Academic OS does not use AI, local models, AI APIs, or model downloads.

## Modules

1. Research Lab
2. Statistics Lab
3. Knowledge Base
4. Learning Hub

Goal Tracker and Math Lab remain completely separate products.

## Development principles

- No paid-service dependency.
- No AI dependency.
- No surprise billing.
- No fabricated citations or research results.
- All important user data must be exportable.
- All calculations must be reproducible and performed by deterministic code.
- No module is complete until its core workflows are tested.

# Academic OS

A standalone, zero-cost academic workspace combining Research Lab, Statistics Lab, Knowledge Base, and Learning Hub.

## Non-negotiable cost policy

Academic OS is designed to run at **৳0**. The project will not require Firebase Blaze, paid hosting, paid AI APIs, paid databases, paid domains, or paid software licences.

## Zero-cost architecture

- **Frontend:** React, TypeScript, Vite
- **Hosting:** GitHub Pages (free for public repositories)
- **Primary data store:** IndexedDB in the user's browser
- **Local database wrapper:** Dexie.js
- **File storage:** IndexedDB with explicit export/backup tools
- **Authentication/privacy:** Local encrypted vault using Web Crypto; no server account
- **Statistics:** Browser-side JavaScript libraries; optional Pyodide for Python-in-browser workflows
- **Charts:** Plotly.js
- **AI:** Local Ollama connection on the user's own computer; no paid API key
- **Source control:** GitHub

## Important trade-offs

1. Local-first storage means data stays in the browser/device unless the user exports it. There is no automatic cloud sync in the zero-cost baseline.
2. Clearing browser data can remove local records. Regular backups are essential.
3. Full AI assistance requires the user to install and run a compatible local model through Ollama. Model performance depends on available computer hardware.
4. GitHub Pages is static hosting. No private secrets, privileged credentials, or server-only logic may be placed in the frontend.
5. A free public GitHub repository is source code, not a place to store private academic records.

## Modules

1. Research Lab
2. Statistics Lab
3. Knowledge Base
4. Learning Hub

Goal Tracker and Math Lab remain completely separate products.

## Development principles

- No paid-service dependency.
- No surprise billing.
- No fabricated citations or research results.
- All important user data must be exportable.
- No module is complete until its core workflows are tested.

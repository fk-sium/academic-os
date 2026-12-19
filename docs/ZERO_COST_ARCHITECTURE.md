# Zero-Cost Architecture

## Architecture decision

Academic OS will use a **local-first static web architecture**. It is intentionally non-AI and avoids requiring a paid backend, paid database, paid hosting plan, paid API or model runtime.

## Components

| Layer | Choice | Purpose |
|---|---|---|
| UI | React + TypeScript + Vite | Static web application |
| Styling | Tailwind CSS + accessible component primitives (planned) | Premium interface |
| Hosting | GitHub Pages | Static deployment |
| Persistence | IndexedDB via Dexie.js | Structured local records |
| File storage | IndexedDB / browser file APIs | Local attachments |
| Encryption | Web Crypto API | Optional encrypted local vault |
| Statistics | JavaScript statistical libraries | Local deterministic computation |
| Python option | Pyodide | Python-in-browser, where practical |
| Charts | Plotly.js | Interactive visualizations |
| Search | Local indexing and deterministic text search | Search user-owned records |
| Source control | GitHub Free | Public source repository |

## Data flow

1. React screens call module services.
2. Module services validate and normalize input.
3. Dexie repositories persist records in IndexedDB.
4. File blobs are stored locally and referenced by record IDs.
5. Statistics calculations run in the browser (or Pyodide worker).
6. Search indexes local records and returns matching source records.
7. Export/backup serializes selected records and attachments into a downloadable archive.

## Local-first trade-offs

- Data belongs to the browser profile and device.
- There is no automatic cross-device sync in the zero-cost baseline.
- Browser storage can be cleared or evicted; users must create backups.
- Large files and datasets are subject to browser storage limits.
- Private records must never be written into the repository.
- A public GitHub Pages site is not a private server.

## Authentication and vault privacy

There is no remote identity server. Initial single-user access can use an optional local vault passphrase and Web Crypto encryption. This is local privacy protection, not account recovery or server-side authentication. If the passphrase is lost and no backup exists, encrypted data may be unrecoverable. The app must explain this clearly.

## Non-AI product boundary

- No AI assistant, chat interface, language model or inference provider.
- No Ollama installation, model download or local inference server.
- No paid or free external AI API.
- No automatic transmission of user notes, papers, datasets or prompts to AI services.
- Help and explanations use curated documentation, formulas, worked examples and transparent deterministic rules.
- Research and citation tools organize user-provided source metadata; they do not invent publications or findings.
- Statistical values are calculated by deterministic local code. Explanatory text must describe the actual calculated values and assumptions.

## GitHub Pages constraints

GitHub Pages serves static files only. It cannot safely host secrets, private API keys, privileged operations, a Python server or a database server. Therefore:
- No secrets in Vite environment variables shipped to the browser.
- No privileged backend operations.
- No expectation of server-side Python execution.
- Python analysis must use Pyodide in-browser or equivalent client-side computation.
- GitHub Pages deployment must use a base path matching the repository name.

## Cost guardrails

The project must not:
- require Firebase Blaze;
- require paid Firebase Storage or Functions;
- require a paid API or AI service;
- require a paid hosting or database plan;
- require a paid domain;
- trigger a billable service automatically;
- download large runtimes or models without an explicit user action (the baseline has no model runtime).

Any proposal that changes these constraints requires explicit owner approval. The default remains ৳0 and non-AI.

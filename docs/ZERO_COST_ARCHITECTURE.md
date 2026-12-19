# Zero-Cost Architecture

## Architecture decision

Academic OS will use a **local-first static web architecture**. This is the only dependable baseline that avoids requiring a paid backend, paid database, paid hosting plan or paid AI API.

## Components

| Layer | Choice | Purpose |
|---|---|---|
| UI | React + TypeScript + Vite | Static web application |
| Styling | Tailwind CSS + accessible component primitives | Premium interface |
| Hosting | GitHub Pages | Static deployment |
| Persistence | IndexedDB via Dexie.js | Structured local records |
| File storage | IndexedDB / browser file APIs | Local attachments |
| Encryption | Web Crypto API | Optional encrypted local vault |
| Statistics | JavaScript statistical libraries | Local computation |
| Python option | Pyodide | Python-in-browser, where practical |
| Charts | Plotly.js | Interactive visualizations |
| AI | Ollama on user's own computer | Local inference, no API fee |
| Source control | GitHub Free | Public source repository |

## Data flow

1. React screens call module services.
2. Module services validate and normalize input.
3. Dexie repositories persist records in IndexedDB.
4. File blobs are stored locally and referenced by record IDs.
5. Statistics calculations run in the browser (or Pyodide worker).
6. AI requests go to the user's explicitly configured local Ollama endpoint.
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

## Local AI

- The app uses a provider adapter.
- Default provider: Ollama running on the user's computer.
- User chooses and downloads a model suitable for their hardware.
- The app checks connectivity and displays setup instructions.
- No model download or inference is performed silently.
- Browser-to-localhost connectivity and Ollama CORS configuration must be documented and tested.
- If the local model is unavailable, non-AI functionality remains available.
- No cloud AI fallback is enabled by default.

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
- require a paid AI API;
- require a paid hosting or database plan;
- require a paid domain;
- trigger a billable service automatically.

Any proposal that changes these constraints requires explicit owner approval. The default remains ৳0.

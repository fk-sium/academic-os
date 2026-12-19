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

The current target hardware is Windows with 8GB RAM and no dedicated GPU. Use the constrained CPU-only profile in `docs/LOCAL_AI_HARDWARE_PROFILE.md`.

- The app uses a provider adapter and a no-AI fallback.
- Ollama is optional and runs on the user's own computer.
- Start by testing a 1B–1.5B 4-bit model with a 2K context.
- A 2B–3B model is experimental only if memory headroom allows.
- Do not recommend 7B/8B models as the default on an 8GB Windows machine.
- One model and one active request at a time.
- Model download requires explicit user confirmation.
- Retrieval from IndexedDB happens before generation; send only a few relevant snippets.
- Statistical calculations are deterministic and local; AI only explains computed results.
- No cloud AI fallback is enabled.
- AI unavailability must not disable core product functionality.
- Browser-to-localhost connectivity and Ollama CORS configuration must be documented and tested.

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

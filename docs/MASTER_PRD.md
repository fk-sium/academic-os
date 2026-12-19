# Academic OS — Master PRD

**Version:** 1.1  
**Status:** Approved for implementation  
**Cost ceiling:** ৳0 — mandatory

## 1. Vision

Academic OS is a standalone, local-first academic workspace for a university student and independent researcher. It combines four distinct modules in one application: Research Lab, Statistics Lab, Knowledge Base, and Learning Hub.

Goal Tracker and Math Lab are separate applications. Academic OS must not integrate with, modify, or depend on either.

## 2. Product principles

- Zero recurring or one-time product cost.
- Local-first data ownership and exportability.
- Premium, minimal, dark-mode-first interface with light mode.
- AI assistance across all four modules, using local inference by default.
- Evidence-based research: never fabricate sources, citations, datasets, or findings.
- Beginner-friendly workflows and clear explanations.
- No feature is complete until it is tested.

## 3. Users and access

Initial release is single-user and personal. There is no institutional administration or multi-user collaboration in the initial scope.

The application will not pretend that a client-only local vault is server authentication. A local passphrase can encrypt the user's local vault, but it does not create an online account or remote identity service.

## 4. Modules

### A. Research Lab

- Research idea bank with tags, categories, feasibility and status.
- Research project workspaces with questions, objectives, milestones and linked materials.
- Literature manager with title, authors, year, venue, DOI, URL, abstract, methodology, sample, findings, limitations and personal notes.
- Literature review matrix with filtering, comparison and CSV export.
- Research design workspace for problem statements, objectives, questions, hypotheses, variables, conceptual frameworks, sampling and ethics.
- Research gap exploration that compares user-selected papers and labels AI suggestions as hypotheses requiring verification.
- Writing studio with structured sections, autosave, version history and export.
- Research journal.

### B. Statistics Lab

- CSV/XLSX import, preview, data types, missing-value and duplicate checks.
- Descriptive statistics: mean, median, mode, variance, standard deviation, quartiles, min/max and frequency tables.
- Inferential methods: correlation, regression, t-tests, ANOVA, chi-square and confidence intervals.
- Visualizations: histogram, bar, line, scatter and box plots.
- Analysis workspaces with saved configurations and reproducible results.
- Plain-language explanations of assumptions, p-values, confidence intervals, effect sizes and limitations.
- Exportable analysis reports.

Statistical test suggestions must account for study design, variable types and assumptions. Results must be reproducible and must not be invented by an LLM.

### C. Knowledge Base

- Rich-text/Markdown notes with autosave, tags and attachments.
- Course and subject libraries.
- Concept cards with definitions, examples and references.
- Links between notes, concepts, research projects, papers and learning resources.
- Business case study library.
- Searchable document text and source-grounded Q&A where feasible.

### D. Learning Hub

- Custom learning paths with objectives, prerequisites, modules and lessons.
- Course manager with provider, dates, URLs, notes and certificates.
- Skill tracker initially covering research methodology, academic writing, statistics, Python, SQL, Excel, data visualization, business analytics, critical thinking and communication.
- Practice centre with quizzes, exercises and case-based tasks.
- Learning journal and progress history.

## 5. Shared capabilities

- Dashboard and quick actions.
- Global search across local records.
- Local file manager and document preview where browser support allows.
- AI assistant with module-aware context.
- Import/export and backup/restore.
- Settings, theme and privacy controls.
- Cross-module links without merging module ownership or workflows.

## 6. AI requirements

AI must be available throughout the four modules through a provider adapter. The zero-cost default is a locally running Ollama service on the user's computer.

AI must:
- Explain concepts and user-provided material.
- Summarize selected documents.
- Help refine research questions and outlines.
- Suggest statistical methods with caveats.
- Explain actual computed statistical output.
- Generate practice questions and feedback.
- Answer from indexed user materials with source references when available.

AI must not:
- Invent references, DOIs, publications, quotations or research findings.
- Claim an unverified research gap is established fact.
- replace statistical computation with generated numbers.
- silently upload private files to an external service.

If local AI is unavailable, core application features must continue working. AI-dependent controls must explain that the local model is not connected.

## 7. Zero-cost and privacy constraints

- No Firebase Blaze or paid Firebase dependency.
- No paid hosting, database, AI API, domain, licence or subscription.
- GitHub Pages hosts only the static application.
- User records and files remain in browser-local storage by default.
- No private user data is committed to GitHub.
- No API keys or privileged secrets in frontend code.
- No automatic cloud sync in the initial release.
- Backups are user-controlled downloadable files.
- Any optional future service must be genuinely optional, free to use, and must not be required for core functionality.

## 8. Non-functional requirements

- Responsive desktop-first interface.
- Accessible contrast and keyboard navigation.
- Pagination/virtualization for large lists.
- Autosave with visible save status.
- Clear loading, empty, offline and error states.
- Input validation and safe file parsing.
- Local data export and restore.
- Unit tests for statistical calculations and data transformations.
- No misleading success states.

## 9. Acceptance criteria

The initial product is acceptable when:
1. It installs and builds using documented free tools.
2. It deploys as a static site on GitHub Pages.
3. All four modules have working create/read/update/archive workflows.
4. Records persist across reloads in the same browser profile.
5. Backup and restore work and are tested.
6. CSV data can be imported and basic statistics are computed locally.
7. AI can connect to a local Ollama instance without a paid API.
8. The app remains usable when AI is disconnected.
9. No paid service is required to build, host or use the baseline product.
10. No user data is exposed in the public repository.

## 10. Out of scope for initial release

- Institutional LMS and grading.
- Multi-user collaboration and supervisor accounts.
- Hosted cloud synchronization.
- Paid journal databases.
- Automated plagiarism detection.
- Automatic submission to journals.
- Guaranteed publication or scholarship outcomes.

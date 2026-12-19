# Academic OS — Master PRD

**Version:** 1.2  
**Status:** Approved for implementation  
**Cost ceiling:** ৳0 — mandatory  
**AI policy:** No AI features or AI dependencies

## 1. Vision

Academic OS is a standalone, local-first academic workspace for a university student and independent researcher. It combines four distinct modules in one application: Research Lab, Statistics Lab, Knowledge Base, and Learning Hub.

Goal Tracker and Math Lab are separate applications. Academic OS must not integrate with, modify, or depend on either.

## 2. Product principles

- Zero recurring or one-time product cost.
- No AI, LLM, local model, or AI API dependency.
- Local-first data ownership and exportability.
- Premium, minimal, dark-mode-first interface with light mode.
- Evidence-based research: never fabricate sources, citations, datasets, or findings.
- Beginner-friendly workflows and clear explanations.
- Deterministic, reproducible calculations.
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
- Research gap comparison tools that help the user compare selected papers; conclusions remain the user's responsibility and must be supported by evidence.
- Writing studio with structured sections, autosave, version history and export.
- Research journal.
- Citation formatting from user-entered bibliographic metadata, with clear style labels and editable output.

### B. Statistics Lab

- CSV/XLSX import, preview, data types, missing-value and duplicate checks.
- Descriptive statistics: mean, median, mode, variance, standard deviation, quartiles, min/max and frequency tables.
- Inferential methods: correlation, regression, t-tests, ANOVA, chi-square and confidence intervals.
- Visualizations: histogram, bar, line, scatter and box plots.
- Analysis workspaces with saved configurations and reproducible results.
- Plain-language, rule-based explanations of assumptions, p-values, confidence intervals, effect sizes and limitations.
- Exportable analysis reports.

Statistical test suggestions must account for study design, variable types and assumptions. Results must be reproducible and calculated by deterministic code, never invented.

### C. Knowledge Base

- Rich-text/Markdown notes with autosave, tags and attachments.
- Course and subject libraries.
- Concept cards with definitions, examples and references written or entered by the user.
- Links between notes, concepts, research projects, papers and learning resources.
- Business case study library.
- Searchable document text and source-linked manual lookup where feasible.

### D. Learning Hub

- Custom learning paths with objectives, prerequisites, modules and lessons.
- Course manager with provider, dates, URLs, notes and certificates.
- Skill tracker initially covering research methodology, academic writing, statistics, Python, SQL, Excel, data visualization, business analytics, critical thinking and communication.
- Practice centre with user-authored quizzes, question banks, exercises and case-based tasks.
- Learning journal and progress history.
- Rule-based quiz scoring and progress calculations.

## 5. Shared capabilities

- Dashboard and quick actions.
- Global search across local records.
- Local file manager and document preview where browser support allows.
- Import/export and backup/restore.
- Settings, theme and privacy controls.
- Cross-module links without merging module ownership or workflows.
- Templates, guided forms, checklists and rule-based helpers instead of AI-generated content.

## 6. Explicit non-AI scope

Academic OS will not include:
- AI assistants or chat interfaces.
- Ollama, local model runtimes, model downloads or inference connectors.
- Paid or free external AI APIs.
- AI-generated summaries, citations, research gaps, quizzes or statistical interpretations.
- Cloud AI fallback or automatic upload of academic content to AI providers.

Where a user needs explanations, the application will provide curated help text, worked examples, formulas, transparent rule-based guidance and links that the user chooses to open. Search results must identify the actual local records or source metadata they came from.

## 7. Zero-cost and privacy constraints

- No Firebase Blaze or paid Firebase dependency.
- No paid hosting, database, AI API, domain, licence or subscription.
- GitHub Pages hosts only the static application.
- User records and files remain in browser-local storage by default.
- No private user data is committed to GitHub.
- No API keys or privileged secrets in frontend code.
- No automatic cloud sync in the initial release.
- Backups are user-controlled downloadable files.
- No service may be introduced that can create a bill or require a subscription.

## 8. Non-functional requirements

- Responsive desktop-first interface.
- Accessible contrast and keyboard navigation.
- Pagination/virtualization for large lists.
- Autosave with visible save status.
- Clear loading, empty, offline and error states.
- Input validation and safe file parsing.
- Local data export and restore.
- Unit tests for statistical calculations and data transformations.
- Core workflows function without network access after the app has loaded, subject to browser storage and file API support.

## 9. Acceptance criteria

The initial product is acceptable when:
1. It installs and builds using documented free tools.
2. It deploys as a static site on GitHub Pages.
3. All four modules have working create/read/update/archive workflows.
4. Records persist across reloads in the same browser profile.
5. Backup and restore work and are tested.
6. CSV data can be imported and basic statistics are computed locally.
7. Search, templates and guided workflows work without AI.
8. No AI runtime, model, API key or AI service is required or downloaded.
9. No paid service is required to build, host or use the baseline product.
10. No user data is exposed in the public repository.

## 10. Out of scope for initial release

- Institutional LMS and grading.
- Multi-user collaboration and supervisor accounts.
- Hosted cloud synchronization.
- Paid journal databases.
- Automated plagiarism detection.
- Automatic submission to journals.
- AI-generated content of any kind.
- Guaranteed publication or scholarship outcomes.

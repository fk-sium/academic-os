# Academic OS — Build Status

Last updated: 2026-12-20

## Completed in repository

- [x] Repository initialized and zero-cost policy documented.
- [x] Non-AI product scope and local-first architecture documented.
- [x] React + TypeScript + Vite project scaffold and responsive dashboard.
- [x] Four-module navigation: Research Lab, Statistics Lab, Knowledge Base, Learning Hub.
- [x] Dexie / IndexedDB persistence for core records.
- [x] Research Lab: create, edit, archive, restore and permanently delete research ideas; area, question, feasibility, status and tags.
- [x] Knowledge Base: create, edit, archive, restore and permanently delete notes; subject, content and tags.
- [x] Learning Hub: create, edit, archive, restore and permanently delete learning paths; status, progress, target date and tags.
- [x] Statistics Lab: CSV import, dataset list, data preview, numeric-column selection and descriptive statistics (count, mean, median, mode, minimum, maximum, population variance and population standard deviation).
- [x] Global search across saved ideas, notes, learning paths and datasets.
- [x] JSON backup export and restore for local records, including literature records (backup format version 2; earlier backups without literature remain restorable).
- [x] Rebuild imported dataset CSV files with proper quoting for commas, quotes and line breaks.
- [x] Dark/light theme and responsive navigation.
- [x] GitHub Pages workflow configured.

## Known limitations / next development milestones

- [x] Verify production build for the core functional update (GitHub Actions TypeScript + Vite build passed on commit `af4112660ac36ea708a94411caa1b77a7957873f`).
- [ ] Enable GitHub Pages in repository settings and verify deployment. The latest build passed. Deployment still fails at the GitHub Pages deployment step with HTTP 404 because Pages has not been enabled in repository settings.
- [x] Research Lab: literature manager with bibliographic metadata, source links, abstract/summary, tags and archive/restore.
- [x] Research Lab: structured review matrix for method, key findings, limitations, relevance and include/maybe/exclude decision.
- [x] Research Lab: project workspaces with research question, objectives, methodology notes, dates, status, milestones and design templates (survey, case study, experiment, qualitative, mixed methods, secondary data).
- [x] Research Lab: project-linked writing drafts with section/status tracking and a dated research journal.
- [ ] Statistics Lab: XLSX import, missing-value/duplicate inspection, charts, correlation, regression, t-tests, ANOVA, chi-square and confidence intervals.
- [x] Knowledge Base: separate concept cards, course library and case-study records with summaries, content, categories, sources, tags and title-based links/backlinks.
- [ ] Knowledge Base: document text indexing.
- [x] Learning Hub: course manager with provider, course code, URL, status, progress and dates.
- [x] Learning Hub: skill tracker with current/target levels, progress, evidence and next action; learning journal with duration and takeaways.
- [ ] Learning Hub: quizzes and practice exercises.
- [x] JSON backup version 3 includes projects, writing drafts, research journal, knowledge resources, courses, skills and learning journal, in addition to previous records.
- [ ] Improve backup format for large files and add stronger restore validation / backup version migration.
- [ ] Add automated tests for CSV parsing, statistics and data migrations.
- [ ] Accessibility, large-dataset performance and browser-storage quota testing.
- [ ] Add a clear local-data reset and storage-usage screen.

## Current status

Research project, writing, research journal, knowledge library and learning tracker workflows have now been added alongside the earlier core modules. This is still not the complete PRD: the advanced workspaces and inferential statistics listed above remain planned. Build and deployment status must be confirmed from the latest GitHub Actions run before calling the current release verified.

## Non-negotiable product policy

- Total required cost: ৳0.
- No AI, AI APIs, model runtimes or model downloads.
- No paid hosting, database, domain, subscription or licence.
- No surprise billing or automatic paid upgrades.
- Local records remain in this browser unless the user exports them. Clearing browser data can remove records.

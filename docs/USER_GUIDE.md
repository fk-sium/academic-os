# Academic OS — First Functional Milestone User Guide

## Open the project

The source repository is:
https://github.com/fk-sium/academic-os

After GitHub Pages is enabled and deployment succeeds, the app will be available at:
https://fk-sium.github.io/academic-os/

## Where your data lives

Academic OS stores records in IndexedDB inside the browser profile on the device where you use it. It does not currently sync data between browsers or devices. Private records are not stored in the GitHub repository.

Do not clear browser site data unless you have exported a backup first. Use the sidebar's **Export backup** action regularly. Keep the downloaded JSON backup somewhere safe. **Restore backup** imports the records; matching IDs are updated and other records are retained.

## Research Lab

1. Open Research Lab.
2. Select **New idea**.
3. Enter a title, research area, research question, description, status, feasibility and optional tags.
4. Save the idea.
5. Use Edit to update it, Archive to hide it from the active list, View archive to restore it, or Delete to permanently remove it.

## Knowledge Base

1. Open Knowledge Base.
2. Select **New note**.
3. Enter a title, subject/course, note content and optional tags.
4. Save. Edit, archive, restore or delete notes from their cards.

## Learning Hub

1. Open Learning Hub.
2. Select **New learning path**.
3. Enter a title, description, status, progress percentage, optional target date and tags.
4. Update the progress percentage as you learn.

## Statistics Lab

1. Prepare a CSV file with one header row. Each following row should contain one observation.
2. Open Statistics Lab and choose **Import CSV**.
3. Select a dataset from the list.
4. Choose a column. Numeric cells are used for descriptive summaries; blank and non-numeric cells are excluded.
5. Review count, mean, median, mode, minimum, maximum, population variance and population standard deviation.
6. Review the data preview or download the original CSV.

### Current Statistics Lab limitations

- CSV import is supported in this milestone; XLSX import is not yet implemented.
- Correlation and simple linear regression are exploratory summaries; inferential tests and confidence intervals are not yet available. A histogram is provided; scatterplots are still planned.
- Variance and standard deviation use population formulas (divide by N).
- Missing and non-numeric values are excluded from numeric summaries.
- Correlation does not establish causation. These summaries do not choose a statistical test for your study design.

## Global search

Use the search box in the top bar to search titles and short details across the original core records. The Literature Manager, Research workspace, Knowledge Library and Learning workspace also have their own filters within each section.

## Important safety notes

- This is an early functional milestone, not the finished PRD.
- Keep backups. Browser storage is not a substitute for a separate backup.
- Avoid importing sensitive data on a shared computer.
- Do not store passwords or other secrets in notes.
- Academic OS is intentionally non-AI and requires no AI model, AI API, subscription or paid service.


## Research Lab — literature manager

1. Open **Research Lab** and scroll below your research ideas to **Literature manager**.
2. Select **Add source** to save a journal paper, article, report, book chapter or other source.
3. Record the title, authors, year, journal/publisher, DOI or URL, and abstract/summary.
4. Add your review notes: research method, key findings, limitations and relevance.
5. Set a decision: Include, Maybe, Exclude or Not decided. This is a personal screening aid, not an automated systematic-review protocol.
6. Use **Review / edit** to update a source. Use the search box to find sources by title, author, publication, findings or tags.
7. Archive sources you do not want in the active list. The archive can be restored later; Delete permanently removes the record.

Literature records are stored in this browser's IndexedDB. Include them in your regular JSON backup. The product does not fetch paywalled papers or automatically download source documents.


### Backups and literature records

The current JSON backup includes your literature library as well as ideas, notes, learning paths and dataset tables. Version 1 backups made before the literature manager was added can still be restored; they simply contain no literature records. Restore merges records by ID and keeps unrelated records already in the browser.


## Research projects, Writing Studio and Research Journal

1. In Research Lab, scroll below the Literature Manager to **Research workspace**.
2. Under **Projects**, create a project and record its research area, question, objectives, methodology notes, design template, dates and milestones. Milestones are currently stored as a simple line-by-line checklist text field.
3. Under **Writing Studio**, create drafts for sections such as Introduction, Literature Review, Methodology, Results and Discussion. Optionally link each draft to a project and set its status.
4. Under **Research Journal**, record dated ideas, progress updates, reflections and decisions. Entries can be linked to a project.

## Knowledge Library

Below your regular notes in Knowledge Base, use the three tabs:
- **Concept cards** for definitions, explanations and examples.
- **Course library** for course summaries, codes and resource links.
- **Case studies** for real-world examples, analysis and takeaways.

You can link entries by entering the exact titles of existing library items, separated by commas. The cards show outgoing links and backlinks. Rename a linked item carefully: links are stored by record ID, so existing links remain attached.

## Learning workspace

Below your learning paths in Learning Hub:
- **Course manager** records providers, course codes, links, status, progress and target dates.
- **Skill tracker** records current level, target level, progress, evidence and next action.
- **Learning journal** records a dated study session, related skill, minutes spent and key takeaway.

## Backup version 3

New backups now include research projects, writing drafts, research journal entries, knowledge library entries, courses, skills and learning journal entries. Keep exporting backups after important changes. Restoring merges records by ID and does not delete unrelated records already stored in the browser.

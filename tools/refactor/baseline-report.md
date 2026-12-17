# Refactor audit — baseline v3, after round 2

Generated 2026-12-17 from `refactor/round-2`, replacing the v2 baseline (as last re-read by the code quality check on 17 Dec 2026).

Designs: no design index (`docs/design/widgets.json`) exists and no catalogue is set in `rules.json`, so the brand and widget checks are *not set up*; the site was never checked against the brand or the widgets against their sheets. They are run by `widget-design` (*"Check the site against the brand"*, *"Check the widgets against their designs"*); a round reports them and does not run them.

Kit: on v1.71.3, the latest released (`tools/refactor/bring_kit_up_to_date.sh`), so nothing was carried. Duplication was measured this round.

## Headline

**Code quality score 80.4% → 83.5%.** **31 of 231 source files are over the 100-line limit (13.4%)**, down from 36 of 198; the worst file is 333 lines (`src/lib/content/pages.ts`), down from 447.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **79.1%** | **60** | |
| Files over the line limit | 31 in 231 files | 73.2% | 10 | 50% of files |
| Worst file, in limits over | 2.33 | 74.1% | 5 | 9 |
| Functions over the line limit | 8 in 230 functions | 86.1% | 8 | 25% of functions |
| Else blocks | 5 in 380 branches | 97.4% | 5 | 50% of branches |
| Duplication % | 1.26 | 93.7% | 8 | 20 |
| Explanatory comment lines | 108 in 16.11 thousand lines | 86.6% | 4 | 50 per thousand lines |
| Inline magic values | 218 in 16.11 thousand lines | 32.3% | 4 | 20 per thousand lines |
| Orphan components and functions | 11 in 330 components and functions | 66.7% | 4 | 10% of components and functions |
| Long member chain lines | 87 in 16.11 thousand lines | 82.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 185 in 16.11 thousand lines | 61.7% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 230 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 65 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **88.6%** | **20** | |
| Conditions with calls tangled inside calls | 3 in 380 branches | 96.8% | 8 | 25% of branches |
| Conditions compared to a raw literal | 32 in 380 branches | 66.3% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 230 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **not measured** | **0** | |
| Markup written by hand where a widget should be | not measured | not measured | — | 50% of widget slots |
| **Input validation** | | **not measured** | **0** | |
| Doors that write without checking their input against the columns | not measured | not measured | — | 50% of write doors |
| **Connector coverage** | | **not measured** | **0** | |
| Commands the site offers that the connector does not | not measured | not measured | — | 50% of site commands |
| Commands the connector offers that the site does not | not measured | not measured | — | 50% of connector commands |
| **Story** | | **not measured** | **0** | |
| Places the code does not read as its story | not measured | not measured | — | 5 per thousand lines read |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 31, totalFiles: 231, totalLines: 16106, worstFileLines: 333, worstFileTimesOverLimit: 2.33 |
| functionShape | limit: 30, functionsOverLimit: 8, totalFunctions: 230, elseBlocks: 5, ifBlocks: 380, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 19, duplicatedLines: 301, totalLines: 23833, duplicatedPercentage: 1.26 |
| naming | bannedAbbreviationHits: 152, unprefixedBooleans: 36 |
| comments | explanatoryCommentLines: 108, filesWithComments: 45, taskMarkers: 0 |
| magicValues | inlineHexColours: 216, inlineStyleAttributes: 2, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 87, deeplyIndentedLines: 185, overlongLines: 96, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 3, literalComparisonLines: 32, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 230 |
| designPatterns | roleFamilies: 9, predictedFiles: 65, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 33, components: 100, orphanComponents: 11, averagePageLines: 117 |
| siteDefinition | skipped: no siteDefinition catalogue in rules.json |
| inputValidation | schemaTables: 11, limitedColumns: 0, writeDoors: 0, unvalidatedDoors: 0, looserLimits: 0 |
| connectorCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| siteCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| story | skipped: no readability reading yet: say "Run the readability test" to take one |
| fileAreas | totalFiles: 563, frontend: 258, tooling: 137, backend: 45, shared: 38, docs: 28, tests: 25, infrastructure: 12, database: 11, api: 7, other: 2 |

## Round 2 — the five longest admin views

The round took the plan's first five steps, all Pass 2 component breakouts, in order. The site goes offline on 15 January 2027, so the round was kept to those five. Each new component carries its own markup, the scoped styles its markup uses (unused selectors pruned) and the functions only it calls; behaviour is unchanged, `npm run check` had no errors after each step and `npm run build` passed at the end.

- **`src/routes/admin/+page.svelte` 447 → 74**: the database warning, the enquiries card with its inbox state line, the recent enquiries (taking `when`) and the content tiles became components in `src/lib/components/admin/dashboard/`. The tiles' definitions moved to `src/lib/admin/dashboardSections.ts` as a table with the count each reads, so no function carries the 64-line list.
- **`src/routes/admin/projects/[id]/+page.svelte` 383 → 77**: the editor form with its text, listing and visibility fields, the gallery with each photo, the upload form and the remove form, and the delete form became components in `src/lib/components/admin/projects/`.
- **`src/routes/admin/brochure/[id]/+page.svelte` 378 → 37**: the heading with its rename form and status actions, the page adders, the page list with each page (taking `pageTitle`) and its row actions, and the delete form became components in `src/lib/components/admin/brochure/`.
- **`src/routes/admin/brochure/+page.svelte` 310 → 85**: the setup notice, the create form, and each brochure row (taking `fmtDate`) with its actions became components; the `showCreate` toggle stays on the page, which owns the button.
- **`src/routes/admin/content/[page]/+page.svelte` 300 → 64**: the notices, the editor form with the field values and their re-sync on save or navigation (the state only the form touches), each field with its heading (taking `changed` and `rows`), and the reset form became components in `src/lib/components/admin/content/`.
- **Put back**: none.
- **Held**: functions over the limit 8, else blocks 5, explanatory comment lines 108, inline hex colours 216, orphan components 11, tangled conditions 3, literal comparisons 32; long member chains 93 → 87 and deeply indented lines 273 → 185 fell.
- **Division signature**: source files 198 → 231 as five views became 33 components and one module; duplication 1.43% → 1.26% fell rather than rose, though the form-field styles each fields component carries (`label`, `input`) repeat the page's own, as the testimonial fields from round 1 already do.

## The journey so far

| Figure | v1 | v2 | v3 |
| --- | --- | --- | --- |
| Code quality score | 71.6% | 81.2% | **83.5%** |
| Worst file | 1,048 | 447 | **333** |
| Average page length | 256 | 158 | **117** |
| Duplication % | 1.27 | 1.36 † | **1.26** |
| Else blocks | 10 | 6 | **5** |
| Functions over the limit | 11 | 11 | **8** |
| Files over the limit | 42 of 156 | 37 of 226 | **31** of 231 |

v2 is the round-1 baseline; the v2 → v3 column starts from the code quality check's reading of 17 Dec 2026 (80.4%, 36 of 198 files), which re-measured the repository under kit 1.71.3.

## Worst files by length

| File | Lines |
| --- | --- |
| src/lib/content/pages.ts | 333 |
| src/lib/brochure/defaults.ts | 321 |
| src/lib/brochure/templates.ts | 303 |
| src/lib/server/db.ts | 301 |
| src/lib/server/brochures.ts | 300 |
| src/routes/admin/badges/+page.svelte | 298 |
| src/routes/admin/slideshow/+page.svelte | 288 |
| src/lib/data/projects.ts | 269 |
| src/routes/+page.svelte | 247 |
| src/routes/admin/rtw/+page.svelte | 247 |
| src/lib/components/admin/ImagePicker.svelte | 243 |
| src/routes/admin/projects/+page.svelte | 232 |
| src/routes/admin/+layout.svelte | 216 |
| src/routes/about/+page.svelte | 195 |
| src/routes/admin/staff/[id]/+page.svelte | 195 |

## Next round, named

1. Break `src/routes/admin/badges/+page.svelte` (298 lines) into components.
2. Break `src/routes/admin/slideshow/+page.svelte` (288 lines) into components.
3. Break `src/routes/+page.svelte` (247 lines) into components.
4. Break `src/routes/admin/rtw/+page.svelte` (247 lines) into components.
5. Break `src/lib/components/admin/ImagePicker.svelte` (243 lines) into components.

The worst file is now `src/lib/content/pages.ts` (333 lines), the page text definitions, which Pass 4 divides once the views are done.

# Refactor audit

Generated 2026-12-17 00:26 UTC.

## Headline

**Code quality score 80.4%.** **36 of 198 source files are over the 100-line limit (18.2%)**; the worst file is 447 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **74.5%** | **60** | |
| Files over the line limit | 36 in 198 files | 63.6% | 10 | 50% of files |
| Worst file, in limits over | 3.47 | 61.4% | 5 | 9 |
| Functions over the line limit | 8 in 229 functions | 86.0% | 8 | 25% of functions |
| Else blocks | 5 in 379 branches | 97.4% | 5 | 50% of branches |
| Duplication % | 1.43 | 92.8% | 8 | 20 |
| Explanatory comment lines | 108 in 15.66 thousand lines | 86.2% | 4 | 50 per thousand lines |
| Inline magic values | 218 in 15.66 thousand lines | 30.4% | 4 | 20 per thousand lines |
| Orphan components and functions | 11 in 297 components and functions | 63.0% | 4 | 10% of components and functions |
| Long member chain lines | 93 in 15.66 thousand lines | 80.2% | 4 | 30 per thousand lines |
| Deeply indented lines | 273 in 15.66 thousand lines | 41.9% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 229 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 65 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **88.6%** | **20** | |
| Conditions with calls tangled inside calls | 3 in 379 branches | 96.8% | 8 | 25% of branches |
| Conditions compared to a raw literal | 32 in 379 branches | 66.2% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 229 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **not measured** | **0** | |
| Markup written by hand where a widget should be | not measured | not measured | — | 50% of widget slots |
| **Input validation** | | **not measured** | **0** | |
| Doors that write without checking their input against the columns | not measured | not measured | — | 50% of write doors |
| **Connector coverage** | | **not measured** | **0** | |
| Commands the site offers that the connector does not | not measured | not measured | — | 50% of site commands |
| Commands the connector offers that the site does not | not measured | not measured | — | 50% of connector commands |
| **Story** | | **not measured** | **0** | |
| Places the code does not read as its story | not measured | not measured | — | 5 per thousand lines read |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## The repository by area

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| frontend | 226 | 111 | 10,545 |
| tooling | 133 | 0 | 0 |
| backend | 45 | 45 | 2,885 |
| shared | 37 | 35 | 2,041 |
| docs | 27 | 0 | 0 |
| tests | 24 | 0 | 0 |
| infrastructure | 12 | 0 | 0 |
| database | 11 | 0 | 0 |
| api | 7 | 7 | 185 |
| other | 2 | 0 | 0 |
| **whole repository** | **524** | **198** | **15,656** |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 36, totalFiles: 198, totalLines: 15656, worstFileLines: 447, worstFileTimesOverLimit: 3.47 |
| functionShape | limit: 30, functionsOverLimit: 8, totalFunctions: 229, elseBlocks: 5, ifBlocks: 379, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 21, duplicatedLines: 336, totalLines: 23431, duplicatedPercentage: 1.43 |
| naming | bannedAbbreviationHits: 150, unprefixedBooleans: 36 |
| comments | explanatoryCommentLines: 108, filesWithComments: 45, taskMarkers: 0 |
| magicValues | inlineHexColours: 216, inlineStyleAttributes: 2, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 93, deeplyIndentedLines: 273, overlongLines: 96, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 3, literalComparisonLines: 32, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 229 |
| designPatterns | roleFamilies: 7, predictedFiles: 65, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 33, components: 68, orphanComponents: 11, averagePageLines: 161 |
| siteDefinition | skipped: no siteDefinition catalogue in rules.json |
| inputValidation | schemaTables: 11, limitedColumns: 0, writeDoors: 0, unvalidatedDoors: 0, looserLimits: 0 |
| connectorCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| siteCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| story | skipped: no readability reading yet: say "Run the readability test" to take one |
| fileAreas | totalFiles: 524, frontend: 226, tooling: 133, backend: 45, shared: 37, docs: 27, tests: 24, infrastructure: 12, database: 11, api: 7, other: 2 |

## Against the baseline

| Ratcheted figure | Baseline | Now | Verdict |
| --- | --- | --- | --- |
| code quality score | 80.4% | 80.4% | — |
| fileLength.filesOverLimit | 36 | 36 | held |
| fileLength.worstFileLines | 447 | 447 | held |
| functionShape.functionsOverLimit | 8 | 8 | held |
| functionShape.elseBlocks | 5 | 5 | held |
| duplication.duplicatedPercentage | 1.43 | 1.43 | held |
| comments.explanatoryCommentLines | 108 | 108 | held |
| magicValues.inlineHexColours | 216 | 216 | held |
| inventory.orphanComponents | 11 | 11 | held |
| orphans.orphanFunctions | 0 | 0 | held |
| prose.longMemberChainLines | 93 | 93 | held |
| prose.deeplyIndentedLines | 273 | 273 | held |
| functionNames.overlongFunctionNames | 0 | 0 | held |
| accessorNames.gluedAccessorNames | 0 | 0 | held |
| conditions.tangledConditionLines | 3 | 3 | held |
| conditions.literalComparisonLines | 32 | 32 | held |
| designPatterns.predictedFilesMissing | 0 | 0 | held |
| siteDefinition.handRolledElements | None | None | — |
| siteDefinition.boxedContentWidgets | None | None | — |
| inputValidation.unvalidatedDoors | 0 | 0 | held |
| inputValidation.looserLimits | 0 | 0 | held |
| connectorCoverage.commandsWithoutConnector | None | None | — |
| siteCoverage.commandsWithoutSite | None | None | — |

## Worst files by length

| File | Lines |
| --- | --- |
| src/routes/admin/+page.svelte | 447 |
| src/routes/admin/projects/[id]/+page.svelte | 383 |
| src/routes/admin/brochure/[id]/+page.svelte | 378 |
| src/lib/content/pages.ts | 333 |
| src/lib/brochure/defaults.ts | 321 |
| src/routes/admin/brochure/+page.svelte | 310 |
| src/lib/brochure/templates.ts | 303 |
| src/lib/server/db.ts | 301 |
| src/lib/server/brochures.ts | 300 |
| src/routes/admin/content/[page]/+page.svelte | 300 |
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

Full detail, including every offender list, is in `audit.json`.

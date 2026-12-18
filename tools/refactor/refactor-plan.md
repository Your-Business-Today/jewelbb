# Refactoring plan

Written by the code quality check at a score of 83.5%. These are the steps a refactor of this repository follows, in this order; a round takes the next steps from the top. The plan is measured, so a finished step is gone the next time the check runs. The facts are measured; the judgement is the round's.

## The order

**Pass 2 — Component breakout**

1. Break `src/routes/admin/badges/+page.svelte` (298 lines) into components. Component-sized blocks: lines 37–94 (58 lines); lines 97–109 (13 lines).
2. Break `src/routes/admin/slideshow/+page.svelte` (288 lines) into components. Component-sized blocks: lines 64–121 (58 lines).
3. Break `src/routes/+page.svelte` (247 lines) into components. Component-sized blocks: lines 45–58 (14 lines); lines 61–76 (16 lines); lines 79–98 (20 lines); lines 101–116 (16 lines).
4. Break `src/routes/admin/rtw/+page.svelte` (247 lines) into components. Component-sized blocks: lines 38–112 (75 lines, taking ukDate, ukDateTime, outcomeClass).
5. Break `src/lib/components/admin/ImagePicker.svelte` (243 lines) into components. Component-sized blocks: lines 64–130 (67 lines, taking pick, uploadFiles).
6. Break `src/routes/admin/projects/+page.svelte` (232 lines) into components. Component-sized blocks: lines 24–79 (56 lines).
7. Break `src/routes/admin/+layout.svelte` (216 lines) into components. Component-sized blocks: lines 30–62 (33 lines, taking isActive).
8. Break `src/routes/about/+page.svelte` (195 lines) into components. Component-sized blocks: lines 24–35 (12 lines); lines 37–57 (21 lines); lines 59–80 (22 lines).
9. Break `src/routes/admin/staff/[id]/+page.svelte` (195 lines) into components. Component-sized blocks: lines 21–55 (35 lines).
10. Break `src/lib/components/HeroSlideshow.svelte` (184 lines) into components. Component-sized blocks: lines 39–78 (40 lines, taking go).
11. Break `src/lib/components/Header.svelte` (169 lines) into components. Component-sized blocks: lines 14–49 (36 lines).
12. Break `src/lib/components/Footer.svelte` (165 lines) into components. Component-sized blocks: lines 14–68 (55 lines).
13. Break `src/lib/components/brochure/PageProjectDetail.svelte` (155 lines) into components. Component-sized blocks: lines 15–57 (43 lines).
14. Break `src/lib/components/Gallery.svelte` (145 lines) into components. Component-sized blocks: lines 42–60 (19 lines).
15. Break `src/lib/components/brochure/PageBackCover.svelte` (140 lines) into components. Component-sized blocks: lines 6–47 (42 lines).
16. Break `src/routes/portfolio/+page.svelte` (139 lines) into components. Component-sized blocks: lines 19–39 (21 lines); lines 41–58 (18 lines).
17. Break `src/routes/contact/+page.svelte` (138 lines) into components. Component-sized blocks: lines 46–82 (37 lines).
18. Break `src/routes/admin/login/+page.svelte` (134 lines) into components. Component-sized blocks: lines 13–61 (49 lines).
19. Break `src/lib/components/brochure/PageTeam.svelte` (127 lines) into components. Component-sized blocks: lines 14–44 (31 lines).
20. Break `src/routes/post/[slug]/+page.svelte` (125 lines) into components. Component-sized blocks: lines 24–61 (38 lines).
21. Break `src/routes/admin/content/+page.svelte` (117 lines) into components. Component-sized blocks: lines 25–40 (16 lines).
22. Break `src/routes/[area]/+page.svelte` (111 lines) into components. Component-sized blocks: lines 18–32 (15 lines); lines 42–54 (13 lines).
23. Break `src/routes/admin/staff/+page.svelte` (102 lines) into components. Component-sized blocks: lines 18–40 (23 lines).

**Pass 3 — Utility function identification**

24. Remove the 11 components and functions nothing calls. Listed in audit.json under details.orphans and details.inventory.offenders.orphans; confirm each has no caller before it goes.

**Pass 4 — Design pattern identification**

25. Divide `src/lib/content/pages.ts` (333 lines) into the units its pattern names. 7 functions; the longest is 12 lines.
26. Divide `src/lib/brochure/defaults.ts` (321 lines) into the units its pattern names. 1 functions; the longest is 300 lines.
27. Divide `src/lib/brochure/templates.ts` (303 lines) into the units its pattern names. 1 functions; the longest is 3 lines.
28. Divide `src/lib/server/db.ts` (301 lines) into the units its pattern names. 17 functions; the longest is 22 lines.
29. Divide `src/lib/server/brochures.ts` (300 lines) into the units its pattern names. 19 functions; the longest is 41 lines.
30. Divide `src/lib/data/projects.ts` (269 lines) into the units its pattern names. 0 functions; the longest is 0 lines.
31. Divide `src/routes/admin/projects/[id]/+page.server.ts` (144 lines) into the units its pattern names. 3 functions; the longest is 8 lines.
32. Divide `src/lib/server/auth.ts` (134 lines) into the units its pattern names. 13 functions; the longest is 13 lines.

**Pass 5 — The sweep to zero**

33. Inline magic values: 218 to zero. Scores 32.3% at weight 4; the offenders are in audit.json under details.magicValues, fifty at a time.
34. Deeply indented lines: 185 to zero. Scores 61.7% at weight 4; the offenders are in audit.json under details.prose, fifty at a time.
35. Conditions compared to a raw literal: 32 to zero. Scores 66.3% at weight 6; the offenders are in audit.json under details.conditions, fifty at a time.
36. Long member chain lines: 87 to zero. Scores 82.0% at weight 4; the offenders are in audit.json under details.prose, fifty at a time.
37. Functions over the line limit: 8 to zero. Scores 86.1% at weight 8; the offenders are in audit.json under details.functionShape, fifty at a time.
38. Explanatory comment lines: 108 to zero. Scores 86.6% at weight 4; the offenders are in audit.json under details.comments, fifty at a time.
39. Duplication %: 1.26 to zero. Scores 93.7% at weight 8; the offenders are in audit.json under details.duplication, fifty at a time.
40. Conditions with calls tangled inside calls: 3 to zero. Scores 96.8% at weight 8; the offenders are in audit.json under details.conditions, fifty at a time.
41. Else blocks: 5 to zero. Scores 97.4% at weight 5; the offenders are in audit.json under details.functionShape, fifty at a time.

## The detail behind the first targets

### `src/lib/content/pages.ts` — 333 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| seo | 35 | 12 | — | — |
| hero | 48 | 7 | — | — |
| getContentPage | 291 | 3 | `src/routes/admin/content/[page]/+page.server.ts` | — |
| pageText | 296 | 12 | `src/lib/components/CtaBand.svelte`, `src/routes/+page.svelte`, `src/routes/about/+page.svelte`, `src/routes/blog/+page.svelte` +4 | — |
| servicesWithText | 310 | 8 | `src/routes/+page.svelte`, `src/routes/services/+page.svelte` | — |
| paragraphs | 320 | 6 | `src/routes/about/+page.svelte`, `src/routes/blog/+page.svelte`, `src/routes/contact/+page.svelte`, `src/routes/ourcommunity/+page.svelte` +2 | — |
| lines | 328 | 6 | `src/routes/about/+page.svelte` | — |

### `src/lib/brochure/defaults.ts` — 321 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| defaultBrochurePages | 22 | 300 | `src/lib/server/brochures.ts` | — |

### `src/lib/brochure/templates.ts` — 303 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| templateName | 297 | 3 | `src/lib/components/admin/brochure/BrochurePageItem.svelte` | — |

### `src/lib/server/db.ts` — 301 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| baseUrl | 113 | 3 | — | — |
| serviceKey | 117 | 3 | — | — |
| dbConfigured | 121 | 3 | `src/lib/server/badges.ts`, `src/lib/server/brochures.ts`, `src/lib/server/calculator.ts`, `src/lib/server/content.ts` +20 | — |
| headers | 125 | 8 | — | — |
| restUrl | 134 | 3 | — | — |
| check | 138 | 7 | — | — |
| dbSelect | 146 | 5 | `src/lib/server/badges.ts`, `src/lib/server/brochures.ts`, `src/lib/server/calculator.ts`, `src/lib/server/content.ts` +17 | — |
| dbCount | 153 | 10 | `src/routes/admin/+layout.server.ts`, `src/routes/admin/+page.server.ts`, `src/routes/admin/enquiries/+page.server.ts`, `src/routes/admin/rtw/+page.server.ts` | — |
| dbInsert | 164 | 10 | `src/lib/server/brochures.ts`, `src/lib/server/login-attempts.ts`, `src/routes/admin/badges/+page.server.ts`, `src/routes/admin/projects/+page.server.ts` +3 | — |
| dbUpdate | 175 | 12 | `src/lib/server/brochures.ts`, `src/routes/admin/badges/+page.server.ts`, `src/routes/admin/brochure/[id]/+page.server.ts`, `src/routes/admin/enquiries/+page.server.ts` +5 | — |
| dbUpdateWhere | 189 | 12 | `src/lib/server/brochures.ts` | — |
| dbUpsert | 203 | 15 | `src/routes/admin/calculator/+page.server.ts`, `src/routes/admin/content/[page]/+page.server.ts` | — |
| dbDelete | 219 | 7 | `src/lib/server/brochures.ts`, `src/routes/admin/badges/+page.server.ts`, `src/routes/admin/enquiries/+page.server.ts`, `src/routes/admin/projects/[id]/+page.server.ts` +3 | — |
| dbDeleteWhere | 231 | 8 | `src/lib/server/login-attempts.ts`, `src/routes/admin/calculator/+page.server.ts`, `src/routes/admin/content/[page]/+page.server.ts` | — |
| storageSignedUpload | 246 | 19 | `src/routes/admin/api/media/+server.ts` | — |
| storageList | 267 | 22 | `src/lib/server/brochures.ts` | — |
| storageUpload | 291 | 11 | `src/routes/admin/badges/+page.server.ts`, `src/routes/admin/projects/[id]/+page.server.ts`, `src/routes/admin/staff/[id]/+page.server.ts` | — |

### `src/lib/server/brochures.ts` — 300 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| listBrochures | 33 | 9 | `src/routes/admin/brochure/+page.server.ts` | — |
| getBrochure | 43 | 12 | `src/routes/admin/brochure/[id]/+page.server.ts`, `src/routes/admin/brochure/[id]/page/[pageId]/+page.server.ts`, `src/routes/admin/brochure/[id]/pdf/+server.ts`, `src/routes/brochure/print/[id]/+page.server.ts` | — |
| getActiveBrochure | 57 | 14 | `src/routes/brochure/+page.server.ts`, `src/routes/brochure/pdf/+server.ts` | — |
| fallbackBrochure | 73 | 20 | `src/routes/brochure/+page.server.ts`, `src/routes/brochure/print/[id]/+page.server.ts` | — |
| createBrochure | 96 | 18 | `src/routes/admin/brochure/+page.server.ts` | — |
| duplicateBrochure | 115 | 17 | `src/routes/admin/brochure/+page.server.ts` | — |
| touchBrochure | 133 | 3 | — | — |
| setActiveBrochure | 138 | 4 | `src/routes/admin/brochure/+page.server.ts`, `src/routes/admin/brochure/[id]/+page.server.ts` | — |
| setDraftBrochure | 143 | 3 | `src/routes/admin/brochure/+page.server.ts`, `src/routes/admin/brochure/[id]/+page.server.ts` | — |
| deleteBrochure | 147 | 3 | `src/routes/admin/brochure/+page.server.ts`, `src/routes/admin/brochure/[id]/+page.server.ts` | — |
| nextSortOrder | 153 | 3 | — | — |
| addPage | 157 | 16 | `src/routes/admin/brochure/[id]/+page.server.ts` | — |
| addProjectPages | 179 | 41 | `src/routes/admin/brochure/[id]/+page.server.ts` | — |
| updatePage | 221 | 8 | `src/routes/admin/brochure/[id]/page/[pageId]/+page.server.ts` | — |
| deletePage | 230 | 4 | `src/routes/admin/brochure/[id]/+page.server.ts`, `src/routes/admin/brochure/[id]/page/[pageId]/+page.server.ts` | — |
| duplicatePage | 235 | 12 | `src/routes/admin/brochure/[id]/+page.server.ts` | — |
| movePage | 249 | 18 | `src/routes/admin/brochure/[id]/+page.server.ts` | — |
| siteImageLibrary | 276 | 14 | `src/routes/admin/brochure/[id]/page/[pageId]/+page.server.ts`, `src/routes/admin/slideshow/+page.server.ts` | — |
| uploadedImageLibrary | 292 | 9 | `src/routes/admin/brochure/[id]/page/[pageId]/+page.server.ts`, `src/routes/admin/slideshow/+page.server.ts` | — |

### `src/routes/admin/badges/+page.svelte` — 298 lines

| Block opens with | Lines | Range | Functions that move with it |
| --- | --- | --- | --- |
| `{#if data.badges.length === 0}` | 58 | 37–94 | — |
| `<form class="card add" method="POST" action="?/create" enctype="multipart/form-d` | 13 | 97–109 | — |

### `src/routes/admin/slideshow/+page.svelte` — 288 lines

| Block opens with | Lines | Range | Functions that move with it |
| --- | --- | --- | --- |
| `<ul class="list">` | 58 | 64–121 | — |

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| onpick | 16 | 5 | — | — |

### `src/lib/data/projects.ts` — 269 lines

### `src/routes/+page.svelte` — 247 lines

| Block opens with | Lines | Range | Functions that move with it |
| --- | --- | --- | --- |
| `<section class="hero">` | 14 | 45–58 | — |
| `<section class="section">` | 16 | 61–76 | — |
| `<section class="section section--tint">` | 20 | 79–98 | — |
| `{#if data.testimonials.length > 0}` | 16 | 101–116 | — |

### `src/routes/admin/rtw/+page.svelte` — 247 lines

| Block opens with | Lines | Range | Functions that move with it |
| --- | --- | --- | --- |
| `{#if !data.configured}` | 75 | 38–112 | ukDate, ukDateTime, outcomeClass |

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| ukDate | 4 | 5 | — | — |
| ukDateTime | 10 | 7 | — | — |
| outcomeClass | 18 | 5 | — | — |

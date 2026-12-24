# PreVita — nutrition tracking with transparent, evidence-based assessment

> **Showcase repository.** This repo contains documentation, screenshots and a few small code samples only.
> The full source code is **private**. © 2026 Youssef Abdelhafeaz Abdelraheem. **All rights reserved.** No licence is granted: you may not copy, modify, redistribute or reuse anything in this repository without written permission.

PreVita is a mobile app (React Native / Expo) that helps a person log meals, see how their intake compares with published dietary reference values, and keep gut-related symptoms and lab results in one place. It works offline first (local SQLite) and calls AI only through authenticated server-side functions.

It is **not a medical device** and does not diagnose or treat anything.

## The problem

Most nutrition apps show a single opaque "score" and hide missing data. Missing food entries get counted as zero, one logged meal can swing a result, and health claims are rarely tied to a source. PreVita's goal is the opposite: show what was actually measured, say when there is not enough data, and cite the evidence behind every indicator.

## What works today

Verified by automated tests unless noted as "device pending".

- **Nutrition assessment** — per-nutrient adequacy against Dietary Reference Intakes (by sex and age band), upper limits where they apply, local-calendar-day handling, unit conversion. Incomplete days are marked, never treated as zero.
- **Food search** — USDA FoodData Central through a server-side proxy; basic foods ranked above prepared dishes; foods without energy data are hidden from search; 159 Arabic and English aliases map to English USDA queries.
- **Gut Health page** — six dietary-pattern indicators (plant variety, fibre intake, fibre sources, legume days, whole-grain days, fermented-food days), each with a reliability state. There is deliberately **no overall score** and no microbiome claim. A separate symptom timeline uses the Bristol stool scale.
- **Lab records** — manual entry, or photo/PDF extraction by an AI model with mandatory user review before saving. Photo/PDF extraction is tested locally with mocks; **device verification pending**.
- **Weekly PDF report**, reminders, and sync with a cloud database.

## Tech stack

| Area | Tools |
|---|---|
| App | TypeScript (strict), React Native 0.88, Expo SDK 58, React 19, React Navigation 7, Zustand 5 |
| Local data | expo-sqlite (offline first) |
| Backend | Supabase: Auth, Postgres with row-level security, Edge Functions (Deno) |
| AI | Gemini (`gemini-2.5-flash`) via Edge Functions, used for lab extraction and short text insights |
| Food data | USDA FoodData Central |
| Testing | Jest, React Native Testing Library |

## Architecture

```mermaid
flowchart LR
    U[User] --> A[Mobile app<br/>React Native / Expo]
    A <--> L[(Local SQLite<br/>food log, labs, check-ins)]
    A -->|session token only| E[Supabase Edge Functions]
    E --> G[Gemini API<br/>lab extraction, insights]
    E --> F[USDA FoodData Central]
    A <-->|sync| P[(Supabase Postgres<br/>row-level security)]
    subgraph On-device pure logic
      N[Nutrition engine<br/>DRI comparison] --- Q[Gut pattern engine<br/>6 indicators, no score]
    end
    A --- N
```

Design choices worth noting: the assessment logic is pure functions with no I/O, so every result can be reproduced from the same inputs; API keys never exist in the app bundle; the AI never changes a stored number without the user confirming it.

## Measured results and where they come from

All numbers come from this project's own runs; none are clinical or user-study results.

| Result | Value | Source / date |
|---|---|---|
| App automated tests | **157 suites: 152 passed, 5 failed. 2,094 tests: 2,075 passed, 19 failed** | Full Jest run, 24 Dec 2026, private branch `017-ui-refresh` (working tree) |
| Failing suites (all 5, legacy, failing before this work) | `tests/engine/reminders`, `tests/engine/rules`, `tests/lib/gut-engine` (old gut score), `tests/lib/notifications`, `tests/lib/sync` | Same run |
| TypeScript | 31 type errors (`tsc --noEmit`), existing and not yet fixed | Same day |
| Samples in this repo | 3 suites, 18 tests, all passing | `npm test` in `samples/`, 24 Dec 2026 |
| Edge Function end-to-end checks | 86 / 86 pass (5 functions, mocked upstream, fake keys) | Recorded in the private project handoff notes; **not re-run on 24 Dec** |
| USDA alias coverage | 159 / 159 aliases verified against recorded USDA responses | Fixture run, 17 Dec 2026 |
| Secret scan of the Android bundle | 0 hits for canary keys and key patterns | `expo export` scan, 16 Dec 2026 |

Not measured: AI extraction accuracy, real-user outcomes, on-device performance, number of users.

## Current limitations

- Lab photo/PDF extraction needs an Edge Function change that is **not deployed yet**; it is untested on a real device.
- Device checks for the food search and Gut Health phases are **pending**.
- Some older scoring code from a first prototype remains in the repo, unused by the new pages, and is scheduled for removal.
- English UI only; Arabic UI is deferred.
- Dietary indicators are descriptive patterns, not diagnoses. Dietary reference values are for healthy adults; children, pregnancy and clinical conditions are out of scope.
- 5 legacy test suites (19 tests) and 31 type errors are known and not yet fixed.

## How it was built

Solo graduation project. I defined the requirements, made the key product and security decisions, and tested on a real device. Much of the code was written with Claude Code.

## Screenshots

See [`screenshots/`](screenshots/). All images use demo data only.

## Code samples

[`samples/`](samples/) holds three small, pure modules from the private project with their tests (18 tests):

| Sample | What it shows |
|---|---|
| `src/dates.ts` | Local-calendar day keys, so a meal after midnight is not filed under the previous (UTC) day |
| `src/food-search/normalize.ts` | Arabic and English query normalisation (diacritics, alef variants, Arabic-Indic digits) |
| `src/gut/symptoms.ts` | A 14-day symptom timeline: unchecked days stay "unknown", never "none"; no score |

`symptoms.ts` is adapted: its imports point to two small helper files extracted from the private project (`window.ts`, `types.ts`) so it runs on its own. The other two files are unchanged apart from test import paths. Run them with `cd samples && npm install && npm test`.

The core scoring and assessment logic, security configuration and Edge Function code are not published.

## Not published here

Bundled food photos (Wikimedia Commons, mixed licences that require attribution), UI reference designs, recorded USDA fixtures and third-party developer guides are deliberately left out.

## Contact

[LinkedIn: Youssef Abdelhafeaz](https://www.linkedin.com/in/youssef-abd-alhafeaz-02b72122a)

---
© 2026 Youssef Abdelhafeaz Abdelraheem. All rights reserved.

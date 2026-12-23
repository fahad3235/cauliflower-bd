# Cauliflower BD — ফুলকপি

Offline bilingual (English / বাংলা) guide to cauliflower (*fulkopi*) in
Bangladesh: the BBS winter (rabi) crop, early / mid-season / late and BARI
varieties, a season timeline with problems and honest fixes,
plant-population / yield / nutrition tools, a harvest log, and a quiz.
No build step, no dependencies, no network requests — open `index.html`
and it works.

**Factory run:** MUSE Project Factory Ω #725 (2026-12-23, 16:00 Asia/Dhaka slot)
**Status:** built and tested locally; publication (public repo + GitHub
Pages) is handled by the factory run — see Deployment. No live URL is
claimed in this file until that step verifies one.

## Problem

Cauliflower is a winter staple whose numbers are scattered and easy to
misquote: BBS reported a sharp production jump in 2024-25, spacing
recommendations differ between sources, a managed-field yield goal
(60 ± 6 t/ha) sits far above the farmer average (~24.2 t/ha), and one
listed BARI variety has no published description at all. This app puts
the sourced figures side by side, labelled with source and year, keeps
disagreements apart instead of merging them, and says plainly where no
description was found. It shows no prices, gives no spray doses, and
makes no medical claims.

## Features

- **Guide** — 8 source-labelled fact cards: what the curd is and the rabi
  season; BBS 2024-25 (~59,000 acres, 579,344 t, with a caution on the
  yield jump); 2023-24 and 2022-23 for trend; top districts (Chattogram,
  Chuadanga, Dinajpur, Cumilla, Rangpur, Jashore) plus Banglapedia's
  largest-heads note for Tangail; early/mid/late variety groups; the
  three BARI Fulkopi varieties; imported seed (2005 note and recent
  reporting, date-labelled apart); USDA nutrition per 100 g.
- **Varieties** — 12 searchable/filterable cards by maturity group
  (early Kartika, Patnai, Tropical-55; mid Agrahani, Poushali, Snowball;
  late White Mountain, Maghi, Rakhusi Late; BARI Fulkopi-1/-2/-3) with
  favourites. BARI Fulkopi-3 is listed by BARC with no description found,
  and the card says so.
- **Grow & problems** — season timeline (sow Aug–Sep, transplant ~30-day
  seedlings Oct–Nov, spacing sources shown apart: ~60 × 45 cm handbook
  translation vs 60 × 50 cm seed-production trial, harvest 60–75 days
  after transplanting for Fulkopi-1, yield goal vs farmer average kept
  apart) and 5 problem cards (boron deficiency, black rot, Alternaria
  blight with the BJAR 2010 seed-yield trial result, diamondback moth
  labelled as a general cabbage-family pest, and clean-seed/rotation/
  residue/hot-water-seed-treatment hygiene). No chemical doses anywhere.
- **Tools** — plant-population calculator from your spacing (land in
  decimal, row × plant cm → plants, plants/ha, seed grams at the
  handbook 300–350 g/ha rate); yield estimator across three labelled
  bands (national average 24.2 t/ha BBS 2024-25, BARI potential
  25–28 t/ha, BARC managed-field goal 60 ± 6 t/ha); nutrition scaler by
  grams for USDA raw (FDC 169986) or boiled (FDC 170397), never merged —
  nutrients absent from a profile show as "not in this profile".
- **Log** — validated harvest/buy/sell/sighting entries (grams, head
  count, real dates, no future dates), totals, JSON export, strict JSON
  import, typed-DELETE erase. Ships empty; data stays in `localStorage`.
- **Quiz** — 8 bilingual questions with explanations and a persisted
  best score.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, responsive
  at desktop and 390 px, zero network requests, input validation and
  empty/error states throughout.

## Stack

Vanilla HTML/CSS/JavaScript. `js/core.js` holds pure data + calculators
(shared by the browser and the Node tests); `js/app.js` renders the UI.
No frameworks, no build, no environment variables, no secrets.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests (the smoke
test also needs a Playwright-cached Chromium headless shell).

## Install / run

```sh
git clone https://github.com/fahad3235/cauliflower-bd.git
cd cauliflower-bd
# then open index.html in a browser, or serve the folder:
python3 -m http.server 8000
```

## Development

Edit `js/core.js` for data/calculators and `js/app.js` for UI strings
and rendering; reload the page. There is no build or watch step.

## Environment

None. The app reads no environment variables and makes no network calls.

## Testing

```sh
node tests/run-tests.js   # unit tests for core logic
node tests/smoke.mjs      # headless-Chromium smoke at 1280 px and 390 px
```

Real results are recorded in `TEST_RESULTS.md`.

## Deployment

Static site: publish the repository root on GitHub Pages (branch `main`,
folder `/`). No build command, no environment variables. The factory run
creates the public repo, pushes, enables Pages and verifies the live
site returns HTTP 200 before claiming publication.

## Limitations

- Figures are only as current as their sources: BBS 2024-25 is the
  latest season used, and its sharp yield jump is flagged for caution
  rather than treated as a settled trend.
- District ranking is a pointer from one BBS table, not a league table.
- Spacing guidance genuinely differs between the handbook translation
  and the seed-production trial; both are shown, neither is endorsed
  over the other.
- BARI Fulkopi-3 has no description in the sources consulted; the app
  invents none.
- Tool outputs are planning estimates from labelled bands, not
  guarantees. No prices, spray doses or medical claims are given.
- Log/favourites/best score live only in the browser's `localStorage`;
  clearing site data erases them (export JSON to keep a copy).

## Sources

- BBS, *Yearbook of Agricultural Statistics* 2024 and 2025 (area,
  production, district table); TBS report, 18 Dec 2025.
- Banglapedia (Bengali edition): variety groups, largest heads in
  Tangail, BARI Fulkopi-1 release year.
- BAMIS quoting BARI *Agricultural Technology Handbook*, 6th ed. 2017:
  BARI Fulkopi-1/-2 days, head weight and yield; sowing/transplanting
  months; seed rate 300–350 g/ha; harvest timing.
- BARC: BARI Fulkopi-3 listing; fertiliser-guide yield goal 60 ± 6 t/ha.
- BJAR 2010 seed-yield trial: Alternaria blight sprayed vs unsprayed
  seed yield (research result only).
- USDA FoodData Central: raw cauliflower FDC 169986, boiled FDC 170397.
- BBS note 2005 and recent press reporting: imported cauliflower seed
  (date-labelled separately in the app).

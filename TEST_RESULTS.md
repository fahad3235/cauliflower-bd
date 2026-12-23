# Test results — Cauliflower BD (run #725, 2026-12-23)

Real runs on this machine, 2026-12-23 (Asia/Dhaka). Unit suite green on
the first run. Smoke suite first run: 44/46 — the variety search check
searched "Kartika", which legitimately matches 3 cards because the
Patnai and Tropical-55 descriptions mention Kartika; the check was
corrected to search the unique "Rupa" (repair cycle 1, test-side only,
no app change) and the suite then passed in full.

## Unit tests — `node tests/run-tests.js`

**137/137 passed.** Covers: data shape (8 facts, 12 varieties — 3 early /
3 mid / 3 late / 3 BARI — 5 timeline, 5 problems, 8 quiz, EN+BN
completeness, quiz options/answers/explanations), Bengali digit
conversion, plant-population calculator (100 decimal at 60 × 45 cm =
0.4047 ha, 14,988 plants, 37,037/ha, 121.41–141.64 g seed; 60 × 50 cm =
13,490 plants, 33,333/ha; invalid land/spacing/NaN rejected), yield
estimator (national band 9,793 kg / 97.93 kg per decimal; BARI band
10,117–11,331 kg; BARC goal band 21,853–26,709 kg; invalid inputs
rejected), nutrition scaler (USDA raw 200 g = 50 kcal, protein 3.84 g,
carbs 9.94 g, fibre 4 g, vitamin C 96.4 mg, potassium 598 mg, folate
114 µg, water 184.14 g; boiled 200 g = 46 kcal, vitamin C 88.6 mg,
protein/potassium not in profile; invalid profile/grams rejected), log
validation (future date, bad kind/form/grams/heads/date-format
rejected), totals, and strict import validation (wrong app, bad
favourite, bad best score, bad entry rejected).

## Smoke tests — `node tests/smoke.mjs`

**46/46 passed** in headless Chromium (Playwright-cached headless shell,
`file://`) at 1280 px and 390 px: title, 6 tabs, 8 fact cards, ফুলকপি
visible, no horizontal overflow, 12 variety cards, search narrows to 1,
early filter narrows to 3, empty state, 10 grow cards (5 timeline + 5
problems), population/yield/nutrition calculators produce the expected
values (14,988 plants; 9,793 kg; FDC 169986 named), validation error
shown for 0 decimal, empty log state, log entry persisted to
`localStorage`, 32 quiz options, quiz scoring, best score persisted,
Bangla toggle (`lang="bn"`) and language persisted, **0 page errors,
0 network requests** at both widths.

## Publication verification

Not part of this build step: repo creation, push, Bengali text check on
the remote, GitHub Pages enablement and live HTTP 200 check are recorded
by the factory run that publishes this build.

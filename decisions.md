# P01: Decisions Log

## Progress checklist

* [x] Spec approved (revised version, 2026-12-02)
* [x] Weather source verified (docs check; live check by you on first open)
* [x] Plain version built (approved 2026-12-02)
* [x] Design pass done (approved 2026-12-02)
* [x] QA done (approved 2026-12-02)

A running list of choices, newest at the bottom. Status is one of
**Proposed** (waiting on you), **Approved**, or **Changed**.

| #    | Date       | Stage | Decision | Why (plain language) | Status |
|------|------------|-------|----------|----------------------|--------|
| D-01 | 2026-12-02 | PM    | Temperature in °F (wind no longer shown, see D-10) | Matches the units you asked for | Approved |
| D-02 | 2026-12-02 | PM    | Snapshot only: current conditions, no forecast | Keeps the project small enough to finish and fully understand | Approved |
| D-03 | 2026-12-02 | PM    | Tip comes from fixed if/then rules, not AI | Predictable, free, and easy to learn from | Approved |
| D-04 | 2026-12-02 | PM    | Use Open-Meteo as the weather source | Free, no sign-up or API key, works straight from a web page | Approved |
| D-05 | 2026-12-02 | PM    | Search by city name (no GPS) | Simplest input; avoids browser permission pop-ups | Changed (see D-09) |
| D-06 | 2026-12-02 | PM    | Everything in one HTML file | Easy to open, share, and read top to bottom | Approved |
| D-07 | 2026-12-02 | PM    | Build in 4 stages with your approval at each handoff (PM, Developer, Designer, QA) | Matches how you said you want to work | Approved |
| D-08 | 2026-12-02 | PM    | Spec approved; PM stage closed, handoff to Developer in a fresh chat | Your sign-off | Changed (spec revised and re-approved, see D-09 to D-13) |
| D-09 | 2026-12-02 | PM    | San Francisco, CA only; remove the search box | Simplest possible page; no city lookup needed | Approved |
| D-10 | 2026-12-02 | PM    | Show only current temperature and weather description (no humidity, wind, feels-like) | Smaller page that is easier to understand | Approved |
| D-11 | 2026-12-02 | PM    | Remove "show city and country" and the search-related error messages (city not found, empty search) | They only mattered for search | Approved |
| D-12 | 2026-12-02 | PM    | Tips use the current temperature; wind rule removed (8 rules); fixed the 75.5 °F gap in the ranges | Matches the data we now show, with no uncovered temperatures | Approved |
| D-13 | 2026-12-02 | PM    | Keep one error message: "Can't reach the weather service." when weather can't be fetched | Avoids a page stuck on "Loading..." when offline | Approved |
| D-14 | 2026-12-02 | PM    | Revised spec approved; PM stage closed, handoff to Developer in a fresh chat | Your sign-off | Approved |
| D-15 | 2026-12-02 | Dev   | Weather source was checked against Open-Meteo's official docs, not by a live call (my workspace can't reach the site). The first real test is you opening the page | Honest status: the page was tested with pretend weather responses, so your first open is the true end-to-end check | Approved |
| D-16 | 2026-12-02 | Dev   | Temperature is rounded to a whole number, and the tip uses that same rounded number | The tip can never disagree with what you see on screen (e.g., 89.6 shows as 90 and gets the "Hot" tip) | Approved |
| D-17 | 2026-12-02 | Dev   | If the weather service hasn't answered after 10 seconds, show the error message | Guarantees the page never sticks on "Loading..." (supports D4) | Approved |
| D-18 | 2026-12-02 | Dev   | Weather codes are turned into words by a simple list; freezing drizzle and freezing rain count as "rain" for the tip | The spec didn't say how to treat them; this is the closest fit | Approved |
| D-19 | 2026-12-02 | Dev   | Plain version approved; Developer stage closed, handoff to Designer in a fresh chat | Your sign-off | Approved |
| D-20 | 2026-12-02 | Design | Look inspired by a premium-car website reference: warm stone background (#EBEBE6), near-black text, thin rounded font (Outfit from Google Fonts, system font as backup) | Calm, spacious, premium feel. The font needs internet to load, same as the weather itself; the page still opens by double-click | Approved |
| D-21 | 2026-12-02 | Design | Temperature is the hero (huge, thin); city is a small quiet label; the tip is plain text (an earlier pill look was removed because it resembled a button) | Your eye lands on the number you care about first, and nothing looks clickable that isn't | Approved |
| D-22 | 2026-12-02 | Design | Split layout: text on the left, a dark panel with one fixed warm glow on the right. On a phone the glow becomes a short band on top | Echoes the reference's text-plus-image layout without needing photos; fixed glow keeps the code simple | Approved |
| D-23 | 2026-12-02 | Design | Styling and layout only: the script and all element names are untouched (checked: script identical to the approved version) | QA's checklist stays valid | Approved |
| D-24 | 2026-12-02 | Design | Inspiration only: no brand name, logo, photos, or proprietary fonts from the reference | It's your own project, so it should look like its own thing | Approved |
| D-25 | 2026-12-02 | Design | Design pass approved; Designer stage closed, handoff to QA in a fresh chat | Your sign-off | Approved |
| D-26 | 2026-12-02 | QA    | All seven "Done" checks (D1 to D7) passed in a browser test with pretend weather; no bugs found. Results are in qa-results.md. Live weather, real offline, font and real-phone checks were left to you | Honest status: the pretend-weather test cannot prove the live service works, so your own first open is the final check | Approved |
| D-27 | 2026-12-02 | QA    | QA approved; all four stages closed. Project complete | Your sign-off | Approved |
| D-28 | 2026-12-02 | DevOps | Add CI with CircleCI; CI only for now, no auto-publish yet | You chose to learn the checking half first; publishing (CD) can be added later | Approved |
| D-29 | 2026-12-02 | DevOps | The QA checklist (D1 to D7) is now 41 automatic browser checks using pretend weather (Playwright) | Same checks QA did by hand, now run on every push. Proven to catch 3 deliberate breakages (wrong tip threshold, changed error text, added search box) | Approved |
| D-30 | 2026-12-02 | DevOps | `weather-dashboard.html` was not changed; only new files were added (tests, config, guide) | The approved page stays exactly as approved | Approved |
| D-31 | 2026-12-02 | DevOps | Not covered by CI: live Open-Meteo, real font, real phone, the 10-second timeout | Those still need you (see qa-results.md "Not verified") | Approved |
| D-32 | 2026-12-02 | DevOps | Code pushed to GitHub (echodev-eng/p01-weather) and connected to CircleCI; first build green, all 41 checks passed | Real proof that the CI config works outside my test workspace | Approved |

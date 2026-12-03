# P01: Weather Dashboard: QA Results

**Stage:** 4 of 4 (QA)  **Date:** 2026-12-02
**File tested:** weather-dashboard.html (9,172 bytes, as left by the Designer stage)
**Method:** Opened the file by double-click path (file://) in a real Chromium browser with pretend
weather responses (the QA workspace can't reach Open-Meteo). Code was not changed.

## Section 7 checklist

| ID | Result | Evidence |
|----|--------|----------|
| D1 | PASS | Shows "San Francisco, CA" (displayed in capitals by the styling), "61°F", "Light rain", "Bring an umbrella."; zero inputs/buttons/forms on the page. Request goes to the fixed SF coordinates with Fahrenheit. |
| D2 | PASS | Page text contains only city, temperature, description, tip. No humidity, wind, or feels-like. |
| D3 | PASS | With a 1.5 s delayed reply: "Loading weather..." visible and weather hidden; after the reply loading is hidden. |
| D4 | PASS | Error text exactly "Can't reach the weather service." with loading hidden and weather hidden for: network blocked, server error (500), garbled data, missing fields, null temperature. A reply that never arrives: still loading at 9 s, error by 11.5 s. |
| D5 | PASS | 28 temperature/code combinations tested, all 8 tip rules, plus every boundary: 32, 32.4, 32.5, 54.4, 54.5, 55, 75, 75.4, 75.5, 76, 89, 89.4, 89.6, 90. Rain/drizzle/snow/storm beat temperature rules. Tip always matches the number on screen. |
| D6 | PASS | No sideways scrolling at 320, 375, 768 and 1920 px wide, with 61°F, -10°F and 105°F. Phone layout shows glow band on top, text below. |
| D7 | PASS (with a caveat) | One file, no server or install. Only outside requests: the weather service and the Google Font. See "Not verified". |

## Issues found

No bugs. Items noted for your information:

1. **Informational:** The city displays as "SAN FRANCISCO, CA" (capitals) because the Designer styled the label that way. The spec wrote "San Francisco, CA". Say so if you want the original capitalisation.
2. **Informational, no action needed:** The code treats weather codes 72, 74 and 76 as snow and 58-60, 64 as rain. Open-Meteo never sends those numbers, so it has no effect.
3. **Informational:** The 10-second timeout uses a browser feature (`AbortSignal.timeout`) found in Chrome 103+, Safari 16+, Firefox 100+. In an older browser the page would show the error message instead of weather.

## Not verified (needs you, once)

- **Live weather:** the real Open-Meteo reply has not been seen by anyone (known since D-15). Open the page with internet on and confirm the number looks plausible for SF right now.
- **Real offline test:** turn Wi-Fi off, reload the page, confirm the error message appears (simulated here, not done on your machine).
- **Google Font (Outfit):** the font was blocked in testing, so I saw the backup system font only. Layout was fine with it; the Outfit look is only visible on your machine.
- **A real phone**, rather than a simulated 375 px window.

# P01: Weather Dashboard: Spec

**Stage:** 1 of 4 (PM)  
**Status:** APPROVED 2026-12-02 (revised version)  
**Last updated:** 2026-12-02

## 1. What we're building (plain language)

A single web page you open in your browser. When it opens, it shows the weather
**right now** for **San Francisco, CA**: the current temperature and a short
description such as "Light rain", plus one short, friendly tip such as "Bring an
umbrella." There is no search box and no other city. No account, no install, no
paid services.

## 2. Who it's for

You, as a learner. The goal is a small project that works end to end and that
you can understand every part of.

## 3. Requirements (what it MUST do)

| ID  | Requirement |
|-----|-------------|
| R1  | When the page opens, it shows the weather for **San Francisco, CA** only. There is no search box. |
| R2  | Show **current conditions only** (a snapshot): the current temperature and a weather description (e.g., "Light rain"). Nothing else. |
| R3  | Temperature in **°F**. |
| R4  | Show one **tip** chosen by simple if/then rules (no AI), based on temperature and rain/snow/storms. |
| R5  | A loading message while data is being fetched. |
| R6  | If the weather can't be fetched (for example, no internet), show the message **"Can't reach the weather service."** instead of the weather. |
| R7  | Works as one file (`weather-dashboard.html`) opened by double-clicking it. |
| R8  | Readable on a phone-sized screen and a laptop screen. |

## 4. Out of scope (we are deliberately NOT doing these)

- Searching for or choosing other cities
- Showing humidity, wind, or "feels like"
- Multi-day or hourly forecasts (snapshot only)
- °C / °F toggle
- Saving favorite cities or search history
- Using my location automatically (GPS)
- Maps, radar, charts, or weather alerts
- AI-written tips (tips are fixed rules)
- User accounts, backend server, or API keys
- Multiple languages
- Any error message other than "Can't reach the weather service."

## 5. Data source

**Open-Meteo** (free, no API key, works directly from a browser page):
- Current weather: Open-Meteo Forecast API (`current` values), using fixed
  coordinates for San Francisco, CA (about 37.77 N, 122.42 W).
- No geocoding (city lookup) is needed because the city never changes.

## 6. Tip rules (first match wins, top to bottom)

The tip uses the current temperature and the weather description. Wind and
"feels like" are no longer shown, so they are no longer used.

| Order | If...                                  | Tip |
|-------|----------------------------------------|-----|
| 1 | Thunderstorm                              | "Storms around. Stay indoors if you can." |
| 2 | Snow                                      | "Snow today. Dress warm and watch your step." |
| 3 | Rain or drizzle                           | "Bring an umbrella." |
| 4 | Temperature 90 °F or more                 | "Hot one. Drink plenty of water." |
| 5 | Temperature 32 °F or less                 | "Freezing. Bundle up." |
| 6 | Temperature below 55 °F                   | "Chilly. A jacket is a good idea." |
| 7 | Temperature 55 °F up to and including 75 °F | "Comfortable. Enjoy the day." |
| 8 | Otherwise (above 75 °F and below 90 °F)   | "Warm and pleasant. Light clothes work." |

*(Thresholds are starting guesses; you can change them at approval.)*

## 7. "Done" criteria (QA will check every box)

- [ ] D1. Opening the page shows "San Francisco, CA", the current temperature in °F, a weather description, and a tip, with no search box.
- [ ] D2. Only the temperature and description are shown as weather data: no humidity, wind, or feels-like.
- [ ] D3. A loading message shows while waiting and disappears afterward.
- [ ] D4. With internet turned off, the page shows "Can't reach the weather service." with no blank screen and no endless "Loading...".
- [ ] D5. Each tip rule in section 6 can be triggered and shows the right text (tested with sample numbers).
- [ ] D6. Page is usable at phone width (about 375 px) with no sideways scrolling.
- [ ] D7. File opens by double-click, with no server or install needed.

## 8. Stages and handoffs

| Stage | Role | Output | You approve before moving on |
|-------|------|--------|------------------------------|
| 1 | PM | `spec.md`, `decisions.md` | This document |
| 2 | Developer | Working page, plain-language code walkthrough | It runs and does what the spec says |
| 3 | Designer | Visual polish (layout, colors, type) | It looks right to you |
| 4 | QA | Checklist results against section 7 | All boxes pass |

`weather-dashboard.html` is updated after each approved stage.

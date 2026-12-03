// Automated version of the QA checklist (spec section 7, D1 to D7).
//
// How it works, in plain language:
//   1. We open the real weather-dashboard.html file in a real (invisible) browser,
//      the same way double-clicking it would (a file:// address).
//   2. We intercept the page's request to Open-Meteo and answer with PRETEND weather.
//      That makes the tests fast, free, and repeatable, with no internet needed.
//   3. We check what ended up on the screen.
//
// Note: this does NOT prove the live Open-Meteo service works today. That
// stays a "look at it yourself" check (see qa-results.md, "Not verified").

const { test, expect } = require("@playwright/test");
const path = require("path");
const { pathToFileURL } = require("url");

const PAGE_URL = pathToFileURL(path.join(__dirname, "..", "weather-dashboard.html")).href;
const ERROR_TEXT = "Can't reach the weather service.";

// ---- helpers ---------------------------------------------------------------

// Open the page. `reply` describes what our pretend weather service does.
//   { temp, code }          -> a normal answer
//   { delayMs }             -> wait before answering
//   { status, body }        -> send a custom (maybe broken) answer
//   { abort: true }         -> act like the internet is off
async function openPage(page, reply, options = {}) {
  const seen = [];

  // The Google Font isn't part of what we're testing; answer with nothing.
  await page.route("https://fonts.googleapis.com/**", (route) =>
    route.fulfill({ status: 200, contentType: "text/css", body: "" })
  );
  await page.route("https://fonts.gstatic.com/**", (route) => route.abort());

  await page.route("https://api.open-meteo.com/**", async (route) => {
    seen.push(route.request().url());
    if (reply.abort) return route.abort("failed");
    if (reply.delayMs) await new Promise((r) => setTimeout(r, reply.delayMs));
    const body =
      reply.body !== undefined
        ? reply.body
        : JSON.stringify({ current: { temperature_2m: reply.temp, weather_code: reply.code } });
    return route.fulfill({
      status: reply.status || 200,
      contentType: "application/json",
      // The page is opened from a file, so the browser needs this "permission slip".
      headers: { "access-control-allow-origin": "*" },
      body,
    });
  });

  await page.goto(PAGE_URL, { waitUntil: options.waitUntil || "load" });
  return seen;
}

// ---- D1 and D2: what the page shows ----------------------------------------

test.describe("D1/D2: the page shows the right things", () => {
  test("shows city, temperature, description and tip, and nothing else", async ({ page }) => {
    const requests = await openPage(page, { temp: 61.2, code: 61 });

    await expect(page.locator("h1.city")).toHaveText("San Francisco, CA");
    await expect(page.locator("#temperature")).toHaveText("61°F");
    await expect(page.locator("#description")).toHaveText("Light rain");
    await expect(page.locator("#tip")).toHaveText("Bring an umbrella.");

    // No search box, buttons or forms.
    await expect(page.locator("input, button, form, select, textarea")).toHaveCount(0);

    // Only temperature + description are weather data (D2).
    const text = (await page.locator("body").innerText()).toLowerCase();
    for (const banned of ["humidity", "wind", "feels"]) {
      expect(text).not.toContain(banned);
    }

    // It asked for San Francisco, in Fahrenheit (R1, R3).
    expect(requests).toHaveLength(1);
    const url = new URL(requests[0]);
    expect(url.searchParams.get("latitude")).toBe("37.77");
    expect(url.searchParams.get("longitude")).toBe("-122.42");
    expect(url.searchParams.get("temperature_unit")).toBe("fahrenheit");
  });

  test("turns weather codes into words", async ({ page }) => {
    // One page load per code, so we use a small loop of fresh pages.
    const cases = [
      [0, "Clear sky"],
      [3, "Overcast"],
      [45, "Fog"],
      [63, "Moderate rain"],
      [73, "Moderate snow"],
      [95, "Thunderstorm"],
      [123, "Unknown conditions"],
    ];
    for (const [code, words] of cases) {
      const fresh = await page.context().newPage();
      await openPage(fresh, { temp: 60, code });
      await expect(fresh.locator("#description"), `code ${code}`).toHaveText(words);
      await fresh.close();
    }
  });
});

// ---- D3: loading message ---------------------------------------------------

test("D3: loading message shows while waiting, then goes away", async ({ page }) => {
  await openPage(page, { temp: 61, code: 0, delayMs: 1200 }, { waitUntil: "domcontentloaded" });

  await expect(page.locator("#loading")).toBeVisible();
  await expect(page.locator("#loading")).toHaveText("Loading weather...");
  await expect(page.locator("#weather")).toBeHidden();

  await expect(page.locator("#weather")).toBeVisible();
  await expect(page.locator("#loading")).toBeHidden();
  await expect(page.locator("#error")).toBeHidden();
});

// ---- D4: the error message -------------------------------------------------

test.describe("D4: shows the error message instead of a blank or stuck page", () => {
  const failures = {
    "internet is off": { abort: true },
    "server error (500)": { status: 500, body: "oops" },
    "garbled data": { body: "this is not json {" },
    "missing fields": { body: "{}" },
    "temperature is null": { body: JSON.stringify({ current: { temperature_2m: null, weather_code: 0 } }) },
  };

  for (const [name, reply] of Object.entries(failures)) {
    test(name, async ({ page }) => {
      await openPage(page, reply);
      await expect(page.locator("#error")).toBeVisible();
      await expect(page.locator("#error")).toHaveText(ERROR_TEXT);
      await expect(page.locator("#loading")).toBeHidden();
      await expect(page.locator("#weather")).toBeHidden();
    });
  }
});

// ---- D5: every tip rule, including the edges --------------------------------
// Columns: temperature sent, weather code sent, number shown on screen, expected tip.
// The page rounds first and the tip uses the rounded number (decision D-16).

const TIPS = {
  storm: "Storms around. Stay indoors if you can.",
  snow: "Snow today. Dress warm and watch your step.",
  rain: "Bring an umbrella.",
  hot: "Hot one. Drink plenty of water.",
  freezing: "Freezing. Bundle up.",
  chilly: "Chilly. A jacket is a good idea.",
  comfy: "Comfortable. Enjoy the day.",
  warm: "Warm and pleasant. Light clothes work.",
};

const TIP_CASES = [
  // [sent temp, code, shown temp, tip, label]
  [70, 95, 70, TIPS.storm, "thunderstorm"],
  [95, 99, 95, TIPS.storm, "storm beats hot"],
  [70, 73, 70, TIPS.snow, "snow"],
  [95, 73, 95, TIPS.snow, "snow beats hot"],
  [70, 61, 70, TIPS.rain, "rain"],
  [70, 51, 70, TIPS.rain, "drizzle"],
  [20, 61, 20, TIPS.rain, "rain beats freezing"],
  [90, 0, 90, TIPS.hot, "hot at exactly 90"],
  [89.6, 0, 90, TIPS.hot, "89.6 rounds up to 90"],
  [105, 0, 105, TIPS.hot, "very hot"],
  [89.4, 0, 89, TIPS.warm, "89.4 rounds down to 89"],
  [76, 0, 76, TIPS.warm, "just above comfortable"],
  [75.5, 0, 76, TIPS.warm, "75.5 rounds up to 76"],
  [75.4, 0, 75, TIPS.comfy, "75.4 rounds down to 75"],
  [75, 0, 75, TIPS.comfy, "top of comfortable"],
  [55, 0, 55, TIPS.comfy, "bottom of comfortable"],
  [54.5, 0, 55, TIPS.comfy, "54.5 rounds up to 55"],
  [54.4, 0, 54, TIPS.chilly, "54.4 rounds down to 54"],
  [33, 0, 33, TIPS.chilly, "just above freezing"],
  [32.5, 0, 33, TIPS.chilly, "32.5 rounds up to 33"],
  [32.4, 0, 32, TIPS.freezing, "32.4 rounds down to 32"],
  [32, 0, 32, TIPS.freezing, "exactly 32"],
  [-10, 0, -10, TIPS.freezing, "very cold"],
];

test.describe("D5: every tip rule shows the right text", () => {
  for (const [sent, code, shown, tip, label] of TIP_CASES) {
    test(`${label} (${sent}°F, code ${code})`, async ({ page }) => {
      await openPage(page, { temp: sent, code });
      await expect(page.locator("#temperature")).toHaveText(`${shown}°F`);
      await expect(page.locator("#tip")).toHaveText(tip);
    });
  }
});

// ---- D6: phone-width layout ------------------------------------------------

test.describe("D6: no sideways scrolling on small screens", () => {
  for (const width of [320, 375, 768]) {
    for (const temp of [61, -10, 105]) {
      test(`${width}px wide, ${temp}°F`, async ({ page }) => {
        await page.setViewportSize({ width, height: 700 });
        await openPage(page, { temp, code: 0 });
        await expect(page.locator("#weather")).toBeVisible();
        const fits = await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth
        );
        expect(fits).toBe(true);
      });
    }
  }
});

// ---- D7: one file, no install ----------------------------------------------

test("D7: works as a single file, with no outside code", async ({ page }) => {
  const hosts = new Set();
  page.on("request", (req) => {
    const url = new URL(req.url());
    if (url.protocol === "http:" || url.protocol === "https:") hosts.add(url.host);
  });

  await openPage(page, { temp: 61, code: 0 });
  await expect(page.locator("#weather")).toBeVisible();

  // No separately loaded script files.
  await expect(page.locator("script[src]")).toHaveCount(0);

  // The only places the page may talk to: the weather service and the Google Font.
  const allowed = ["api.open-meteo.com", "fonts.googleapis.com", "fonts.gstatic.com"];
  for (const host of hosts) expect(allowed, `unexpected request to ${host}`).toContain(host);
});

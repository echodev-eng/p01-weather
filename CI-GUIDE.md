# P01: Weather, CI Guide (Stage 5: DevOps)

## The idea in one paragraph
Every time you push a change to GitHub, CircleCI borrows a fresh Linux computer for a
couple of minutes, downloads your code, and runs the checks. All pass: green. Any fail:
red, and you're told exactly which one. Nobody has to remember to test.

## What each new file is

| File | What it is |
|------|-----------|
| `tests/dashboard.spec.js` | The QA checklist (D1 to D7) written as code. 41 small checks, each with pretend weather. |
| `playwright.config.js` | Settings for the test tool: which browser, where to write the results. |
| `package.json` | The shopping list: names the one tool we need (Playwright) and the command `npm test`. |
| `package-lock.json` | The exact version of everything on the list, so CircleCI gets the same thing you do. Don't edit by hand. |
| `.circleci/config.yml` | The instructions CircleCI follows. Read the comments inside it; they go step by step. |
| `.gitignore` | Files Git should ignore (downloaded tools, test output, `_to_delete`). |

## Your steps (about 15 minutes)

**A. Put the project in Git** (Terminal, in your project folder):
```
cd ~/Projects/P01-Weather
git init -b main
git add .
git commit -m "Weather dashboard with automated checks"
```

**B. Create an empty repo on GitHub** (github.com, "New repository", name `p01-weather`,
no README, no .gitignore), then push:
```
git remote add origin https://github.com/YOUR-USERNAME/p01-weather.git
git push -u origin main
```

**C. Connect CircleCI.** In CircleCI, open Projects, find `p01-weather`, choose Set Up
Project, and pick the option that uses the config file already in your repo. (Button
wording may differ a little; the idea is "use the existing `.circleci/config.yml`".)

**D. Watch the first build.** It should go green. The first run takes a few minutes
(it downloads a browser); later runs are faster thanks to the cache.

## Optional: run the checks on your own computer
```
npm install
npx playwright install chromium
npm test
```

## Exercise: see red on purpose
1. In `weather-dashboard.html`, change `if (temp < 55)` to `if (temp < 50)`.
2. Commit and push. Watch the build fail on the "54.4 rounds down to 54" check.
3. Undo the change, commit, push. Green again.

That red build is the whole point: the mistake was caught before anyone saw it.

## What CI does NOT cover
- The **live** Open-Meteo service (tests use pretend weather). Open the page yourself now and then.
- The real Outfit font and a real phone.
- The 10-second timeout path (not tested automatically).
- **Publishing.** You chose CI only for now. Adding CD (auto-publish when green) is a natural next round.

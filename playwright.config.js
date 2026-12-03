// Settings for the automated checks ("the QA robot").
const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  // Fail the build if someone leaves a test.only in by accident.
  forbidOnly: !!process.env.CI,
  // Real browser, same one every time.
  use: { browserName: "chromium", trace: "retain-on-failure" },
  // "list" prints to the screen; "junit" writes a file CircleCI turns into a test summary.
  reporter: [["list"], ["junit", { outputFile: "reports/junit.xml" }]],
});

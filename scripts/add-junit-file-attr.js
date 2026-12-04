// Playwright's JUnit report names the test file on each <testsuite> but not on each <testcase>.
// CircleCI Smarter Testing needs a file="..." on every <testcase>, so this adds it.
// Usage: node scripts/add-junit-file-attr.js <junit.xml> [test-folder]
const fs = require("fs");
const [, , junitPath, testDir = "tests"] = process.argv;
if (!junitPath || !fs.existsSync(junitPath)) {
  console.error(`JUnit file not found: ${junitPath}`);
  process.exit(1);
}
const xml = fs.readFileSync(junitPath, "utf8");
// Handle each <testsuite name="x.spec.js"> ... </testsuite> block separately.
const fixed = xml.replace(
  /<testsuite\b([^>]*?)\bname="([^"]*)"([^>]*)>([\s\S]*?)<\/testsuite>/g,
  (block, before, name, after, inner) => {
    const file = `${testDir}/${name}`;
    const withFile = inner.replace(/<testcase\b(?![^>]*\bfile=)/g, `<testcase file="${file}"`);
    return `<testsuite${before}name="${name}"${after}>${withFile}</testsuite>`;
  }
);
fs.writeFileSync(junitPath, fixed);

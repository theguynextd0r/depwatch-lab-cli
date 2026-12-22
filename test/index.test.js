const test = require("node:test");
const assert = require("node:assert");
const { isNewer } = require("../src/index.js");

test("isNewer compares versions", () => {
  assert.strictEqual(isNewer("1.2.0", "1.1.9"), true);
});

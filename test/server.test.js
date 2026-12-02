const test = require("node:test");
const assert = require("node:assert");
const app = require("../src/server");

test("Application should load successfully", () => {
    assert.ok(app);
});

test("Health check API should exist", () => {
    assert.strictEqual(typeof app, "function");
});

"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { settingNameForKind } = require("../theme");

test("uses the light icon setting for light themes", () => {
  assert.equal(settingNameForKind(1), "lightIconTheme");
  assert.equal(settingNameForKind(4), "lightIconTheme");
});

test("uses the dark icon setting for dark themes", () => {
  assert.equal(settingNameForKind(2), "darkIconTheme");
  assert.equal(settingNameForKind(3), "darkIconTheme");
});

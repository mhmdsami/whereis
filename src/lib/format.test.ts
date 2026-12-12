import assert from "node:assert/strict";
import test from "node:test";
import { formatDay, resolveLocale, untilLabel } from "./format.ts";

test("resolveLocale takes the first usable tag", () => {
  assert.equal(resolveLocale("en-GB,en;q=0.9"), "en-GB");
  assert.equal(resolveLocale("de"), "de");
  assert.equal(resolveLocale("*"), "en");
  assert.equal(resolveLocale("not a locale"), "en");
  assert.equal(resolveLocale(null), "en");
});

test("formatDay keeps the calendar day the document wrote", () => {
  for (const locale of ["en", "en-GB", "de", "ja", "en-IN"]) {
    assert.match(formatDay("2026-11-27", locale, false), /27/);
  }
});

test("formatDay adds the year only when asked", () => {
  assert.doesNotMatch(formatDay("2026-11-27", "en", false), /2026/);
  assert.match(formatDay("2026-11-27", "en", true), /2026/);
});

test("formatDay leaves unparseable values alone", () => {
  assert.equal(formatDay("2026-11-27T00:00:00Z", "en", false), "2026-11-27T00:00:00Z");
});

test("untilLabel counts IST calendar days", () => {
  const at = (iso: string) => new Date(iso);

  assert.equal(untilLabel("2026-12-16", at("2026-12-12T00:01:00+05:30")), "in 4 days");
  assert.equal(untilLabel("2026-12-16", at("2026-12-12T23:59:00+05:30")), "in 4 days");
  assert.equal(untilLabel("2026-12-13", at("2026-12-12T23:59:00+05:30")), "tomorrow");
  assert.equal(untilLabel("2026-12-12", at("2026-12-12T00:30:00+05:30")), "today");
  assert.equal(untilLabel("2026-12-01", at("2026-12-12T00:30:00+05:30")), "today");
  assert.equal(untilLabel("2027-01-02", at("2026-12-31T12:00:00+05:30")), "in 2 days");
});

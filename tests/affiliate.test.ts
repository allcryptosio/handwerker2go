import { test } from "node:test";
import assert from "node:assert/strict";
import { affiliateRateBps } from "../src/lib/affiliate-terms";

test("Staffel nach Monatsvolumen", () => {
  assert.equal(affiliateRateBps(0), 2000);
  assert.equal(affiliateRateBps(999_999), 2000);
  assert.equal(affiliateRateBps(1_000_000), 2500);
  assert.equal(affiliateRateBps(2_499_999), 2500);
  assert.equal(affiliateRateBps(2_500_000), 3000);
});

test("Beispiele aus dem Partnerangebot", () => {
  const earn = (vol: number) => Math.round((Math.round(vol * 0.15) * affiliateRateBps(vol)) / 10000);
  assert.equal(earn(500_000), 15_000); // 5.000 € → 150 €
  assert.equal(earn(1_500_000), 56_250); // 15.000 € → 562,50 €
  assert.equal(earn(3_000_000), 135_000); // 30.000 € → 1.350 €
  assert.equal(earn(5_000_000), 225_000); // 50.000 € → 2.250 €
});

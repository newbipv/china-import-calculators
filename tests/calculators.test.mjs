import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateOrderStageOne,
  calculatePurchasingFee,
  calculateVolumetricWeight,
  compareDeboxingSavings,
  precheckCompliance,
} from "../src/calculators.mjs";

test("purchasing fee matches exact CNY 100 / 5% boundary", () => {
  assert.equal(calculatePurchasingFee(0), 0);
  assert.equal(calculatePurchasingFee(84), 6);
  assert.equal(calculatePurchasingFee(100), 6);
  assert.equal(calculatePurchasingFee(100.01), 5);
  assert.equal(calculatePurchasingFee(1240), 62);
  assert.equal(calculatePurchasingFee(168), 8.4);
  const stage1 = calculateOrderStageOne({ goodsAmountCny: 168, domesticShippingCny: 12 });
  assert.equal(stage1.buyingFeeCny, 8.4);
  assert.equal(stage1.totalStageOneCny, 188.4);

  assert.equal(calculatePurchasingFee(100, { isImport: true }), 10);
  assert.equal(calculatePurchasingFee(550, { isImport: true }), 55);
  const imp = calculateOrderStageOne({ goodsAmountCny: 250, domesticShippingCny: 0, isImport: true });
  assert.equal(imp.buyingFeeCny, 25);
  assert.equal(imp.feeRule, "import_percent_10");
});

test("volumetric weight uses 5000 or 6000 divisor and picks greater chargeable weight", () => {
  const res5000 = calculateVolumetricWeight({ lengthCm: 50, widthCm: 40, heightCm: 30, actualWeightKg: 5.5, divisor: 5000 });
  assert.equal(res5000.volumetricKg, 12);
  assert.equal(res5000.chargeableKg, 12);
  assert.equal(res5000.billedBy, "volumetric");

  const res6000 = calculateVolumetricWeight({ lengthCm: 50, widthCm: 40, heightCm: 30, actualWeightKg: 11, divisor: 6000 });
  assert.equal(res6000.volumetricKg, 10);
  assert.equal(res6000.chargeableKg, 11);
  assert.equal(res6000.billedBy, "actual");

  const debox = compareDeboxingSavings({
    pairs: 14,
    boxedDimsCm: [60, 45, 45],
    deboxedDimsCm: [50, 40, 32],
    actualWeightKg: 10.5,
    divisor: 5000,
  });
  assert.ok(debox.savedKg > 10);
});

test("compliance pre-check flags batteries, liquids, and replica risks", () => {
  const clean = precheckCompliance("stainless steel CNC bracket");
  assert.equal(clean.hasSensitiveSignals, false);
  const battery = precheckCompliance("LiFePO4 inverter battery");
  assert.equal(battery.hasSensitiveSignals, true);
  assert.ok(battery.matched.some((m) => m.flag === "lithium_battery"));
  const replica = precheckCompliance("1:1 replica sneakers");
  assert.ok(replica.matched.some((m) => m.flag === "blade_or_replica_risk"));
});

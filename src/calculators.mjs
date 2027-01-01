/**
 * Zero-dependency reference calculators matching published ChinaCarty LLC rules.
 * Interactive web calculators: https://chinacarty.com/tools
 */

export function calculatePurchasingFee(goodsAmountCny, { isImport = false } = {}) {
  if (!Number.isFinite(goodsAmountCny) || goodsAmountCny < 0) {
    throw new RangeError("goodsAmountCny must be a non-negative finite number");
  }
  if (goodsAmountCny === 0) return 0;
  const cents = Math.round(goodsAmountCny * 100);
  if (isImport) {
    if (Number.isSafeInteger(cents)) {
      return Number((BigInt(cents) * 10n + 50n) / 100n) / 100;
    }
    return Math.round((goodsAmountCny * 0.1 + Number.EPSILON) * 100) / 100;
  }
  if (goodsAmountCny <= 100) return 6;
  if (Number.isSafeInteger(cents)) {
    return Number((BigInt(cents) * 5n + 50n) / 100n) / 100;
  }
  return Math.round((goodsAmountCny * 0.05 + Number.EPSILON) * 100) / 100;
}

export function calculateOrderStageOne({
  goodsAmountCny,
  domesticShippingCny = 0,
  isImport = false,
}) {
  if (!Number.isFinite(domesticShippingCny) || domesticShippingCny < 0) {
    throw new RangeError("domesticShippingCny must be a non-negative finite number");
  }
  // China domestic delivery is listed separately and never enters the fee base.
  const buyingFeeCny = calculatePurchasingFee(goodsAmountCny, { isImport });
  const totalStageOneCny = Math.round((goodsAmountCny + domesticShippingCny + buyingFeeCny) * 100) / 100;
  return {
    goodsAmountCny,
    domesticShippingCny,
    buyingFeeCny,
    totalStageOneCny,
    feeRule:
      goodsAmountCny === 0
        ? "none"
        : isImport
          ? "import_percent_10"
          : goodsAmountCny <= 100
            ? "flat_cny_6"
            : "percent_5",
  };
}

export function calculateVolumetricWeight({
  lengthCm,
  widthCm,
  heightCm,
  actualWeightKg = 0,
  divisor = 5000,
}) {
  for (const [k, v] of Object.entries({ lengthCm, widthCm, heightCm, actualWeightKg, divisor })) {
    if (!Number.isFinite(v) || v < 0) {
      throw new RangeError(`${k} must be a non-negative finite number`);
    }
  }
  if (divisor <= 0) throw new RangeError("divisor must be positive");
  const volumetricKgRaw = (lengthCm * widthCm * heightCm) / divisor;
  const volumetricKg = Math.round(volumetricKgRaw * 100) / 100;
  const chargeableKg = Math.max(actualWeightKg, volumetricKg);
  const billedBy = volumetricKg > actualWeightKg ? "volumetric" : "actual";
  return {
    volumetricKg,
    actualWeightKg,
    chargeableKg,
    billedBy,
    divisor,
  };
}

export function compareDeboxingSavings({
  pairs,
  boxedDimsCm,
  deboxedDimsCm,
  actualWeightKg,
  divisor = 5000,
}) {
  const withBoxes = calculateVolumetricWeight({
    lengthCm: boxedDimsCm[0],
    widthCm: boxedDimsCm[1],
    heightCm: boxedDimsCm[2],
    actualWeightKg,
    divisor,
  });
  const withoutBoxes = calculateVolumetricWeight({
    lengthCm: deboxedDimsCm[0],
    widthCm: deboxedDimsCm[1],
    heightCm: deboxedDimsCm[2],
    actualWeightKg,
    divisor,
  });
  const savedKg = Math.round((withBoxes.chargeableKg - withoutBoxes.chargeableKg) * 100) / 100;
  const savedPct =
    withBoxes.chargeableKg > 0
      ? Math.round((savedKg / withBoxes.chargeableKg) * 1000) / 10
      : 0;
  return { pairs, withBoxes, withoutBoxes, savedKg, savedPct };
}

const COMPLIANCE_RULES = [
  {
    flag: "lithium_battery",
    pattern: /\b(battery|batteries|lifepo4|lithium|power\s*bank|inverter|ebike|scooter|18650)\b|电池|锂电|储能/i,
    note: "Requires battery route confirmation and carrier documents (e.g., UN38.3 / MSDS) where eligible.",
  },
  {
    flag: "liquid_or_cream",
    pattern: /\b(liquid|serum|cream|perfume|oil|ink|glue|adhesive|paint|cosmetic)\b|液体|香水|胶水|墨水|化妆品/i,
    note: "Liquids, pastes, adhesives, and inks require dedicated sensitive-goods channels and destination checks.",
  },
  {
    flag: "powder_or_chemical",
    pattern: /\b(powder|toner|pigment|resin|chemical|supplement)\b|粉末|化工|营养品/i,
    note: "Powders and chemical goods must pass export screening and destination import controls.",
  },
  {
    flag: "magnet_or_motor",
    pattern: /\b(magnet|magnetic|speaker|servo|motor|neodymium)\b|磁铁|电机|音响/i,
    note: "Strong magnets may require magnetic-inspection packaging before air freight dispatch.",
  },
  {
    flag: "biosecurity_or_food",
    pattern: /\b(seed|soil|wood|timber|tea|food|snack|pet\s*food)\b|种子|木质|食品|茶叶/i,
    note: "Food, seeds, soil, and untreated wood face strict biosecurity checks (especially Australia/NZ/US/EU).",
  },
  {
    flag: "blade_or_replica_risk",
    pattern: /\b(knife|knives|blade|replica|counterfeit|1:1)\b|刀具|高仿|仿牌/i,
    note: "Counterfeit or trademark-infringing goods are strictly refused. Blades/knives face strict carrier and customs limits.",
  },
];

export function precheckCompliance(description) {
  const text = String(description || "");
  const matched = COMPLIANCE_RULES.filter((r) => r.pattern.test(text)).map(({ flag, note }) => ({
    flag,
    note,
  }));
  return {
    query: text,
    hasSensitiveSignals: matched.length > 0,
    matched,
    standardNote:
      "Items must comply with China export rules, destination import rules, and available carrier policies. Request confirmation before purchasing.",
  };
}

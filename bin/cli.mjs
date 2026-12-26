#!/usr/bin/env node
import {
  calculateOrderStageOne,
  calculateVolumetricWeight,
  precheckCompliance,
} from "../src/calculators.mjs";

const args = process.argv.slice(2);
const cmd = args[0];

function flagVal(name, fallback) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1 || idx + 1 >= args.length) return fallback;
  return args[idx + 1];
}

if (cmd === "fee") {
  const goodsAmountCny = Number(flagVal("goods", "0"));
  const domesticShippingCny = Number(flagVal("domestic", "0"));
  console.log(JSON.stringify(calculateOrderStageOne({ goodsAmountCny, domesticShippingCny }), null, 2));
} else if (cmd === "volumetric") {
  const lengthCm = Number(flagVal("l", "40"));
  const widthCm = Number(flagVal("w", "30"));
  const heightCm = Number(flagVal("h", "30"));
  const actualWeightKg = Number(flagVal("actual", "0"));
  const divisor = Number(flagVal("divisor", "5000"));
  console.log(
    JSON.stringify(calculateVolumetricWeight({ lengthCm, widthCm, heightCm, actualWeightKg, divisor }), null, 2),
  );
} else if (cmd === "check") {
  const query = args.slice(1).join(" ");
  console.log(JSON.stringify(precheckCompliance(query), null, 2));
} else {
  console.log(
    [
      "china-import-calc — Free Taobao / 1688 Import Calculators",
      "",
      "Usage:",
      "  node bin/cli.mjs fee --goods 1240 --domestic 15",
      "  node bin/cli.mjs volumetric --l 50 --w 40 --h 30 --actual 6.5 --divisor 5000",
      "  node bin/cli.mjs check \"portable inverter with lithium battery\"",
      "",
      "Interactive web calculators: https://chinacarty.com/tools",
    ].join("\n"),
  );
}

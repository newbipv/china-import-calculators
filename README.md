# China Import Calculators (1688, Taobao, JD & Consolidation)

Zero-dependency JavaScript calculators and an offline static HTML workbench for estimating small-batch Chinese marketplace procurement costs, international volumetric shipping weight, and restricted-item compliance flags before placing an order.

- **Online 8-Tool Suite:** [Interactive 3D Packing & China Sourcing Tools](https://chinacarty.com/tools)
- **Fee Documentation:** [ChinaCarty CNY 6 / 5% Purchasing Fee Rules](https://chinacarty.com/guides/buying-fees)

## Why This Repo Exists

Overseas buyers and small businesses ordering from **Taobao, Tmall, 1688, JD, or Pinduoduo** often miscalculate two numbers before shipping:

1. **Purchasing fee base**: whether China domestic delivery enters the percentage fee base. Here, standard domestic goods after usable store coupons `<= CNY 100` take a flat `CNY 6` and `> CNY 100` take `5%`; cross-border import listings (e.g., Tmall Global `tmall.hk`, JD Worldwide `jd.hk`, bonded-warehouse imports) are calculated at a flat `10%` of goods value instead of CNY 6 / 5%. China domestic shipping always stays out of the fee base, and international freight carries **CNY 0 service fee**.
2. **Chargeable weight**: international carriers charge the greater of actual scale weight and volumetric weight (`L × W × H cm ÷ 5000` or `6000`). Removing bulky retail boxes (for example, multi-pair footwear cartons) frequently cuts chargeable weight significantly.

## Quick CLI Usage (Node >= 18)

```bash
# Stage-1 buying fee check (goods CNY 1240 + domestic CNY 15)
node bin/cli.mjs fee --goods 1240 --domestic 15

# Volumetric vs actual weight comparison (50x40x30 cm carton, 5.5 kg)
node bin/cli.mjs volumetric --l 50 --w 40 --h 30 --actual 5.5 --divisor 5000

# Pre-purchase restricted item signal check
node bin/cli.mjs check "LiFePO4 inverter battery"
```

## Programmatic API

```js
import {
  calculateOrderStageOne,
  calculateVolumetricWeight,
  compareDeboxingSavings,
  precheckCompliance,
} from "./src/calculators.mjs";

console.log(calculateOrderStageOne({ goodsAmountCny: 168, domesticShippingCny: 12 }));
console.log(
  compareDeboxingSavings({
    pairs: 14,
    boxedDimsCm: [60, 45, 45],
    deboxedDimsCm: [50, 40, 32],
    actualWeightKg: 10.5,
    divisor: 5000,
  }),
);
```

## Browser Demo

Open [`index.html`](./index.html) directly in any browser (or enable **GitHub Pages** on `main` / root) for a zero-dependency web calculator.

## Further Sourcing Guides & Official Verification

- [International Volumetric Weight & Deboxing Guide](https://chinacarty.com/guides/volumetric-weight)
- [Tmall Global & Cross-Border Import 10% Buying Guide](https://chinacarty.com/guides/tmall-global-buying-agent)
- [Prohibited & Restricted Items Checklist (22 Countries)](https://chinacarty.com/guides/shipping-restrictions)
- [Small-Batch CNC & 1688 Inspection Checklist](https://chinacarty.com/guides/sourcing-cnc-machined-parts-china)
- [ChinaCarty Official FAQ](https://chinacarty.com/faq) | [Contact & Support](https://chinacarty.com/contact) | [Independent Trustpilot Reviews](https://www.trustpilot.com/review/chinacarty.com)
- Companion interactive tools: [China Sourcing & Freight Tools (Cloudflare Pages)](https://china-sourcing-tools.pages.dev/)

## License

MIT License — maintained alongside [ChinaCarty LLC](https://chinacarty.com/sourcing).

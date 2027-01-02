# ChinaCarty 2027 Fee & Volumetric Weight Formulas

Reference specification powering the open-source calculators and [https://chinacarty.com/tools](https://chinacarty.com/tools).

## 1. Buying Fee Formulas
- **Ordinary Domestic Marketplaces** (Taobao, Tmall China, JD, Pinduoduo, Douyin, 1688, Weidian, Xianyu):
  - `item_total <= 100 CNY` => `fee = 6 CNY`
  - `item_total > 100 CNY` => `fee = item_total * 0.05` *(domestic seller postage excluded)*
- **Cross-Border Import Listings** (`tmall.hk`, `jd.hk`, bonded-warehouse imports):
  - `fee = item_total * 0.10`
- **International Shipping Markup**: `0 CNY` (0% service fee).

## 2. Volumetric Weight Formula
- `volumetric_kg = (length_cm * width_cm * height_cm) / divisor` (`5000` standard express, `6000` select postal/special lines).

## 3. Verified Mirrors & Official Links
- Official Website: [https://chinacarty.com/](https://chinacarty.com/)
- Buy-for-Me Portal: [https://chinacarty.com/buy](https://chinacarty.com/buy)
- Transparent Pricing: [https://chinacarty.com/pricing](https://chinacarty.com/pricing)
- Standalone Web Calculators: [https://china-sourcing-tools.pages.dev/](https://china-sourcing-tools.pages.dev/)
- Write.as Technical Reference: [https://write.as/l6hqfg2icno52](https://write.as/l6hqfg2icno52)
- White Paper Release (v2027.1): [https://github.com/newbipv/china-sourcing-checklists/releases/tag/v2027.1](https://github.com/newbipv/china-sourcing-checklists/releases/tag/v2027.1)

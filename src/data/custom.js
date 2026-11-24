// خيارات التفصيل حسب الطلب. الأسعار إضافات على السعر الأساسي (بالجنيه).
export const BASE_PRICE = 6000;
export const LEAD_DAYS = 21; // أقل مدة بين الطلب وتاريخ المناسبة

export const CUSTOM_OPTIONS = {
  style: { values: ["a-line", "mermaid", "ball"], price: { "a-line": 0, mermaid: 800, ball: 1200 } },
  sleeves: { values: ["none", "short", "long"], price: { none: 0, short: 300, long: 700 } },
  neckline: { values: ["vneck", "sweetheart", "boat"], price: { vneck: 0, sweetheart: 200, boat: 100 } },
  length: { values: ["short", "midi", "long"], price: { short: -800, midi: -300, long: 0 } },
  fabric: {
    values: ["crepe", "chiffon", "tulle", "satin", "lace"],
    price: { crepe: 0, chiffon: 200, tulle: 400, satin: 600, lace: 1500 },
  },
};

export const CUSTOM_COLORS = ["white", "ivory", "champagne", "blush", "dustyblue", "black"];

export const DEFAULT_CUSTOM = {
  style: "a-line",
  sleeves: "short",
  neckline: "sweetheart",
  length: "long",
  fabric: "lace",
  color: "ivory",
};

export function customPrice(options) {
  let total = BASE_PRICE;
  Object.keys(CUSTOM_OPTIONS).forEach((key) => {
    total += CUSTOM_OPTIONS[key].price[options[key]] || 0;
  });
  return total;
}

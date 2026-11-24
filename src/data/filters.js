// ألوان المنتجات: المفتاح بيتكتب في products.js، والاسم والكود اللوني هنا.
export const COLORS = {
  white: { ar: "أبيض", en: "White", hex: "#fbfbfb" },
  ivory: { ar: "عاجي", en: "Ivory", hex: "#f4ecd8" },
  champagne: { ar: "شامبانيا", en: "Champagne", hex: "#e6d3b0" },
  blush: { ar: "وردي فاتح", en: "Blush", hex: "#f1d3d3" },
  pearl: { ar: "لؤلؤي", en: "Pearl", hex: "#efe9e0" },
  black: { ar: "أسود", en: "Black", hex: "#1c1c1e" },
  navy: { ar: "كحلي", en: "Navy", hex: "#1f2d4d" },
  grey: { ar: "رمادي", en: "Grey", hex: "#9aa0a6" },
  tan: { ar: "بيج داكن", en: "Tan", hex: "#b99a6b" },
  burgundy: { ar: "بورجندي", en: "Burgundy", hex: "#6d1f2f" },
  emerald: { ar: "أخضر زمردي", en: "Emerald", hex: "#1f7a5a" },
  dustyblue: { ar: "أزرق هادي", en: "Dusty blue", hex: "#8fa9c4" },
  lilac: { ar: "ليلكي", en: "Lilac", hex: "#c8b6e2" },
  gold: { ar: "ذهبي", en: "Gold", hex: "#c9a24a" },
  silver: { ar: "فضي", en: "Silver", hex: "#c0c4c9" },
};

// مجموعات الفلاتر. كل مجموعة ليها مفتاح، وقيمها، ودالة بتجيب قيمة المنتج.
// الاختيارات جوه المجموعة الواحدة بـ "أو"، وبين المجموعات بـ "و".
export const GROUPS = [
  { key: "audience", values: ["women", "men", "kids", "couple"], get: (p) => [p.audience] },
  { key: "type", values: ["dress", "suit", "accessory", "set"], get: (p) => [p.type] },
  {
    key: "category",
    values: [
      "bridal", "evening", "bridesmaid", "groom", "guest", "girls", "boys",
      "shoes", "bouquet", "jewelry", "veil", "couple",
    ],
    get: (p) => [p.category],
  },
  { key: "length", values: ["short", "midi", "long"], get: (p) => (p.length ? [p.length] : []) },
  {
    key: "style",
    values: ["mermaid", "a-line", "ball", "sheath", "classic", "slim", "tuxedo", "three-piece"],
    get: (p) => (p.style ? [p.style] : []),
  },
  {
    key: "fabric",
    values: ["lace", "satin", "tulle", "crepe", "chiffon", "wool", "linen", "velvet"],
    get: (p) => (p.fabricKey ? [p.fabricKey] : []),
  },
  { key: "color", values: Object.keys(COLORS), get: (p) => p.colors || [] },
  {
    key: "mode",
    values: ["rent", "buy"],
    get: (p) => [p.rentPricePerDay != null ? "rent" : null, p.buyPrice != null ? "buy" : null].filter(Boolean),
  },
];

export function colorLabel(key, lang) {
  const c = COLORS[key];
  return c ? c[lang] : key;
}

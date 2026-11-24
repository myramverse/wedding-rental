// جداول المقاسات بالسنتيمتر (تقريبية). المقاس المناسب هو أول صف بيكبّر كل قياساتك.
export const CHARTS = {
  women: [
    { size: "S", bust: 88, waist: 70, hips: 96 },
    { size: "M", bust: 94, waist: 76, hips: 102 },
    { size: "L", bust: 100, waist: 82, hips: 108 },
    { size: "XL", bust: 108, waist: 90, hips: 116 },
  ],
  men: [
    { size: "M", chest: 100, waist: 86 },
    { size: "L", chest: 106, waist: 92 },
    { size: "XL", chest: 112, waist: 98 },
    { size: "XXL", chest: 120, waist: 108 },
  ],
  kids: [
    { size: "4-5", height: 116 },
    { size: "6-7", height: 128 },
    { size: "8-9", height: 140 },
    { size: "10-12", height: 152 },
    { size: "13-15", height: 166 },
  ],
};

// الحقول المطلوبة لكل جمهور
export const FIELDS = {
  women: ["height", "bust", "waist", "hips"],
  men: ["height", "chest", "waist"],
  kids: ["height"],
};

// بيرجّع { size, exact } أو { outOfRange: true }
export function recommendSize(audience, values, available) {
  const chart = CHARTS[audience];
  if (!chart) return { unavailable: true };
  const fields = FIELDS[audience].filter((f) => f !== "height" || audience === "kids");

  const row = chart.find((r) => fields.every((f) => Number(values[f]) <= r[f]));
  if (!row) return { outOfRange: true };

  const order = chart.map((r) => r.size);
  if (!available || available.length === 0 || available.includes(row.size)) {
    return { size: row.size, exact: true };
  }
  // لو المقاس مش متاح في المنتج ده، ناخد أقرب مقاس أكبر متاح
  const startAt = order.indexOf(row.size);
  const next = order.slice(startAt).find((s) => available.includes(s));
  if (next) return { size: next, exact: false };
  return { outOfRange: true };
}

import { colorLabel } from "../data/filters";
import { formatDate } from "./storage";

// بيرجّع سطور وصف الفستان المفصّل بلغة معينة (t = دالة ترجمة للغة دي)
export function customLines(item, t, lang) {
  const o = item.options;
  const lines = [
    `${t("lbl_style")}: ${t(`style_${o.style}`)}`,
    `${t("lbl_sleeves")}: ${t(`sleeves_${o.sleeves}`)}`,
    `${t("lbl_neckline")}: ${t(`neckline_${o.neckline}`)}`,
    `${t("lbl_length")}: ${t(`length_${o.length}`)}`,
    `${t("lbl_fabric")}: ${t(`fabric_${o.fabric}`)}`,
    `${t("color")}: ${colorLabel(o.color, lang)}`,
  ];
  if (item.eventDate) lines.push(`${t("eventDate")}: ${formatDate(item.eventDate, lang)}`);
  return lines;
}

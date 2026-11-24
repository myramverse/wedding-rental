import { COLORS } from "../data/filters";
import "./CustomPreview.css";

// رسم بسيط للفستان بيتغيّر مع اختياراتك (القصّة والأكمام والفتحة والطول واللون)
export default function CustomPreview({ options }) {
  const { style, sleeves, neckline, length, color } = options;
  const fill = (COLORS[color] && COLORS[color].hex) || "#f4ecd8";

  const hem = { short: 190, midi: 235, long: 280 }[length] || 280;
  const half = style === "ball" ? { short: 70, midi: 88, long: 104 }[length]
    : style === "mermaid" ? { short: 34, midi: 40, long: 52 }[length]
    : { short: 46, midi: 58, long: 70 }[length];

  const neck = {
    vneck: "M92 42 L120 80 L148 42",
    sweetheart: "M92 52 Q106 36 120 54 Q134 36 148 52",
    boat: "M88 44 L152 44",
  }[neckline];

  const bodice =
    neckline === "boat"
      ? "M88 44 L152 44 L138 112 L102 112 Z"
      : neckline === "vneck"
        ? "M92 42 L120 80 L148 42 L138 112 L102 112 Z"
        : "M92 52 Q106 36 120 54 Q134 36 148 52 L138 112 L102 112 Z";

  let skirt;
  if (style === "mermaid") {
    const knee = Math.min(205, hem - 38);
    skirt =
      `M102 112 L138 112 Q146 150 136 ${knee} Q ${120 + half + 14} ${hem - 24} ${120 + half + 18} ${hem} ` +
      `Q120 ${hem + 12} ${120 - half - 18} ${hem} Q ${120 - half - 14} ${hem - 24} 104 ${knee} Q94 150 102 112 Z`;
  } else {
    skirt =
      `M102 112 L138 112 L${120 + half} ${hem} Q120 ${hem + 12} ${120 - half} ${hem} Z`;
  }

  return (
    <svg className="cprev" viewBox="0 0 240 310" role="img" aria-label="preview">
      <ellipse cx="120" cy="300" rx="90" ry="7" className="cprev__ground" />

      {sleeves === "short" && (
        <>
          <path d="M90 46 Q76 52 74 70 L90 68 Z" fill={fill} className="cprev__part" />
          <path d="M150 46 Q164 52 166 70 L150 68 Z" fill={fill} className="cprev__part" />
        </>
      )}
      {sleeves === "long" && (
        <>
          <path d="M90 46 Q68 74 64 130 L78 132 Q82 88 100 66 Z" fill={fill} className="cprev__part" />
          <path d="M150 46 Q172 74 176 130 L162 132 Q158 88 140 66 Z" fill={fill} className="cprev__part" />
        </>
      )}

      <path d={skirt} fill={fill} className="cprev__part" />
      <path d={bodice} fill={fill} className="cprev__part" />
      <path d={neck} fill="none" className="cprev__line" />
      <path d="M102 112 L138 112" className="cprev__line" />
    </svg>
  );
}

import { useEffect, useState } from "react";
import "./ProductImage.css";

// بيجرّب الفولدرين image و images (ناس بتسمّيه الأول وناس التاني)،
// ولو الصورة مش موجودة بيعرض رسم فني بدل الصورة المكسورة.
// tone بيغيّر التدرج من منتج للتاني. onStatus بيبلّغ "ok" أو "fallback".
function candidates(src) {
  if (!src) return [];
  const bases = [src];
  if (src.includes("/images/")) bases.push(src.replace("/images/", "/image/"));
  else if (src.includes("/image/")) bases.push(src.replace("/image/", "/images/"));
  // لو الصورة محفوظة بامتداد تاني (jpeg, png, webp) بنجربه كمان
  const list = [];
  bases.forEach((base) => {
    list.push(base);
    const stem = base.replace(/\.[a-z0-9]+$/i, "");
    [".jpg", ".jpeg", ".png", ".webp", ".JPG", ".PNG"].forEach((ext) => list.push(stem + ext));
  });
  return [...new Set(list)];
}

// رسومات بديلة حسب نوع القطعة
function Art({ type, category, audience }) {
  if (type === "suit") {
    return (
      <>
        <path d="M18 14L27 8L32 18L37 8L46 14L52 46L48 92H16L12 46Z" />
        <path d="M27 8L32 40L37 8M32 18V62" />
        <path d="M12 46L22 44M52 46L42 44" />
      </>
    );
  }
  if (category === "shoes") {
    return (
      <>
        <path d="M10 62Q10 52 20 50L36 46L52 62V70H10Z" />
        <path d="M14 58L34 52M10 70H52" />
      </>
    );
  }
  if (category === "bouquet") {
    return (
      <>
        <circle cx="32" cy="30" r="10" />
        <circle cx="20" cy="38" r="8" />
        <circle cx="44" cy="38" r="8" />
        <path d="M32 46L26 86M32 46L38 86M26 86H38" />
      </>
    );
  }
  if (category === "jewelry") {
    return (
      <>
        <path d="M12 20Q32 70 52 20" />
        <circle cx="32" cy="60" r="5" />
        <circle cx="22" cy="42" r="2.5" />
        <circle cx="42" cy="42" r="2.5" />
      </>
    );
  }
  if (category === "veil") {
    return (
      <>
        <path d="M32 6Q10 30 14 90H50Q54 30 32 6Z" />
        <path d="M32 10V90M22 30Q20 60 22 90M42 30Q44 60 42 90" />
      </>
    );
  }
  // فستان (أطفال أصغر شوية)
  const scale = audience === "kids" ? 0.82 : 1;
  return (
    <g transform={`translate(${(64 - 64 * scale) / 2} ${96 - 96 * scale}) scale(${scale})`}>
      <path d="M20 8Q26 14 32 9Q38 14 44 8L41 32H23Z" />
      <path d="M23 32Q18 62 8 90H56Q46 62 41 32Z" />
      <path d="M32 34V90M27 34Q24 62 20 90M37 34Q40 62 44 90" />
    </g>
  );
}

export default function ProductImage({
  src,
  alt,
  type = "dress",
  category,
  audience,
  tone = 0,
  className = "",
  onStatus,
  eager = false,
}) {
  const options = candidates(src);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [src]);

  const failed = index >= options.length;

  useEffect(() => {
    if (failed && onStatus) onStatus("fallback");
  }, [failed, onStatus]);

  if (failed) {
    return (
      <div
        className={`pimg pimg--fallback pimg--t${Math.abs(tone) % 4} ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 64 96" aria-hidden="true">
          <Art type={type} category={category} audience={audience} />
        </svg>
      </div>
    );
  }

  return (
    <img
      className={`pimg ${className}`}
      src={options[index]}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      onLoad={() => onStatus && onStatus("ok")}
      onError={() => setIndex((i) => i + 1)}
    />
  );
}

import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import ProductImage from "./ProductImage";
import ProductMedia from "./ProductMedia";
import "./Gallery.css";

// معرض صور: صورة كبيرة بتتكبّر لما تقفي عليها بالماوس (أو تدوسي عليها في الموبايل)،
// وصور صغيرة تحتها. لو المنتج ليه صورة واحدة بنضيف "منظر تفصيلي" مكبّر من نفس الصورة.
// ولو المنتج عنده أكتر من صورة (images)، كلها بتظهر. شوفي IMAGES.md.
export default function Gallery({ product, name }) {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const [hasPhoto, setHasPhoto] = useState(true);
  const [zoomOn, setZoomOn] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const onStatus = useCallback((s) => setHasPhoto(s === "ok"), []);

  if (product.type === "set") {
    return (
      <div className="gallery">
        <div className="gallery__main">
          <ProductMedia product={product} alt={name} eager />
        </div>
      </div>
    );
  }

  const list = product.images && product.images.length ? product.images : product.image ? [product.image] : [];
  const views = list.map((src) => ({ src, detail: false }));
  if (hasPhoto && list.length) views.push({ src: list[0], detail: true });

  const current = views[Math.min(active, views.length - 1)] || { src: list[0], detail: false };
  const canZoom = hasPhoto && !current.detail;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const stageStyle = current.detail
    ? { transform: "scale(2.3)", transformOrigin: "50% 28%" }
    : zoomOn && canZoom
      ? { transform: "scale(2)", transformOrigin: `${origin.x}% ${origin.y}%` }
      : undefined;

  return (
    <div className="gallery">
      <div
        className={`gallery__main ${canZoom ? "is-zoomable" : ""}`}
        onMouseEnter={() => setZoomOn(true)}
        onMouseLeave={() => setZoomOn(false)}
        onMouseMove={handleMove}
        onClick={() => {
          // في الموبايل (من غير ماوس) الدوسة بتشغّل وتقفل التكبير
          if (typeof window !== "undefined" && !window.matchMedia("(hover: hover)").matches) {
            setZoomOn((z) => !z);
          }
        }}
      >
        <div className="gallery__stage" style={stageStyle}>
          <ProductImage
            src={current.src}
            alt={name}
            type={product.type}
            category={product.category}
            audience={product.audience}
            tone={product.id}
            eager
            onStatus={onStatus}
          />
        </div>
        {canZoom && <span className="gallery__hint">{t("zoomHint")}</span>}
      </div>

      {views.length > 1 && (
        <div className="gallery__thumbs">
          {views.map((v, i) => (
            <button
              key={i}
              type="button"
              className={`gallery__thumb ${i === active ? "is-active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={v.detail ? t("detailView") : `${t("view")} ${i + 1}`}
            >
              <span
                className="gallery__thumb-img"
                style={v.detail ? { transform: "scale(2.3)", transformOrigin: "50% 28%" } : undefined}
              >
                <ProductImage src={v.src} alt="" type={product.type} tone={product.id} />
              </span>
              {v.detail && <span className="gallery__thumb-label">{t("detailView")}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

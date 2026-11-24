import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { setSavings } from "../data/products";
import ProductMedia from "./ProductMedia";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const name = product.name[lang];
  const savings = product.type === "set" ? setSavings(product) : null;
  const best = savings ? Math.max(savings.rent, savings.buy) : 0;

  return (
    <article className="pcard">
      <Link to={`/products/${product.id}`} className="pcard__media" aria-label={name}>
        <ProductMedia product={product} alt={name} />
        <span className="pcard__tag">{t(`category_${product.category}`)}</span>
        {best > 0 && (
          <span className="pcard__save">{t("saveUpTo", { percent: best })}</span>
        )}
      </Link>

      <h3 className="pcard__name">
        <Link to={`/products/${product.id}`}>{name}</Link>
      </h3>

      <div className="pcard__prices">
        {product.rentPricePerDay != null && (
          <span>
            {t("rent")}: <strong>{product.rentPricePerDay}</strong> {t("perDay")}
          </span>
        )}
        {product.buyPrice != null && (
          <span>
            {t("buy")}: <strong>{product.buyPrice.toLocaleString("en-US")}</strong>{" "}
            {t("currency")}
          </span>
        )}
      </div>
    </article>
  );
}

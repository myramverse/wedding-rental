import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import { findProduct } from "../data/products";
import { COLORS } from "../data/filters";
import { customLines } from "../utils/custom";
import { formatDate } from "../utils/storage";
import ProductMedia from "../components/ProductMedia";
import CustomPreview from "../components/CustomPreview";
import "./Cart.css";

export default function Cart() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { items, removeItem, clearCart, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="page-head">
          <h1 className="page-title">{t("cart")}</h1>
        </div>
        <div className="empty">
          <p>{t("cartEmpty")}</p>
          <Link to="/products" className="btn btn--primary">
            {t("shopNow")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-head">
        <h1 className="page-title">{t("cart")}</h1>
      </div>

      <div className="cart__list">
        {items.map((item) => {
          const isCustom = item.mode === "custom" || item.kind === "custom";
          const product = isCustom ? null : findProduct(item.productId);
          if (!isCustom && !product) return null;

          const name = isCustom ? t("customDress") : product.name[lang];
          const colorKey =
            product && item.colorIndex != null ? product.colors[item.colorIndex] : null;

          return (
            <div key={item.id} className="cart__item">
              <div className="cart__img">
                {isCustom ? (
                  <div className="cart__preview">
                    <CustomPreview options={item.options} />
                  </div>
                ) : (
                  <ProductMedia product={product} alt={name} />
                )}
              </div>

              <div className="cart__info">
                <h3>{name}</h3>
                <p>
                  <span className={`badge ${item.mode === "rent" ? "badge--rent" : ""}`}>
                    {t(item.mode)}
                  </span>
                </p>

                {isCustom ? (
                  customLines(item, t, lang).map((line) => <p key={line}>{line}</p>)
                ) : (
                  <>
                    {(item.size || colorKey) && (
                      <p>
                        {item.size && (
                          <>
                            {t("size")}: {item.size}
                          </>
                        )}
                        {item.size && colorKey && " · "}
                        {colorKey && (
                          <>
                            {t("color")}: {COLORS[colorKey][lang]}
                          </>
                        )}
                      </p>
                    )}
                    {item.mode === "rent" && (
                      <p>
                        {t("period")}: {formatDate(item.from, lang)} - {formatDate(item.to, lang)} (
                        {item.days} {t("days")})
                      </p>
                    )}
                  </>
                )}
              </div>

              <div className="cart__side">
                <strong>
                  {item.total.toLocaleString("en-US")} {t("currency")}
                </strong>
                <button className="cart__remove" onClick={() => removeItem(item.id)}>
                  {t("remove")}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="cart__footer">
        <button className="cart__clear" onClick={clearCart}>
          {t("clearCart")}
        </button>
        <p className="cart__total">
          {t("total")}: {total.toLocaleString("en-US")} {t("currency")}
        </p>
        <Link to="/checkout" className="btn btn--primary">
          {t("checkout")}
        </Link>
      </div>
    </div>
  );
}

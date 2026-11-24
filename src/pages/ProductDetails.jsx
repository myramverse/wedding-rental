import { useState } from "react";
import { useParams, Link, useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { findProduct, products, setSavings } from "../data/products";
import { COLORS } from "../data/filters";
import { useCart } from "../context/CartContext";
import { daysBetween, todayString } from "../utils/storage";
import Gallery from "../components/Gallery";
import DatePicker from "../components/DatePicker";
import SizeFinder from "../components/SizeFinder";
import ProductCard from "../components/ProductCard";
import "./ProductDetails.css";

function ProductDetailsInner({ id }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [searchParams] = useSearchParams();

  const product = findProduct(id);
  const parts = product && product.type === "set" ? product.includes.map(findProduct).filter(Boolean) : [];

  // لو جاي من زرار "إيجار" أو "شراء" في الكارت، بنفتح على الاختيار ده (لو المنتج بيدعمه)
  const wantedMode = searchParams.get("mode");
  const supportsRent = product && product.rentPricePerDay != null;
  const supportsBuy = product && product.buyPrice != null;
  const [mode, setMode] = useState(
    wantedMode === "buy" && supportsBuy ? "buy" : wantedMode === "rent" && supportsRent ? "rent" : supportsRent ? "rent" : "buy"
  );
  const [size, setSize] = useState(product && product.sizes.length ? product.sizes[0] : "");
  const [partSizes, setPartSizes] = useState(() => parts.map((p) => p.sizes[0]));
  const [colorIndex, setColorIndex] = useState(0);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  if (!product) {
    return (
      <div className="container empty">
        <p>{t("notFound")}</p>
        <Link to="/products" className="btn btn--ghost">
          {t("back")}
        </Link>
      </div>
    );
  }

  const isSet = product.type === "set";
  const canRent = product.rentPricePerDay != null;
  const canBuy = product.buyPrice != null;
  const days = daysBetween(from, to);
  const dateInvalid = mode === "rent" && from && to && days === 0;
  const total = mode === "rent" ? days * product.rentPricePerDay : product.buyPrice;
  const canAdd = mode === "buy" || days > 0;
  const savings = isSet ? setSavings(product) : null;

  const setPartSize = (index, value) =>
    setPartSizes((list) => list.map((s, i) => (i === index ? value : s)));

  const handleAdd = () => {
    if (!canAdd) return;
    addItem({
      productId: product.id,
      mode,
      size: isSet ? partSizes.join(" / ") : size,
      colorIndex: product.colors.length ? colorIndex : null,
      from: mode === "rent" ? from : null,
      to: mode === "rent" ? to : null,
      days: mode === "rent" ? days : null,
      total,
    });
    navigate("/cart");
  };

  const specs = [
    ["spec_category", t(`category_${product.category}`)],
    ["spec_for", t(`audience_${product.audience}`)],
    product.length && ["spec_length", t(`length_${product.length}`)],
    product.style && ["spec_style", t(`style_${product.style}`)],
    product.fabricKey && ["spec_fabric", t(`fabric_${product.fabricKey}`)],
  ].filter(Boolean);

  const related = products
    .filter((p) => p.id !== product.id && p.type === product.type && p.audience === product.audience)
    .slice(0, 4);

  return (
    <div className="container details">
      <Link className="details__back" to="/products">
        {t("back")}
      </Link>

      <div className="details__layout">
        <Gallery product={product} name={product.name[lang]} />

        <div className="details__info">
          <p className="details__eyebrow">{t(`category_${product.category}`)}</p>
          <h1 className="details__title">{product.name[lang]}</h1>
          <p className="details__desc">{product.description[lang]}</p>

          <div className="details__prices">
            {canRent && (
              <p>
                {t("rentPrice")}: <strong>{product.rentPricePerDay}</strong> {t("perDay")}
                {savings && savings.rent > 0 && (
                  <span className="details__save">{t("saveUpTo", { percent: savings.rent })}</span>
                )}
              </p>
            )}
            {canBuy && (
              <p>
                {t("buyPrice")}: <strong>{product.buyPrice.toLocaleString("en-US")}</strong>{" "}
                {t("currency")}
                {savings && savings.buy > 0 && (
                  <span className="details__save">{t("saveUpTo", { percent: savings.buy })}</span>
                )}
              </p>
            )}
          </div>

          {canRent && canBuy && (
            <div className="details__modes" role="group" aria-label={t("mode")}>
              <button
                type="button"
                className={mode === "rent" ? "is-active" : ""}
                onClick={() => setMode("rent")}
              >
                {t("rent")}
              </button>
              <button
                type="button"
                className={mode === "buy" ? "is-active" : ""}
                onClick={() => setMode("buy")}
              >
                {t("buy")}
              </button>
            </div>
          )}

          {isSet ? (
            <ul className="details__parts">
              {parts.map((part, i) => (
                <li key={part.id}>
                  <div className="details__part-head">
                    <Link to={`/products/${part.id}`}>{part.name[lang]}</Link>
                    <label className="details__part-size">
                      {t("size")}
                      <select value={partSizes[i]} onChange={(e) => setPartSize(i, e.target.value)}>
                        {part.sizes.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  {(part.type === "dress" || part.type === "suit") && (
                    <SizeFinder
                      audience={part.audience}
                      available={part.sizes}
                      onSelect={(s) => setPartSize(i, s)}
                    />
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <>
              <div className="details__row">
                {product.sizes.length > 0 && (
                  <label className="field">
                    {t("size")}
                    <select value={size} onChange={(e) => setSize(e.target.value)}>
                      {product.sizes.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {product.colors.length > 0 && (
                  <label className="field">
                    {t("color")}
                    <select
                      value={colorIndex}
                      onChange={(e) => setColorIndex(Number(e.target.value))}
                    >
                      {product.colors.map((c, i) => (
                        <option key={c} value={i}>
                          {COLORS[c][lang]}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>

              {product.sizes.length > 0 && (product.type === "dress" || product.type === "suit") && (
                <SizeFinder
                  audience={product.audience}
                  available={product.sizes}
                  onSelect={setSize}
                />
              )}
            </>
          )}

          {mode === "rent" && (
            <>
              <div className="details__row">
                <div className="field">
                  <span>{t("rentFrom")}</span>
                  <DatePicker value={from} min={todayString()} onChange={setFrom} />
                </div>
                <div className="field">
                  <span>{t("rentTo")}</span>
                  <DatePicker
                    value={to}
                    min={from || todayString()}
                    onChange={setTo}
                    invalid={Boolean(dateInvalid)}
                  />
                </div>
              </div>
              {dateInvalid && <p className="field__error">{t("dateError")}</p>}
              <p className="details__days">
                {t("days")}: {days}
              </p>
            </>
          )}

          <p className="details__total">
            {t("total")}: {total.toLocaleString("en-US")} {t("currency")}
          </p>

          <button className="btn btn--primary" onClick={handleAdd} disabled={!canAdd}>
            {t("addToCart")}
          </button>
        </div>
      </div>

      <div className="details__more">
        <section>
          <h2>{t("specsTitle")}</h2>
          <dl className="specs">
            {specs.map(([label, value]) => (
              <div key={label}>
                <dt>{t(label)}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="faq">
          <details open>
            <summary>{t("includedTitle")}</summary>
            <ul>
              <li>{t("inc1")}</li>
              <li>{t("inc2")}</li>
              <li>{t("inc3")}</li>
            </ul>
          </details>
          <details>
            <summary>{t("policyTitle")}</summary>
            <ul>
              <li>{t("pol1")}</li>
              <li>{t("pol2")}</li>
              <li>{t("pol3")}</li>
            </ul>
          </details>
        </section>
      </div>

      {related.length > 0 && (
        <section className="details__related">
          <h2>{t("relatedTitle")}</h2>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// الـ key بيخلّي React يبدأ الصفحة من الأول لما تتنقلي لمنتج تاني (من "ممكن يعجبك كمان")
export default function ProductDetails() {
  const { id } = useParams();
  return <ProductDetailsInner key={id} id={id} />;
}

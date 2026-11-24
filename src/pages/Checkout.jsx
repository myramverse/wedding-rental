import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrdersContext";
import { findProduct } from "../data/products";
import { COLORS } from "../data/filters";
import { customLines } from "../utils/custom";
import { todayString } from "../utils/storage";
import DatePicker from "../components/DatePicker";
import "./Checkout.css";

export default function Checkout() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { addOrder } = useOrders();

  const [form, setForm] = useState({
    fullName: user ? user.name : "",
    phone: "",
    fittingDate: "",
    fittingTime: "morning",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="page-head">
          <h1 className="page-title">{t("checkoutTitle")}</h1>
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

  const isCustom = (i) => i.mode === "custom" || i.kind === "custom";
  const hasRent = items.some((i) => i.mode === "rent");
  const hasBuy = items.some((i) => i.mode === "buy");
  const hasCustom = items.some(isCustom);
  // الإيجار والتفصيل محتاجين بروفة، والشراء محتاج عنوان توصيل
  const needsFitting = hasRent || hasCustom;

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    if (form.fullName.trim().length < 3) e.fullName = "errName";
    if (!/^01[0-9]{9}$/.test(form.phone.trim())) e.phone = "errPhone";
    if (needsFitting && (!form.fittingDate || form.fittingDate < todayString())) {
      e.fittingDate = "errFittingDate";
    }
    if (hasBuy && form.address.trim().length < 8) e.address = "errAddress";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const tAr = i18n.getFixedT("ar");
    const tEn = i18n.getFixedT("en");

    const orderItems = items.map((item) => {
      if (isCustom(item)) {
        return {
          name: { ar: tAr("customDress"), en: tEn("customDress") },
          color: null,
          mode: "custom",
          size: "",
          from: null,
          to: null,
          days: null,
          total: item.total,
          details: {
            ar: customLines(item, tAr, "ar"),
            en: customLines(item, tEn, "en"),
          },
        };
      }
      const product = findProduct(item.productId);
      const colorKey = item.colorIndex != null ? product.colors[item.colorIndex] : null;
      return {
        name: product.name,
        color: colorKey ? { ar: COLORS[colorKey].ar, en: COLORS[colorKey].en } : null,
        mode: item.mode,
        size: item.size || "",
        from: item.from,
        to: item.to,
        days: item.days,
        total: item.total,
      };
    });

    addOrder({
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        address: hasBuy ? form.address.trim() : "",
        fittingDate: needsFitting ? form.fittingDate : "",
        fittingTime: needsFitting ? form.fittingTime : "",
        notes: form.notes.trim(),
      },
      items: orderItems,
      total,
    });
    clearCart();
    navigate("/orders", { state: { placed: true } });
  };

  const fieldClass = (key) => `field ${errors[key] ? "field--invalid" : ""}`;

  return (
    <div className="container">
      <div className="page-head">
        <h1 className="page-title">{t("checkoutTitle")}</h1>
      </div>

      <div className="checkout">
        <form className="checkout__form" onSubmit={handleSubmit} noValidate>
          <h2>{t("contactSection")}</h2>
          <label className={fieldClass("fullName")}>
            {t("fullName")}
            <input value={form.fullName} onChange={setField("fullName")} />
            {errors.fullName && <span className="field__error">{t(errors.fullName)}</span>}
          </label>

          <label className={fieldClass("phone")}>
            {t("phone")}
            <input
              type="tel"
              inputMode="numeric"
              value={form.phone}
              onChange={setField("phone")}
              placeholder="01012345678"
            />
            {errors.phone && <span className="field__error">{t(errors.phone)}</span>}
          </label>

          {needsFitting && (
            <>
              <h2>{t("fittingSection")}</h2>
              <div className="checkout__row">
                <div className={fieldClass("fittingDate")}>
                  <span>{t("fittingDate")}</span>
                  <DatePicker
                    value={form.fittingDate}
                    min={todayString()}
                    invalid={Boolean(errors.fittingDate)}
                    onChange={(v) => setForm((f) => ({ ...f, fittingDate: v }))}
                  />
                  {errors.fittingDate && (
                    <span className="field__error">{t(errors.fittingDate)}</span>
                  )}
                </div>

                <label className="field">
                  {t("fittingTime")}
                  <select value={form.fittingTime} onChange={setField("fittingTime")}>
                    <option value="morning">{t("morning")}</option>
                    <option value="afternoon">{t("afternoon")}</option>
                    <option value="evening">{t("evening")}</option>
                  </select>
                </label>
              </div>
            </>
          )}

          {hasBuy && (
            <>
              <h2>{t("deliverySection")}</h2>
              <label className={fieldClass("address")}>
                {t("address")}
                <textarea rows={3} value={form.address} onChange={setField("address")} />
                {errors.address && <span className="field__error">{t(errors.address)}</span>}
              </label>
            </>
          )}

          <label className="field">
            {t("notes")}
            <textarea rows={2} value={form.notes} onChange={setField("notes")} />
          </label>

          <p className="checkout__note">{t("paymentNote")}</p>

          <button type="submit" className="btn btn--primary">
            {t("placeOrder")}
          </button>
        </form>

        <aside className="checkout__summary">
          <h2>{t("orderSummary")}</h2>
          <ul>
            {items.map((item) => {
              const custom = isCustom(item);
              const product = custom ? null : findProduct(item.productId);
              if (!custom && !product) return null;
              return (
                <li key={item.id}>
                  <span>
                    {custom ? t("customDress") : product.name[lang]}
                    <small>
                      {t(item.mode)}
                      {item.size ? ` · ${item.size}` : ""}
                    </small>
                  </span>
                  <strong>
                    {item.total.toLocaleString("en-US")} {t("currency")}
                  </strong>
                </li>
              );
            })}
          </ul>
          <p className="checkout__total">
            {t("total")}: {total.toLocaleString("en-US")} {t("currency")}
          </p>
        </aside>
      </div>
    </div>
  );
}

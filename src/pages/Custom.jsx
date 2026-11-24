import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import {
  BASE_PRICE, CUSTOM_COLORS, CUSTOM_OPTIONS, DEFAULT_CUSTOM, LEAD_DAYS, customPrice,
} from "../data/custom";
import { COLORS } from "../data/filters";
import { addDays, load, save, todayString } from "../utils/storage";
import DatePicker from "../components/DatePicker";
import CustomPreview from "../components/CustomPreview";
import "./Custom.css";

const MEASURES = ["height", "bust", "waist", "hips"];
const GROUP_LABELS = {
  style: "lbl_style",
  sleeves: "lbl_sleeves",
  neckline: "lbl_neckline",
  length: "lbl_length",
  fabric: "lbl_fabric",
};

export default function Custom() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const navigate = useNavigate();
  const { addItem } = useCart();

  const [options, setOptions] = useState(DEFAULT_CUSTOM);
  const [measures, setMeasures] = useState(() => load("measurements", {}));
  const [eventDate, setEventDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState({});

  const minDate = addDays(todayString(), LEAD_DAYS);
  const total = customPrice(options);

  const setOption = (key, value) => setOptions((o) => ({ ...o, [key]: value }));

  const handleAdd = (e) => {
    e.preventDefault();
    const found = {};
    MEASURES.forEach((m) => {
      const n = Number(measures[m]);
      if (!measures[m] || Number.isNaN(n) || n < 40 || n > 220) found[m] = "errMeasure";
    });
    if (!eventDate || eventDate < minDate) found.eventDate = "errEventDate";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    save("measurements", measures);
    addItem({
      kind: "custom",
      mode: "custom",
      options,
      measurements: measures,
      eventDate,
      notes: notes.trim(),
      total,
    });
    navigate("/cart");
  };

  return (
    <div className="container custom">
      <div className="page-head">
        <h1 className="page-title">{t("customTitle")}</h1>
        <p className="custom__lead">{t("customLead", { days: LEAD_DAYS })}</p>
      </div>

      <form className="custom__layout" onSubmit={handleAdd} noValidate>
        <div className="custom__form">
          {Object.keys(CUSTOM_OPTIONS).map((key) => (
            <fieldset key={key} className="custom__group">
              <legend>{t(GROUP_LABELS[key])}</legend>
              <div className="chips">
                {CUSTOM_OPTIONS[key].values.map((v) => {
                  const price = CUSTOM_OPTIONS[key].price[v];
                  return (
                    <button
                      key={v}
                      type="button"
                      className={`chip ${options[key] === v ? "is-active" : ""}`}
                      onClick={() => setOption(key, v)}
                      aria-pressed={options[key] === v}
                    >
                      {t(`${key}_${v}`)}
                      {price !== 0 && (
                        <small>{price > 0 ? `+${price}` : price}</small>
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <fieldset className="custom__group">
            <legend>{t("color")}</legend>
            <div className="chips">
              {CUSTOM_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`swatch ${options.color === c ? "is-active" : ""}`}
                  style={{ background: COLORS[c].hex }}
                  onClick={() => setOption("color", c)}
                  aria-label={COLORS[c][lang]}
                  aria-pressed={options.color === c}
                  title={COLORS[c][lang]}
                />
              ))}
              <span className="custom__colorname">{COLORS[options.color][lang]}</span>
            </div>
          </fieldset>

          <fieldset className="custom__group">
            <legend>{t("customMeasures")}</legend>
            <div className="custom__measures">
              {MEASURES.map((m) => (
                <label key={m} className={`field ${errors[m] ? "field--invalid" : ""}`}>
                  {t(`m_${m}`)} ({t("cm")})
                  <input
                    type="number"
                    inputMode="numeric"
                    min="40"
                    max="220"
                    value={measures[m] || ""}
                    onChange={(e) => setMeasures((v) => ({ ...v, [m]: e.target.value }))}
                  />
                  {errors[m] && <span className="field__error">{t(errors[m])}</span>}
                </label>
              ))}
            </div>
          </fieldset>

          <div className={`field ${errors.eventDate ? "field--invalid" : ""}`}>
            <span>{t("eventDate")}</span>
            <DatePicker
              value={eventDate}
              min={minDate}
              invalid={Boolean(errors.eventDate)}
              onChange={setEventDate}
            />
            {errors.eventDate && (
              <span className="field__error">{t(errors.eventDate, { days: LEAD_DAYS })}</span>
            )}
          </div>

          <label className="field">
            {t("notes")}
            <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
        </div>

        <aside className="custom__summary">
          <div className="custom__preview">
            <CustomPreview options={options} />
          </div>

          <dl className="custom__list">
            <div>
              <dt>{t("customBase")}</dt>
              <dd>{BASE_PRICE.toLocaleString("en-US")} {t("currency")}</dd>
            </div>
            {Object.keys(CUSTOM_OPTIONS).map((key) => {
              const price = CUSTOM_OPTIONS[key].price[options[key]];
              return (
                <div key={key}>
                  <dt>{t(`${key}_${options[key]}`)}</dt>
                  <dd>{price === 0 ? "—" : `${price > 0 ? "+" : ""}${price}`}</dd>
                </div>
              );
            })}
          </dl>

          <p className="custom__total">
            {t("customEstimate")}: {total.toLocaleString("en-US")} {t("currency")}
          </p>
          <p className="custom__note">{t("customNote")}</p>

          <button type="submit" className="btn btn--primary">
            {t("addToCart")}
          </button>
        </aside>
      </form>
    </div>
  );
}

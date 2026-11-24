import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FIELDS, recommendSize } from "../data/sizeCharts";
import { load, save } from "../utils/storage";
import "./SizeFinder.css";

// اعرفي مقاسك: بتدخلي قياساتك بالسنتيمتر، والموقع يقترح المقاس من جدول مقاسات تقريبي.
export default function SizeFinder({ audience, available, onSelect }) {
  const { t } = useTranslation();
  const fields = FIELDS[audience];
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(() => load("measurements", {}));
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  if (!fields) return null;

  const setValue = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const handleCalculate = (e) => {
    e.preventDefault();
    const found = {};
    fields.forEach((f) => {
      const n = Number(values[f]);
      if (!values[f] || Number.isNaN(n) || n < 40 || n > 220) found[f] = true;
    });
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setResult(null);
      return;
    }
    save("measurements", values);
    setResult(recommendSize(audience, values, available));
  };

  return (
    <div className="sf">
      <button type="button" className="sf__toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 17L17 3l4 4L7 21zM8 12l2 2M11 9l2 2M14 6l2 2" />
        </svg>
        {t("sizeFinder")}
      </button>

      {open && (
        <form className="sf__panel" onSubmit={handleCalculate} noValidate>
          <p className="sf__hint">{t("sizeFinderHint")}</p>

          <div className="sf__grid">
            {fields.map((f) => (
              <label key={f} className={`field ${errors[f] ? "field--invalid" : ""}`}>
                {t(`m_${f}`)} ({t("cm")})
                <input
                  type="number"
                  inputMode="numeric"
                  min="40"
                  max="220"
                  value={values[f] || ""}
                  onChange={setValue(f)}
                />
                {errors[f] && <span className="field__error">{t("errMeasure")}</span>}
              </label>
            ))}
          </div>

          <button type="submit" className="btn btn--ghost">
            {t("calculateSize")}
          </button>

          {result && result.size && (
            <div className="sf__result">
              <p>
                {t("yourSize")}: <strong>{result.size}</strong>
                {!result.exact && <span> · {t("sizeNextAvailable")}</span>}
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  onSelect(result.size);
                  setOpen(false);
                }}
              >
                {t("useSize", { size: result.size })}
              </button>
              <p className="sf__note">{t("sizeApprox")}</p>
            </div>
          )}

          {result && result.outOfRange && (
            <p className="sf__result sf__result--warn">{t("sizeOutOfRange")}</p>
          )}
        </form>
      )}
    </div>
  );
}

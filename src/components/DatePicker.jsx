import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { dateLocale, formatDate, todayString } from "../utils/storage";
import "./DatePicker.css";

const pad = (n) => String(n).padStart(2, "0");
const toStr = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parse = (s) => new Date(`${s}T00:00:00`);

// تقويم بيتبدل مع لغة الموقع (متصفح الجهاز مش بيغيّر لغة input type="date")
export default function DatePicker({ value, onChange, min, invalid = false }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const loc = dateLocale(lang);
  const wrapRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => {
    const d = parse(value || min || todayString());
    return { y: d.getFullYear(), m: d.getMonth() };
  });

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = () => {
    if (!open) {
      const d = parse(value || min || todayString());
      setView({ y: d.getFullYear(), m: d.getMonth() });
    }
    setOpen((o) => !o);
  };

  const shift = (delta) =>
    setView(({ y, m }) => {
      const d = new Date(y, m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const weekStart = lang === "ar" ? 6 : 0; // السبت في العربي، الأحد في الإنجليزي
  const weekdayFmt = new Intl.DateTimeFormat(loc, { weekday: "short" });
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    weekdayFmt.format(new Date(2026, 0, 4 + ((weekStart + i) % 7)))
  );

  const firstDay = new Date(view.y, view.m, 1).getDay();
  const blanks = (firstDay - weekStart + 7) % 7;
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const today = todayString();
  const title = new Intl.DateTimeFormat(loc, { month: "long", year: "numeric" }).format(
    new Date(view.y, view.m, 1)
  );
  const numFmt = new Intl.NumberFormat(loc);

  const cells = [];
  for (let i = 0; i < blanks; i++) cells.push(<span key={`b${i}`} />);
  for (let d = 1; d <= daysInMonth; d++) {
    const str = toStr(view.y, view.m, d);
    const disabled = Boolean(min) && str < min;
    const cls = ["dp__day", str === value ? "is-selected" : "", str === today ? "is-today" : ""]
      .filter(Boolean)
      .join(" ");
    cells.push(
      <button
        type="button"
        key={str}
        className={cls}
        disabled={disabled}
        onClick={() => {
          onChange(str);
          setOpen(false);
        }}
      >
        {numFmt.format(d)}
      </button>
    );
  }

  const prevGlyph = lang === "ar" ? "›" : "‹";
  const nextGlyph = lang === "ar" ? "‹" : "›";

  return (
    <div className="dp" ref={wrapRef}>
      <button
        type="button"
        className={`dp__trigger ${invalid ? "is-invalid" : ""}`}
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className={value ? "" : "dp__placeholder"}>
          {value ? formatDate(value, lang) : t("selectDate")}
        </span>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
      </button>

      {open && (
        <div className="dp__panel" role="dialog" aria-label={title}>
          <div className="dp__head">
            <button type="button" onClick={() => shift(-1)} aria-label={t("prevMonth")}>
              {prevGlyph}
            </button>
            <strong>{title}</strong>
            <button type="button" onClick={() => shift(1)} aria-label={t("nextMonth")}>
              {nextGlyph}
            </button>
          </div>
          <div className="dp__grid dp__weekdays">
            {weekdays.map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </div>
          <div className="dp__grid">{cells}</div>
        </div>
      )}
    </div>
  );
}

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* التخزين غير متاح */
  }
}

export function todayString() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export function daysBetween(from, to) {
  if (!from || !to) return 0;
  const diff = Math.round((new Date(to) - new Date(from)) / 86400000);
  return diff > 0 ? diff : 0;
}

// لغة التواريخ حسب لغة الموقع (أرقام لاتينية في العربي عشان تتماشى مع الأسعار)
export function dateLocale(lang) {
  return lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB";
}

export function formatDate(value, lang) {
  if (!value) return "";
  const d = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat(dateLocale(lang), {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function addDays(value, n) {
  const d = new Date(`${value}T00:00:00`);
  d.setDate(d.getDate() + n);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

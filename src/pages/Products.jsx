import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { products } from "../data/products";
import { COLORS, GROUPS } from "../data/filters";
import ProductCard from "../components/ProductCard";
import "./Products.css";

const getList = (params, key) => (params.get(key) || "").split(",").filter(Boolean);
const sameList = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");

// الأقسام اللي بتظهر كتابات فوق. كل قسم بيحدد audience و type في الرابط.
const SECTIONS = [
  { key: "all", set: {}, labelKey: "all" },
  { key: "dresses", set: { audience: ["women"], type: ["dress"] }, labelKey: "type_dress" },
  { key: "suits", set: { audience: ["men"], type: ["suit"] }, labelKey: "type_suit" },
  { key: "kids", set: { audience: ["kids"] }, labelKey: "audience_kids" },
  { key: "accessories", set: { type: ["accessory"] }, labelKey: "type_accessory" },
  { key: "sets", set: { type: ["set"] }, labelKey: "type_set" },
];

// الاختيارات اللي بتظهر فوق بعد ما تدخلي قسم، وبعدها اللي جوه "فلاتر إضافية"
const ROW_KEYS = ["category", "fabric", "style", "length"];
const MORE_KEYS = ["color", "mode"];
const REFINE_KEYS = [...ROW_KEYS, ...MORE_KEYS];

// المنتج بيطابق لو في كل مجموعة مختارة، قيمة واحدة على الأقل بتتطابق (أو داخل المجموعة، و بين المجموعات)
function matches(p, filters, skip) {
  return GROUPS.every(
    (g) => g.key === skip || filters[g.key].length === 0 || g.get(p).some((v) => filters[g.key].includes(v))
  );
}

export default function Products() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [searchParams, setSearchParams] = useSearchParams();
  const [showMore, setShowMore] = useState(false);

  // كل الفلاتر وكلمة البحث بتتخزن في الرابط، فأي لينك (زي من الرئيسية) بيفتح الصفحة مفلترة
  const filters = {};
  GROUPS.forEach((g) => {
    filters[g.key] = getList(searchParams, g.key);
  });
  const query = searchParams.get("q") || "";

  const update = (mutate) => {
    const next = new URLSearchParams(searchParams);
    mutate(next);
    setSearchParams(next, { replace: true });
  };

  const setQuery = (value) =>
    update((next) => {
      if (value) next.set("q", value);
      else next.delete("q");
    });

  const toggle = (key, value) =>
    update((next) => {
      const list = getList(searchParams, key);
      const updated = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
      if (updated.length) next.set(key, updated.join(","));
      else next.delete(key);
    });

  // الدخول على قسم: بنمسح كل الفلاتر ونحط بس audience/type بتوع القسم
  const openSection = (section) =>
    update((next) => {
      GROUPS.forEach((g) => next.delete(g.key));
      Object.entries(section.set).forEach(([k, v]) => next.set(k, v.join(",")));
    });

  // مسح الفلاتر الفرعية بس (القسم يفضل زي ما هو)
  const clearRefine = () =>
    update((next) => {
      REFINE_KEYS.forEach((k) => next.delete(k));
    });

  const labelOf = (group, value) =>
    group === "color" ? COLORS[value][lang] : t(`${group}_${value}`);

  const matchesQuery = (p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const haystack = [
      p.name.ar,
      p.name.en,
      p.fabricKey && t(`fabric_${p.fabricKey}`),
      p.style && t(`style_${p.style}`),
      t(`category_${p.category}`),
      t(`type_${p.type}`),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  };

  const filtered = products.filter((p) => matches(p, filters, null) && matchesQuery(p));

  // عدد النتايج لكل اختيار (من غير ما نحسب فلتر مجموعته نفسها)
  const countFor = (group, value) => {
    const g = GROUPS.find((x) => x.key === group);
    return products.filter(
      (p) => matches(p, filters, group) && matchesQuery(p) && g.get(p).includes(value)
    ).length;
  };

  // القسم النشط حسب الرابط
  const activeSection =
    SECTIONS.find(
      (s) =>
        s.key !== "all" &&
        sameList(filters.audience, s.set.audience || []) &&
        sameList(filters.type, s.set.type || [])
    )?.key || "all";

  // لو الرابط فيه audience/type مش مطابقين لأي قسم، بنعرضهم كشارة تتمسح
  const strayPairs =
    activeSection === "all"
      ? ["audience", "type"].flatMap((k) => filters[k].map((v) => ({ group: k, value: v })))
      : [];

  const refineCount = REFINE_KEYS.reduce((n, k) => n + filters[k].length, 0);
  const moreSelected = MORE_KEYS.reduce((n, k) => n + filters[k].length, 0);
  const showRows = activeSection !== "all" || refineCount > 0;
  const moreOpen = showMore || moreSelected > 0;

  const sectionCount = (s) =>
    products.filter(
      (p) =>
        matchesQuery(p) &&
        Object.entries(s.set).every(([k, vals]) => GROUPS.find((g) => g.key === k).get(p).some((v) => vals.includes(v)))
    ).length;

  // صف اختيارات واحد (شارات أفقية)
  const renderRow = (key) => {
    const g = GROUPS.find((x) => x.key === key);
    const counts = g.values.map((v) => ({ v, n: countFor(key, v) }));
    const visible = counts.filter((c) => c.n > 0 || filters[key].includes(c.v));
    if (visible.length < 2 && filters[key].length === 0) return null;
    return (
      <div className="frow" key={key}>
        <span className="frow__label">{t(`group_${key}`)}</span>
        <div className="chips">
          {visible.map(({ v, n }) => {
            const on = filters[key].includes(v);
            return (
              <button
                key={v}
                type="button"
                className={`chip ${on ? "is-on" : ""}`}
                aria-pressed={on}
                onClick={() => toggle(key, v)}
              >
                {key === "color" && <span className="chip__dot" style={{ background: COLORS[v].hex }} />}
                {labelOf(key, v)}
                <span className="chip__n">{n}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const moreHasOptions = MORE_KEYS.some((k) => renderRow(k) !== null);

  return (
    <div className="container">
      <div className="page-head">
        <h1 className="page-title">{t("products")}</h1>
      </div>

      <div className="plist__bar">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("search")}
          aria-label={t("search")}
        />
      </div>

      {/* الأقسام فوق */}
      <nav className="sections" aria-label={t("products")}>
        {SECTIONS.map((s) => (
          <button
            key={s.key}
            type="button"
            className={`section-tab ${activeSection === s.key ? "is-on" : ""}`}
            aria-current={activeSection === s.key ? "true" : undefined}
            onClick={() => openSection(s)}
          >
            {t(s.labelKey)}
            <span className="section-tab__n">{sectionCount(s)}</span>
          </button>
        ))}
      </nav>

      {/* اختيارات القسم: خامة، قصّة، مناسبة، طول */}
      {(showRows || strayPairs.length > 0) && (
        <div className="fbar">
          {strayPairs.length > 0 && (
            <div className="frow">
              <div className="chips">
                {strayPairs.map(({ group, value }) => (
                  <button key={`${group}-${value}`} type="button" className="chip is-on" onClick={() => toggle(group, value)}>
                    {labelOf(group, value)} <span aria-hidden="true">×</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {showRows && ROW_KEYS.map(renderRow)}

          {showRows && moreHasOptions && (
            <>
              <button
                type="button"
                className="fbar__more"
                onClick={() => setShowMore((s) => !s)}
                aria-expanded={moreOpen}
              >
                {t("moreFilters")}
                {moreSelected > 0 ? ` (${moreSelected})` : ""} {moreOpen ? "▲" : "▼"}
              </button>
              {moreOpen && MORE_KEYS.map(renderRow)}
            </>
          )}
        </div>
      )}

      <div className="plist__meta">
        <p>{t("resultsCount", { count: filtered.length })}</p>
        {refineCount > 0 && (
          <button type="button" className="fpanel__clear" onClick={clearRefine}>
            {t("clearFilters")}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <p>{t("noResults")}</p>
          {refineCount > 0 && (
            <button type="button" className="btn btn--ghost" onClick={clearRefine}>
              {t("clearFilters")}
            </button>
          )}
        </div>
      ) : (
        <div className="grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

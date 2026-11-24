import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { findProduct, products } from "../data/products";
import ProductCard from "../components/ProductCard";
import ProductMedia from "../components/ProductMedia";
import "./Home.css";

const whyIcons = [
  // تنضيف
  <path key="a" d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z" />,
  // بروفة (مقص / ميزان)
  <path key="b" d="M4 17l6-12 2 4-4 8zM14 5l6 12M3 20h18" />,
  // تعديلات
  <path key="c" d="M5 19l4-1 9-9-3-3-9 9zM14 6l3 3" />,
  // إيجار أو شراء
  <path key="d" d="M7 7h11l-1.5 8h-8zM7 7L6 4H3M10 20a1 1 0 1 0 0-.01M16 20a1 1 0 1 0 0-.01" />,
];

// الأقسام الرئيسية: صورة المنتج بتتجاب من المنتج المكتوب id بتاعه
const collections = [
  { key: "women", to: "/products?audience=women&type=dress", productId: 1 },
  { key: "men", to: "/products?audience=men&type=suit", productId: 5 },
  { key: "kids", to: "/products?audience=kids", productId: 17 },
  { key: "accessories", to: "/products?type=accessory", productId: 22 },
  { key: "sets", to: "/products?type=set", productId: 23 },
];

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const heroProduct = findProduct(1);

  const bridal = products.filter((p) => p.category === "bridal").slice(0, 4);
  const groom = products.filter((p) => p.audience === "men" && p.type === "suit").slice(0, 4);
  const sets = products.filter((p) => p.type === "set").slice(0, 4);

  const steps = [
    { title: t("step1Title"), text: t("step1Text") },
    { title: t("step2Title"), text: t("step2Text") },
    { title: t("step3Title"), text: t("step3Text") },
  ];

  const why = [1, 2, 3, 4].map((n) => ({
    title: t(`why${n}Title`),
    text: t(`why${n}Text`),
  }));

  const quotes = [1, 2, 3].map((n) => ({
    text: t(`quote${n}Text`),
    name: t(`quote${n}Name`),
  }));

  return (
    <>
      <section className="hero">
        <div className="hero__bg">
          <ProductMedia product={heroProduct} alt={heroProduct.name[lang]} eager />
        </div>
        <div className="hero__shade" />
        <div className="container hero__inner">
          <div className="hero__text">
            <h1 className="hero__title">{t("heroTitle")}</h1>
            <p className="hero__subtitle">{t("heroSubtitle")}</p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn--gold">
                {t("shopNow")}
              </Link>
              <Link to="/custom" className="btn btn--outline-light">
                {t("customNav")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="band band--sand">
        <section className="section container">
          <h2 className="home__title">{t("categories")}</h2>
          <div className="collections">
            {collections.map((c) => {
              const product = findProduct(c.productId);
              return (
                <Link key={c.key} to={c.to} className="collection">
                  <ProductMedia product={product} alt={t(`col_${c.key}`)} />
                  <span className="collection__label">{t(`col_${c.key}`)}</span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <div className="band band--paper">
        <section className="section container">
          <div className="home__head">
            <h2 className="home__title">{t("bridalTitle")}</h2>
            <Link to="/products?category=bridal" className="home__more">
              {t("viewAll")}
            </Link>
          </div>
          <div className="grid grid--4">
            {bridal.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>

      <section className="section container">
        <div className="home__head">
          <div>
            <h2 className="home__title">{t("setsTitle")}</h2>
            <p className="home__lead">{t("setsLead")}</p>
          </div>
          <Link to="/products?type=set" className="home__more">
            {t("viewAll")}
          </Link>
        </div>
        <div className="grid grid--4">
          {sets.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="container">
        <div className="promo">
          <div>
            <h2>{t("customBannerTitle")}</h2>
            <p>{t("customBannerText")}</p>
          </div>
          <Link to="/custom" className="btn btn--light">
            {t("customBannerBtn")}
          </Link>
        </div>
      </section>

      <div className="band band--paper">
        <section className="section container">
          <div className="home__head">
            <h2 className="home__title">{t("groomTitle")}</h2>
            <Link to="/products?audience=men&type=suit" className="home__more">
              {t("viewAll")}
            </Link>
          </div>
          <div className="grid grid--4">
            {groom.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>

      <section className="why">
        <div className="container section">
          <h2 className="home__title">{t("whyTitle")}</h2>
          <div className="why__grid">
            {why.map((w, i) => (
              <div key={i} className="why__card">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {whyIcons[i]}
                </svg>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <h2 className="home__title">{t("howTitle")}</h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={i} className="step">
              <span className="step__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="band band--sky">
        <section className="section container">
          <h2 className="home__title">{t("quotesTitle")}</h2>
          <div className="quotes">
            {quotes.map((q, i) => (
              <figure key={i} className="quote">
                <blockquote>{q.text}</blockquote>
                <figcaption>{q.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>

      <section className="container cta-wrap">
        <div className="cta">
          <h2>{t("ctaTitle")}</h2>
          <p>{t("ctaText")}</p>
          <div className="cta__actions">
            <Link to="/products" className="btn btn--light">
              {t("shopNow")}
            </Link>
            <Link to="/contact" className="btn btn--outline-light">
              {t("contact")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

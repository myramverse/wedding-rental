import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import "./Footer.css";

// استبدلي الروابط دي بحسابات المتجر الحقيقية
const socials = [
  {
    name: "Instagram",
    href: "https://instagram.com/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" />
      </>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com/",
    icon: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />,
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/",
    icon: <path d="M15 3v11.5a3.5 3.5 0 1 1-3.5-3.5M15 3c.5 3 2.5 5 5 5" />,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/201000000000",
    icon: (
      <>
        <path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6L3 21z" />
        <path d="M9 9c0 3 3 6 6 6l1.5-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 9z" />
      </>
    ),
  },
];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <Link to="/" className="footer__brand">
            <Logo size={28} />
            <span>{t("brand")}</span>
          </Link>
          <p>{t("footerBlurb")}</p>

          <p className="footer__heading">{t("followUs")}</p>
          <div className="footer__social" aria-label={t("social")}>
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        <nav className="footer__col" aria-label={t("quickLinks")}>
          <h3 className="footer__heading">{t("quickLinks")}</h3>
          <Link to="/">{t("home")}</Link>
          <Link to="/products">{t("products")}</Link>
          <Link to="/orders">{t("orders")}</Link>
          <Link to="/about">{t("about")}</Link>
        </nav>

        <nav className="footer__col" aria-label={t("customerService")}>
          <h3 className="footer__heading">{t("customerService")}</h3>
          <Link to="/contact">{t("contact")}</Link>
          <Link to="/contact?topic=complaint">{t("complaints")}</Link>
          <Link to="/contact?topic=suggestion">{t("suggestions")}</Link>
          <Link to="/login">{t("login")}</Link>
        </nav>

        <div className="footer__col">
          <h3 className="footer__heading">{t("contactInfo")}</h3>
          <p>
            {t("phoneLabel")}: <span dir="ltr">+20 100 000 0000</span>
          </p>
          <p>
            {t("emailLabel")}: <span dir="ltr">info@wedding-store.example</span>
          </p>
          <p>{t("shopAddress")}</p>
          <p>{t("workingHours")}</p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          © {new Date().getFullYear()} {t("brand")} · {t("footerText")}
        </div>
      </div>
    </footer>
  );
}

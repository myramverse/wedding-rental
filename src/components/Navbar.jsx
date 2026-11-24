import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";
import "./Navbar.css";

// الروابط المهمة بس. الأقسام (فساتين، بدل...) بتتختار من فلاتر صفحة المنتجات
const LINKS = [
  { to: "/", label: "home", end: true },
  { to: "/products", label: "products" },
  { to: "/custom", label: "customNav" },
  { to: "/about", label: "about" },
  { to: "/contact", label: "contact" },
];

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { count } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const searchRef = useRef(null);
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* التخزين غير متاح */
    }
    setTheme(next);
  };

  const toggleLang = () => i18n.changeLanguage(i18n.language === "ar" ? "en" : "ar");
  const close = () => setOpen(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const text = searchText.trim();
    navigate(text ? `/products?q=${encodeURIComponent(text)}` : "/products");
    setSearchText("");
    setSearchOpen(false);
    close();
  };

  const isActive = (link) =>
    link.to === "/" ? location.pathname === "/" : location.pathname.startsWith(link.to);

  const tools = (
    <>
      <button className="navbar__lang" onClick={toggleLang}>
        {t("switchLang")}
      </button>
      <button
        className="navbar__icon"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? t("themeLight") : t("themeDark")}
        title={theme === "dark" ? t("themeLight") : t("themeDark")}
      >
        <Icon>
          {theme === "dark" ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          ) : (
            <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
          )}
        </Icon>
      </button>
    </>
  );

  return (
    <header className="navbar">
      <div className="container navbar__main">
        <button
          className="navbar__toggle"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={t("menu")}
        >
          <span />
          <span />
          <span />
        </button>

        <Link to="/" className="navbar__brand" onClick={close}>
          <Logo />
          <span>{t("brand")}</span>
        </Link>

        <nav className={`navbar__nav ${open ? "is-open" : ""}`} aria-label={t("menu")}>
          <div className="navbar__links">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={isActive(l) ? "active" : ""}
                aria-current={isActive(l) ? "page" : undefined}
                onClick={close}
              >
                {t(l.label)}
              </Link>
            ))}
            <div className="navbar__mobile-tools">{tools}</div>
          </div>
        </nav>

        <div className="navbar__actions">
          <div className="navbar__tools">{tools}</div>
          <button
            className="navbar__icon"
            onClick={() => setSearchOpen((o) => !o)}
            aria-expanded={searchOpen}
            aria-label={t("search")}
            title={t("search")}
          >
            <Icon>
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </Icon>
          </button>

          {user ? (
            <>
              <Link to="/orders" className="navbar__account" onClick={close} title={t("orders")}>
                <Icon>
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                </Icon>
                <span>{t("hello", { name: String(user.name).split(" ")[0] })}</span>
              </Link>
              <button
                className="navbar__icon navbar__logout"
                aria-label={t("logout")}
                title={t("logout")}
                onClick={() => {
                  logout();
                  close();
                }}
              >
                <Icon>
                  <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10" />
                </Icon>
              </button>
            </>
          ) : (
            <Link to="/login" className="navbar__account" onClick={close}>
              <Icon>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </Icon>
              <span>{t("login")}</span>
            </Link>
          )}

          <NavLink to="/cart" className="navbar__icon navbar__cart" onClick={close} aria-label={t("cart")} title={t("cart")}>
            <Icon>
              <path d="M5 8h14l-1.2 11H6.2zM9 8V6a3 3 0 0 1 6 0v2" />
            </Icon>
            {count > 0 && <span className="navbar__count">{count}</span>}
          </NavLink>
        </div>
      </div>

      {searchOpen && (
        <form className="navbar__searchbar" onSubmit={handleSearch} role="search">
          <div className="container navbar__searchbar-inner">
            <input
              ref={searchRef}
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setSearchOpen(false);
              }}
              placeholder={t("searchPlaceholder")}
              aria-label={t("search")}
            />
            <button type="submit" className="btn btn--primary">
              {t("searchBtn")}
            </button>
          </div>
        </form>
      )}

    </header>
  );
}

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="container empty">
      <h1 className="page-title">{t("notFoundTitle")}</h1>
      <p>{t("notFoundText")}</p>
      <Link to="/" className="btn btn--primary">
        {t("goHome")}
      </Link>
    </div>
  );
}

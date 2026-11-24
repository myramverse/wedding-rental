import { useTranslation } from "react-i18next";
import "./About.css";

export default function About() {
  const { t } = useTranslation();
  return (
    <div className="container about">
      <div className="page-head">
        <h1 className="page-title">{t("aboutTitle")}</h1>
      </div>
      <p>{t("aboutP1")}</p>
      <p>{t("aboutP2")}</p>
      <p>{t("aboutP3")}</p>
    </div>
  );
}

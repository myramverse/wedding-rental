import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Contact.css";

export default function Contact() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const topic = searchParams.get("topic");
  const initialSubject = ["complaint", "suggestion"].includes(topic) ? topic : "inquiry";
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: initialSubject,
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    if (form.name.trim().length < 3) found.name = "errName";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = "errEmail";
    if (form.message.trim().length < 10) found.message = "errMessage";
    setErrors(found);
    setSent(false);
    if (Object.keys(found).length > 0) return;

    // الرسالة مش بتتبعت لأي مكان لأن المشروع واجهة فقط
    setForm({ name: "", email: "", subject: initialSubject, message: "" });
    setSent(true);
  };

  const fieldClass = (key) => `field ${errors[key] ? "field--invalid" : ""}`;

  return (
    <div className="container">
      <div className="page-head">
        <h1 className="page-title">{t("contactTitle")}</h1>
      </div>

      <div className="contact">
        <form onSubmit={handleSubmit} noValidate>
          {sent && <p className="alert alert--ok">{t("messageSent")}</p>}

          <label className={fieldClass("name")}>
            {t("name")}
            <input value={form.name} onChange={setField("name")} />
            {errors.name && <span className="field__error">{t(errors.name)}</span>}
          </label>

          <label className={fieldClass("email")}>
            {t("email")}
            <input type="email" value={form.email} onChange={setField("email")} />
            {errors.email && <span className="field__error">{t(errors.email)}</span>}
          </label>

          <label className="field">
            {t("subject")}
            <select value={form.subject} onChange={setField("subject")}>
              <option value="inquiry">{t("subjectInquiry")}</option>
              <option value="complaint">{t("subjectComplaint")}</option>
              <option value="suggestion">{t("subjectSuggestion")}</option>
            </select>
          </label>

          <label className={fieldClass("message")}>
            {t("message")}
            <textarea rows={5} value={form.message} onChange={setField("message")} />
            {errors.message && <span className="field__error">{t(errors.message)}</span>}
          </label>

          <button type="submit" className="btn btn--primary">
            {t("send")}
          </button>
        </form>

        <aside className="contact__info">
          <h2>{t("contactInfo")}</h2>
          <p>{t("shopAddress")}</p>
          <p>{t("workingHours")}</p>
        </aside>
      </div>
    </div>
  );
}

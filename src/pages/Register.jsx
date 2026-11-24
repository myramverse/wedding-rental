import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    if (form.name.trim().length < 3) found.name = "errName";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = "errEmail";
    if (form.password.length < 6) found.password = "errPassword";
    if (form.confirm !== form.password) found.confirm = "errConfirm";
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length > 0) return;

    const result = register({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
    });
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    navigate("/");
  };

  const fieldClass = (key) => `field ${errors[key] ? "field--invalid" : ""}`;

  return (
    <div className="container">
      <form className="auth" onSubmit={handleSubmit} noValidate>
        <h1>{t("registerTitle")}</h1>
        {serverError && <p className="alert alert--error">{t(serverError)}</p>}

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

        <label className={fieldClass("password")}>
          {t("password")}
          <input type="password" value={form.password} onChange={setField("password")} />
          {errors.password && <span className="field__error">{t(errors.password)}</span>}
        </label>

        <label className={fieldClass("confirm")}>
          {t("confirmPassword")}
          <input type="password" value={form.confirm} onChange={setField("confirm")} />
          {errors.confirm && <span className="field__error">{t(errors.confirm)}</span>}
        </label>

        <button type="submit" className="btn btn--primary">
          {t("register")}
        </button>

        <p className="auth__switch">
          {t("haveAccount")} <Link to="/login">{t("login")}</Link>
        </p>
      </form>
    </div>
  );
}

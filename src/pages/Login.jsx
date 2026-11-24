import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = "errEmail";
    if (form.password.length < 6) found.password = "errPassword";
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length > 0) return;

    const result = login({ email: form.email.trim(), password: form.password });
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    navigate("/");
  };

  return (
    <div className="container">
      <form className="auth" onSubmit={handleSubmit} noValidate>
        <h1>{t("loginTitle")}</h1>
        {serverError && <p className="alert alert--error">{t(serverError)}</p>}

        <label className={`field ${errors.email ? "field--invalid" : ""}`}>
          {t("email")}
          <input type="email" value={form.email} onChange={setField("email")} />
          {errors.email && <span className="field__error">{t(errors.email)}</span>}
        </label>

        <label className={`field ${errors.password ? "field--invalid" : ""}`}>
          {t("password")}
          <input type="password" value={form.password} onChange={setField("password")} />
          {errors.password && <span className="field__error">{t(errors.password)}</span>}
        </label>

        <button type="submit" className="btn btn--primary">
          {t("login")}
        </button>

        <p className="auth__switch">
          {t("noAccount")} <Link to="/register">{t("register")}</Link>
        </p>
      </form>
    </div>
  );
}

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useOrders } from "../context/OrdersContext";
import { formatDate } from "../utils/storage";
import "./Orders.css";

export default function Orders() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { orders, removeOrder } = useOrders();
  const [confirmId, setConfirmId] = useState(null);
  const location = useLocation();
  const placed = location.state && location.state.placed;

  return (
    <div className="container">
      <div className="page-head">
        <h1 className="page-title">{t("ordersTitle")}</h1>
      </div>

      {placed && <p className="alert alert--ok">{t("orderPlaced")}</p>}

      {orders.length === 0 ? (
        <div className="empty">
          <p>{t("noOrders")}</p>
          <Link to="/products" className="btn btn--primary">
            {t("shopNow")}
          </Link>
        </div>
      ) : (
        <div className="orders">
          {orders.map((order) => (
            <article key={order.id} className="order">
              <header className="order__head">
                <div>
                  <p className="order__id">
                    {t("orderNumber")}: {order.id}
                  </p>
                  <p className="order__meta">
                    {t("orderDate")}: {formatDate(order.createdAt, lang)}
                  </p>
                </div>
                <span className="badge">{t(order.status)}</span>
              </header>

              <ul className="order__items">
                {order.items.map((item, i) => (
                  <li key={i}>
                    <div>
                      <strong>{item.name[lang]}</strong>
                      <p className="order__meta">
                        <span
                          className={`badge ${item.mode === "rent" ? "badge--rent" : ""}`}
                        >
                          {t(item.mode)}
                        </span>{" "}
                        {item.size && (
                          <>
                            {t("size")}: {item.size}
                          </>
                        )}
                        {item.size && item.color && " · "}
                        {item.color && (
                          <>
                            {t("color")}: {item.color[lang]}
                          </>
                        )}
                      </p>
                      {item.mode === "rent" && (
                        <p className="order__meta">
                          {t("period")}: {formatDate(item.from, lang)} -{" "}
                          {formatDate(item.to, lang)} ({item.days} {t("days")})
                        </p>
                      )}
                      {item.details &&
                        item.details[lang].map((line) => (
                          <p key={line} className="order__meta">
                            {line}
                          </p>
                        ))}
                    </div>
                    <strong>
                      {item.total.toLocaleString("en-US")} {t("currency")}
                    </strong>
                  </li>
                ))}
              </ul>

              {order.customer.fittingDate && (
                <p className="order__meta">
                  {t("fittingOn")}: {formatDate(order.customer.fittingDate, lang)} ·{" "}
                  {t(order.customer.fittingTime)}
                </p>
              )}
              {order.customer.address && (
                <p className="order__meta">
                  {t("address")}: {order.customer.address}
                </p>
              )}

              <p className="order__total">
                {t("total")}: {order.total.toLocaleString("en-US")} {t("currency")}
              </p>

              <div className="order__actions">
                {confirmId === order.id ? (
                  <>
                    <span>{t("confirmDelete")}</span>
                    <button
                      className="order__danger"
                      onClick={() => {
                        removeOrder(order.id);
                        setConfirmId(null);
                      }}
                    >
                      {t("yesDelete")}
                    </button>
                    <button className="order__keep" onClick={() => setConfirmId(null)}>
                      {t("keepOrder")}
                    </button>
                  </>
                ) : (
                  <button className="order__delete" onClick={() => setConfirmId(order.id)}>
                    {t("deleteOrder")}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

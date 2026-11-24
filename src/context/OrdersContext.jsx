import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../utils/storage";

const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(() => load("orders", []));

  useEffect(() => {
    save("orders", orders);
  }, [orders]);

  const addOrder = (order) => {
    const newOrder = {
      ...order,
      id: `WS-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: "pending",
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder.id;
  };

  const removeOrder = (id) =>
    setOrders((prev) => prev.filter((o) => o.id !== id));

  return (
    <OrdersContext.Provider value={{ orders, addOrder, removeOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}

export const useOrders = () => useContext(OrdersContext);

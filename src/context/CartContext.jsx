import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../utils/storage";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => load("cart", []));

  useEffect(() => {
    save("cart", items);
  }, [items]);

  const addItem = (item) =>
    setItems((prev) => [...prev, { ...item, id: Date.now() + Math.random() }]);

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const clearCart = () => setItems([]);

  const total = items.reduce((sum, i) => sum + i.total, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, clearCart, total, count: items.length }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

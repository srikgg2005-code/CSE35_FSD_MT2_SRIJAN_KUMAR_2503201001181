import { createContext, useContext, useEffect, useState } from "react";
import { http } from "../http";

const CartContext = createContext(null);

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ products: 0, units: 0, total: 0 });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function refresh() {
    const [newItems, newSummary] = await Promise.all([
      http("GET", "/cart"),
      http("GET", "/cart/summary"),
    ]);
    setItems(newItems);
    setSummary(newSummary);
  }

  useEffect(() => {
    refresh().catch((err) => setError(err.message));
  }, []);

  // returns true when the change was saved
  async function send(method, path, body) {
    setSaving(true);
    setError("");
    try {
      await http(method, path, body);
      await refresh();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  const value = {
    items,
    summary,
    saving,
    error,
    dismissError: () => setError(""),
    add: (productId, quantity) => send("POST", "/cart", { productId, quantity }),
    setQuantity: (id, quantity) => send("PUT", `/cart/${id}`, { quantity }),
    remove: (id) => send("DELETE", `/cart/${id}`),
    empty: () => send("DELETE", "/cart"),
  };

  return <CartContext value={value}>{children}</CartContext>;
}

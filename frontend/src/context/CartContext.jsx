import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../api/client";

const CartContext = createContext(null);
const STORAGE_KEY = "bayt_shop_cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const syncFromApi = async () => {
    const result = await api.getCart();
    setItems(result.data || []);
  };

  useEffect(() => {
    syncFromApi().catch(() => {});
  }, []);

  const addToCart = async (product) => {
    const existing = items.find((item) => item.id === product.id);
    const payload = {
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image_url: product.image_url,
      quantity: existing ? 1 : 1,
    };
    const result = await api.addCartItem(payload);
    setItems(result.data);
  };

  const updateQuantity = async (id, quantity) => {
    const result = await api.updateCartItem(id, quantity);
    setItems(result.data);
  };

  const removeFromCart = async (id) => {
    const result = await api.removeCartItem(id);
    setItems(result.data);
  };

  const clearCart = () => setItems([]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}

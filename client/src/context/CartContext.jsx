import { createContext, useState } from "react";
import API from "../utils/api";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const fetchCart = async () => {
    const res = await API.get("/cart");
    setCart(res.data);
  };

  const addToCart = async (productId, quantity = 1) => {
    await API.post("/cart", { productId, quantity });
    fetchCart();
  };

  const removeFromCart = async (productId) => {
    await API.delete(`/cart/${productId}`);
    fetchCart();
  };

  return (
    <CartContext.Provider value={{ cart, fetchCart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

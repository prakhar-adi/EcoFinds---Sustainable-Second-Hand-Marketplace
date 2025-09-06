// src/pages/Cart.jsx
import { useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]); // later fetch from backend

  if (cart.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Cart</h1>
      {cart.map((item, i) => (
        <div key={i} className="border p-4 rounded mb-4">
          <h2 className="font-semibold">{item.title}</h2>
          <p>₹{item.price}</p>
        </div>
      ))}
    </div>
  );
}

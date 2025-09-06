// src/pages/Purchases.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function Purchases() {
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/purchases", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => setPurchases(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (purchases.length === 0) return <p>No purchases found.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Purchases</h1>
      {purchases.map((item, i) => (
        <div key={i} className="border p-4 rounded mb-4">
          <h2 className="font-semibold">{item.title}</h2>
          <p>₹{item.price}</p>
          <p className="text-sm text-gray-500">Purchased on {item.date}</p>
        </div>
      ))}
    </div>
  );
}

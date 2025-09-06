// src/pages/AddProduct.jsx
import { useState } from "react";
import axios from "axios";

export default function AddProduct() {
  const [form, setForm] = useState({ title: "", description: "", price: "", image: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/products", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      alert("Product added successfully!");
      setForm({ title: "", description: "", price: "", image: "" });
    } catch (err) {
      console.error(err);
      alert("Error adding product");
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-6">Add Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Title"
          className="w-full border p-2 rounded" required />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description"
          className="w-full border p-2 rounded" required />
        <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Price"
          className="w-full border p-2 rounded" required />
        <input type="text" name="image" value={form.image} onChange={handleChange} placeholder="Image URL"
          className="w-full border p-2 rounded" required />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add Product</button>
      </form>
    </div>
  );
}

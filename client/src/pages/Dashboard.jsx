// src/pages/Dashboard.jsx
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  if (!user) return <p>Please login to view dashboard.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Welcome, {user.username}!</h1>
      <p>Email: {user.email}</p>
      <p className="mt-2">Here you can view your profile, purchases, and listings.</p>
    </div>
  );
}

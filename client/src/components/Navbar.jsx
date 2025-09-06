import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-green-600 p-4 flex justify-between text-white">
      <Link to="/" className="font-bold text-xl">EcoFinds</Link>
      <div className="flex gap-4">
        <Link to="/">Feed</Link>
        {user && <Link to="/add">Add Product</Link>}
        {user && <Link to="/mylistings">My Listings</Link>}
        {user && <Link to="/cart">Cart</Link>}
        {user && <Link to="/purchases">Purchases</Link>}
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-green-700 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-xl font-bold">
            EcoFinds 🌱
          </Link>
          
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-green-200 transition">Home</Link>
            <Link to="/feed" className="hover:text-green-200 transition">Browse</Link>
            <Link to="/add" className="hover:text-green-200 transition">Sell</Link>
            <Link to="/dashboard" className="hover:text-green-200 transition">Dashboard</Link>
          </div>
          
          <div className="flex space-x-4">
            <Link to="/login" className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded transition">
              Login
            </Link>
            <Link to="/register" className="bg-white text-green-700 hover:bg-green-100 px-4 py-2 rounded transition">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

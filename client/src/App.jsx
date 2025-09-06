// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Login from "./pages/Auth/Login";
// import Register from "./pages/Auth/Register";

// function App() {
//   return (
//     <Router>
//       <div className="min-h-screen bg-gray-50">
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
// src/App.jsx



// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Login from "./pages/Auth/Login";
// import Register from "./pages/Auth/Register";
// import Feed from "./pages/Feed";
// import AddProduct from "./pages/AddProduct";
// import MyListings from "./pages/MyListings";
// import ProductDetail from "./pages/ProductDetail";
// import Dashboard from "./pages/Dashboard";
// import Cart from "./pages/Cart";
// import Purchases from "./pages/Purchases";


// function App() {
//   return (

//     <Router>

//       <div className="min-h-screen bg-gray-50">
//         <Navbar />
        
        
//         <div className="container mx-auto px-4 py-6">
//           <Routes>
//             <Route path="/" element={<Feed />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/add" element={<AddProduct />} />
//             <Route path="/mylistings" element={<MyListings />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/cart" element={<Cart />} />
//             <Route path="/purchases" element={<Purchases />} />
//             <Route path="/product/:id" element={<ProductDetail />} />
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;




// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Login from "./pages/Auth/Login";
// import Register from "./pages/Auth/Register";
// import Feed from "./pages/Feed";
// import AddProduct from "./pages/AddProduct";
// import MyListings from "./pages/MyListings";
// import ProductDetail from "./pages/ProductDetail";
// import Dashboard from "./pages/Dashboard";
// import Cart from "./pages/Cart";
// import Purchases from "./pages/Purchases";
// import Home from "./pages/Home"; // Import the Home component

// function App() {
//   return (
//     <Router>
//       <div className="min-h-screen bg-gray-50">
//         <Navbar />
        
//         <div className="container mx-auto px-4 py-6">
//           <Routes>
//             {/* Change this line: Replace Feed with Home for the root path */}
//             <Route path="/" element={<Home />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/feed" element={<Feed />} /> {/* Add Feed as a separate route */}
//             <Route path="/add" element={<AddProduct />} />
//             <Route path="/mylistings" element={<MyListings />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/cart" element={<Cart />} />
//             <Route path="/purchases" element={<Purchases />} />
//             <Route path="/product/:id" element={<ProductDetail />} />
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;



// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Login from "./pages/Auth/Login";
// import Register from "./pages/Auth/Register";
// import Feed from "./pages/Feed";
// import AddProduct from "./pages/AddProduct";
// import MyListings from "./pages/MyListings";
// import ProductDetail from "./pages/ProductDetail";
// import Dashboard from "./pages/Dashboard";
// import Cart from "./pages/Cart";
// import Purchases from "./pages/Purchases";
// import Home from "./pages/Home"; // Make sure this import is correct

// function App() {
//   return (
//     <Router>
//       <div className="min-h-screen bg-gray-50">
//         <Navbar />
        
//         <div className="container mx-auto px-4 py-6">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/feed" element={<Feed />} />
//             <Route path="/add" element={<AddProduct />} />
//             <Route path="/mylistings" element={<MyListings />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/cart" element={<Cart />} />
//             <Route path="/purchases" element={<Purchases />} />
//             <Route path="/product/:id" element={<ProductDetail />} />
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Feed from "./pages/Feed";
import AddProduct from "./pages/AddProduct";
import MyListings from "./pages/MyListings";
import ProductDetail from "./pages/ProductDetail";
import Dashboard from "./pages/Dashboard";
import Cart from "./pages/Cart";
import Purchases from "./pages/Purchases";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* <Navbar /> */}
        
        <div className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/mylistings" element={<MyListings />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/purchases" element={<Purchases />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
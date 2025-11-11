import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Login from "./assets/Login/Login";
import Home from "./components/Home";
import Products from "./product/Products";
import Carts from "./cart/Carts";
import Todos from "./pages/todos";
import Component from "./pages/Component";
import EasyCalculator from "./components/EasyCalculator";
import AnimationApp from "./components/Animationapp";

function App() {
  const [token, setToken] = useState('');
  const [role, setRole] = useState('');
  const [products, setProducts] = useState([]);
  const [carts, setCarts] = useState([]);

  // โหลดสินค้า
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("https://dummyjson.com/products?limit=10");
      const data = await res.json();
      setProducts(data.products);
    };
    fetchProducts();
  }, []);

  const menuItems = [
    { label: "Home", path: "/" },
    { label: "Calculator", path: "/calculator" },
    { label: "Animation", path: "/animation" },
    { label: "Components", path: "/components" },
    { label: "Todos", path: "/todos" },
    { label: "Products", path: "/products" },
    { label: "Carts", path: "/carts" },
  ];

  return (
    <BrowserRouter basename ='/csi205/'>
      {token === '' ? (
        <Login setToken={setToken} setRole={setRole} />
      ) : (
        <>
          {/* Header / Navbar */}
          <header className="p-3 bg-light border-bottom">
            <div className="container d-flex justify-content-between align-items-center">
              <h1 className="display-6 mb-0">APP HEADER</h1>
              <ul className="nav nav-pills">
                {menuItems.map(({ label, path }) => (
                  <li className="nav-item me-2" key={path}>
                    <NavLink
                      to={path}
                      className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              {/* Logout button */}
              <button
                className="btn btn-danger"
                onClick={() => {
                  setToken('');
                  setRole('');
                }}
              >
                Logout
              </button>
            </div>
          </header>

          <main className="container my-4">
            <Routes>
              <Route path="/" element={<Home token={token} role={role} />} />
              <Route path="/home" element={<Home token={token} role={role} />} />
              <Route path="/calculator" element={<EasyCalculator />} />
              <Route path="/animation" element={<AnimationApp />} />
              <Route path="/components" element={<Component />} />
              <Route
                path="/todos"
                element={<Todos />}
              />
              <Route
                path="/products"
                element={
                  <Products
                    products={products}
                    carts={carts}
                    setCarts={setCarts}
                  />
                }
              />
              <Route
                path="/carts"
                element={<Carts carts={carts} setCarts={setCarts} />}
              />
            </Routes>
          </main>

          <footer className="p-3 mt-5 bg-dark text-white">
            <div className="container">
              <h5 className="mb-0">APP FOOTER</h5>
            </div>
          </footer>
        </>
      )}
    </BrowserRouter>
  );
}

export default App;

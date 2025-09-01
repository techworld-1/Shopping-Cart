import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductsPage from "./Components/ProductsPage";
import CartPage from "./Components/CartPage";
import { ShoppingCart, Home } from "lucide-react";
import "./Cart.css";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <Router>
      <div className="pos-app">
        {/* Header */}
        <header className="pos-header">
          <div className="header-content">
            <div className="logo">
              <span className="crown">👑</span>
              <span className="app-name">Squanchy POS</span>
            </div>

            <div className="nav-buttons">
              <Link to="/" className="home-button">
                <Home size={20} />
                
              </Link>

              <Link to="/cart" className="cart-button">
                <ShoppingCart size={20} />
                
                {cart.length > 0 && (
                  <span className="cart-badge">
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </header>

        {/* Routes */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<ProductsPage cart={cart} setCart={setCart} />} />
            <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

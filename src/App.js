import { useState } from "react";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/cart">Cart ({cart.length})</Link>
      </nav>


      <nav className="navbar">
        <h2 className="logo">ShopZone</h2>

        <input className="search" type="text" placeholder="Search products..." />

        <div>
          <a href="/">Home</a>
          <a href="/cart">Cart ({cart.length})</a>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
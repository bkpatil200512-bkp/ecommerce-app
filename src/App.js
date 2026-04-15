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
      <nav style={{background:"#131921", color:"white", padding:"10px"}}>
        <h2>Amazon Clone</h2>
        <Link to="/" style={{color:"white", marginRight:"10px"}}>Home</Link>
        <Link to="/cart" style={{color:"white"}}>Cart ({cart.length})</Link>
      </nav> 

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
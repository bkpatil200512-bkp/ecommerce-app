import products from "../products";
import "./Home.js";

function Home({ addToCart }) {
  return (
    <div className="banner">
       <img src="https://via.placeholder.com/1200x300" alt="banner" />
    
    <div className="home">
      {products.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <button onClick={() => addToCart(item)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
    </div>
  );
}

export default Home;
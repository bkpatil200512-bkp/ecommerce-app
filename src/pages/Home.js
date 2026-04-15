import products from "../products";
import "./Home.js";

function Home({ addToCart }) {
  return (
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
  );
}

export default Home;
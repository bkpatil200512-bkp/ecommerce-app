import products from "../products";
import "./Home.css";

function Home({ addToCart }) {
  return (
    <div>

      {/* 🔥 Banner */}
      <div className="banner">
        <img

          src="https://images.unsplash.com/photo-1607082349566-187342175e2f"
          alt="banner"
        />
      </div>

      {/* 🛍️ Product Grid */}
      <div className="home">
        {products.map((item) => (
          <div className="card" key={item.id}>
            
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p className="price">₹{item.price}</p>

            <p className="rating">⭐⭐⭐⭐☆</p>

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
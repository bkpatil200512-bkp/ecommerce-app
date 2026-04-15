import products from "../products";

function Home({ addToCart }) {
  return (
    <div>
      <h2>Products</h2>
      {products.map((item) => (
        <div key={item.id}>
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
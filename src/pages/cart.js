function Cart({ cart }) {

  // 🔥 Total calculation
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px", background: "#f3f3f3", minHeight: "100vh" }}>
      <h2>Your Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <div style={{ display: "flex", gap: "20px" }}>
          
          {/* LEFT: Items */}
          <div style={{ flex: 2 }}>
            {cart.map((item, index) => (
              <div key={index} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#fff",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "8px"
              }}>
                <span>{item.name}</span>
                <span>₹{item.price}</span>
              </div>
            ))}
          </div>

          {/* RIGHT: Total Box */}
          <div style={{
            flex: 1,
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            height: "fit-content"
          }}>
            <h3>Subtotal ({cart.length} items)</h3>
            <h2>₹{total}</h2>

            <button style={{
              background: "#ffd814",
              border: "none",
              padding: "10px",
              width: "100%",
              marginTop: "10px",
              cursor: "pointer"
            }}>
              Proceed to Buy
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;
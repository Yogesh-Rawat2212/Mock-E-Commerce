import React, { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CheckoutForm from "./components/CheckoutForm";
import CheckoutModal from "./components/CheckoutModal";
import API from "./api";
import "./App.css";

function App() {
  const [showCart, setShowCart] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [cartData, setCartData] = useState({ items: [], total: 0 });
  const [showForm, setShowForm] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCartData(res.data);
      setCartCount(res.data.items.reduce((sum, item) => sum + item.qty, 0));
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleAddToCart = async (productId) => {
    try {
      await API.post("/cart", { productId, qty: 1 });
      fetchCart();
    } catch (err) {
      console.error("Error adding to cart:", err);
    }
  };

  const handleCheckout = () => {
    setShowForm(true);
  };
  const handleFormSubmit = async (formData) => {
    try {
      const res = await API.post("/checkout", {
        name: formData.name,
        email: formData.email,
        cart: cartData,
      });

      setReceipt(res.data); 
      setShowForm(false);
      setCartData({ items: [], total: 0 });
      setCartCount(0);
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Checkout failed!");
    }
  };

  return (
    <div className="App">
      <header>
        <h1>🛍️ Mock E-Commerce Cart</h1>
        <div className="cart-icon" onClick={() => setShowCart(!showCart)}>
          🛒
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </div>
      </header>

      {!showCart ? (
        <ProductList onAddToCart={handleAddToCart} />
      ) : (
        <Cart
          onCheckout={handleCheckout}
          refreshCart={fetchCart}
          onBack={() => setShowCart(false)}
        />
      )}

      {showForm && (
        <CheckoutForm
          cart={cartData}
          onConfirm={handleFormSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}

      {receipt && (
        <CheckoutModal
          receipt={receipt}
          onClose={() => setReceipt(null)}
        />
      )}
    </div>
  );
}

export default App;

import React, { useEffect, useState } from "react";
import API from "../api";
import "../styles/Cart.css";

const Cart = ({ onCheckout, onBack, refreshCart }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });

  // 🔹 Fetch cart from backend
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCart(res.data);
      refreshCart?.(); // update App.jsx badge
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // 🔹 Remove item
  const removeItem = async (id) => {
    try {
      await API.delete(`/cart/${id}`);
      fetchCart();
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  // 🔹 Decrease qty
  const decreaseQty = async (id) => {
    try {
      await API.patch(`/cart/${id}/decrease`);
      fetchCart();
    } catch (err) {
      console.error("Error decreasing qty:", err);
    }
  };

  // 🔹 Increase qty
  const increaseQty = async (id) => {
    try {
      await API.patch(`/cart/${id}/increase`);
      fetchCart();
    } catch (err) {
      console.error("Error increasing qty:", err);
    }
  };

  return (
    <div className="cart">
      <h2 className="section-title">🧺 Your Cart</h2>

      {cart.items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button className="back-btn" onClick={onBack}>
            ← Back to Products
          </button>
        </div>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map((item) => (
                <tr key={item._id}>
                  <td>{item.product.name}</td>
                  <td>
                    <button onClick={() => decreaseQty(item._id)}>−</button>
                    <span className="qty">{item.qty}</span>
                    <button onClick={() => increaseQty(item._id)}>+</button>
                  </td>
                  <td>₹{(item.product.price * item.qty).toFixed(2)}</td>
                  <td>
                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item._id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="total">Total: ₹{cart.total.toFixed(2)}</h3>

          <div className="cart-actions">
            <button className="checkout-btn" onClick={() => onCheckout(cart)}>
              Checkout
            </button>
            <button className="back-btn" onClick={onBack}>
              ← Back
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;

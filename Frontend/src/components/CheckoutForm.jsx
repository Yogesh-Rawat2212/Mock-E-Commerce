import React, { useState } from "react";
import "../styles/CheckoutForm.css";

const CheckoutForm = ({ onConfirm, onCancel }) => {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      alert("⚠️ Please enter name and email");
      return;
    }
    onConfirm(form);
  };

  return (
    <div className="checkout-overlay">
      <div className="checkout-form">
        <h2>🧍 Customer Details</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Full Name:
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </label>

          <label>
            Email Address:
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </label>

          <div className="form-actions">
            <button type="submit" className="confirm-btn">
              Submit
            </button>
            <button
              type="button"
              className="cancel-btn"
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutForm;

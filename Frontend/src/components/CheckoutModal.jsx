import React from "react";
import "../styles/CheckoutModal.css";

const CheckoutModal = ({ receipt, onClose }) => {
  if (!receipt) return null;

  const formatDate = (iso) => {
    const date = new Date(iso);
    return date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
    });
  };

  return (
    <div className="modal-overlay">
      <div className="receipt-modal">
        <h2>✅ Order Receipt</h2>

        <div className="receipt-details">
          <p>
            <strong>Name:</strong> {receipt.name}
          </p>
          <p>
            <strong>Email:</strong> {receipt.email}
          </p>
          <p>
            <strong>Total:</strong> ₹{parseFloat(receipt.total).toFixed(2)}
          </p>
          <p>
            <strong>Timestamp:</strong> {formatDate(receipt.timestamp)}
          </p>
        </div>

        <div className="success-msg">
          🎉 <strong>{receipt.message}</strong>
        </div>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default CheckoutModal;

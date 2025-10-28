import React, { useEffect, useState } from "react";
import API from "../api";
import "../styles/ProductList.css";

const ProductList = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="product-list">
      <h2 className="section-title">🛍️ Products</h2>

      {products.length === 0 ? (
        <p className="empty">⚠️ No products available.</p>
      ) : (
        <div className="product-container">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">₹{product.price.toFixed(2)}</p>
              </div>
              <button
                className="add-btn"
                onClick={() => onAddToCart(product._id)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;

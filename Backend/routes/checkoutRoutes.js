import express from "express";
import Cart from "../models/cartModel.js";
import Order from "../models/Order.js";

const router = express.Router();
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }
    const cart = await Cart.findOne().populate("items.product");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }
    const total = cart.items.reduce(
      (sum, item) => sum + item.product.price * item.qty,
      0
    );
    await Order.create({
      name,
      email,
      items: cart.items.map((item) => ({
        product: item.product._id,
        name: item.product.name,
        price: item.product.price,
        qty: item.qty,
      })),
      total,
      timestamp: new Date(),
    });
    const receipt = {
      name,
      email,
      total: total.toFixed(2),
      timestamp: new Date().toISOString(),
      message: "✅ Your order has been successfully placed!",
    };
    
    await Cart.deleteMany();

    res.json(receipt);
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ message: "Server error during checkout" });
  }
});

export default router;

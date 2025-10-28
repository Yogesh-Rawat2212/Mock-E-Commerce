import express from "express";
import Cart from "../models/cartModel.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const cart = await Cart.findOne().populate("items.product");
  if (!cart) return res.json({ items: [], total: 0 });
  res.json(cart);
});

router.post("/", async (req, res) => {
  const { productId, qty } = req.body;
  let cart = await Cart.findOne();

  if (!cart) cart = new Cart({ items: [], total: 0 });

  const itemIndex = cart.items.findIndex(
    (i) => i.product.toString() === productId
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].qty += qty;
  } else {
    cart.items.push({ product: productId, qty });
  }

  await cart.populate("items.product");
  cart.total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  await cart.save();
  res.json(cart);
});

router.patch("/:id/increase", async (req, res) => {
  const cart = await Cart.findOne().populate("items.product");
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const item = cart.items.find((i) => i._id.toString() === req.params.id);
  if (item) item.qty += 1;

  cart.total = cart.items.reduce(
    (sum, i) => sum + i.product.price * i.qty,
    0
  );

  await cart.save();
  res.json(cart);
});

router.patch("/:id/decrease", async (req, res) => {
  const cart = await Cart.findOne().populate("items.product");
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const item = cart.items.find((i) => i._id.toString() === req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });

  item.qty -= 1;
  if (item.qty <= 0) {
    cart.items = cart.items.filter((i) => i._id.toString() !== req.params.id);
  }

  cart.total = cart.items.reduce(
    (sum, i) => sum + i.product.price * i.qty,
    0
  );

  await cart.save();
  res.json(cart);
});


router.delete("/:id", async (req, res) => {
  const cart = await Cart.findOne().populate("items.product");
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter((item) => item._id.toString() !== req.params.id);
  cart.total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  await cart.save();
  res.json(cart);
});


router.post("/checkout", async (req, res) => {
  const cart = await Cart.findOne().populate("items.product");
  if (!cart) return res.status(400).json({ message: "Cart is empty" });

  const receipt = {
    items: cart.items.map((i) => ({
      name: i.product.name,
      qty: i.qty,
      price: i.product.price * i.qty,
    })),
    total: cart.total,
    timestamp: new Date().toISOString(),
  };

  await Cart.deleteMany(); 
  res.json(receipt);
});

export default router;

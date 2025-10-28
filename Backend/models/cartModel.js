import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  qty: { type: Number, required: true, default: 1 },
});

const cartSchema = new mongoose.Schema({
  items: [cartItemSchema],
  total: { type: Number, required: true, default: 0 },
});

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;

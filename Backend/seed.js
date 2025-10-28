import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/productModel.js";

dotenv.config();

const products = [
  { name: "Smartphone", price: 499.99 },
  { name: "Laptop", price: 999.99 },
  { name: "Wireless Earbuds", price: 149.99 },
  { name: "Smartwatch", price: 199.99 },
  { name: "Bluetooth Speaker", price: 89.99 },
  { name: "Mechanical Keyboard", price: 129.99 },
  { name: "Gaming Mouse", price: 69.99 },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ Seed data added");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  }
};

seedData();

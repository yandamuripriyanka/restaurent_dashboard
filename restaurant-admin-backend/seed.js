require("dotenv").config();
const mongoose = require("mongoose");

const MenuItem = require("./models/MenuItem");
const Order = require("./models/Order");

mongoose.connect(process.env.MONGO_URI);

async function seed() {
  await MenuItem.deleteMany();
  await Order.deleteMany();

  await MenuItem.insertMany([
    { name: "Veg Biryani", category: "Main", price: 120 },
    { name: "Chicken Biryani", category: "Main", price: 180 },
    { name: "Paneer Butter Masala", category: "Main", price: 160 },
    { name: "Gulab Jamun", category: "Dessert", price: 60 }
  ]);

  await Order.insertMany([
    { customerName: "Rahul", status: "Pending" },
    { customerName: "Anita", status: "Preparing" }
  ]);

  console.log("Sample data inserted");
  process.exit();
}

seed();

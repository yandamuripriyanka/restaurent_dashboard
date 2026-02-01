const mongoose = require("mongoose");

const MenuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: String,
  price: Number,
  isAvailable: { type: Boolean, default: true }
});

module.exports = mongoose.model("MenuItem", MenuItemSchema);

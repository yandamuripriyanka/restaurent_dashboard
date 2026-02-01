require("dotenv").config();   // MUST BE FIRST

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

console.log("MONGO_URI:", process.env.MONGO_URI); // DEBUG LINE

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("Mongo error:", err));

app.use("/api/menu", require("./routes/menu"));
app.use("/api/orders", require("./routes/orders"));

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});

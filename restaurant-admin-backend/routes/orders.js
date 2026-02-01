const router = require("express").Router();
const Order = require("../models/Order");

router.get("/", async (req, res) => {
  res.json(await Order.find());
});

router.patch("/:id/status", async (req, res) => {
  const order = await Order.findById(req.params.id);
  order.status = req.body.status;
  await order.save();
  res.json(order);
});

module.exports = router;

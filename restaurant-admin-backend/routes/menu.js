const router = require("express").Router();
const MenuItem = require("../models/MenuItem");

router.get("/", async (req, res) => {
  res.json(await MenuItem.find());
});

router.get("/search", async (req, res) => {
  const q = req.query.q || "";
  res.json(await MenuItem.find({ name: new RegExp(q, "i") }));
});

router.patch("/:id/availability", async (req, res) => {
  const item = await MenuItem.findById(req.params.id);
  item.isAvailable = !item.isAvailable;
  await item.save();
  res.json(item);
});

module.exports = router;

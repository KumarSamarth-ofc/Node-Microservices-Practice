const express = require("express");
const axios = require("axios");

const router = express.Router();

// Forward request to product-service
router.get("/", async (req, res) => {
  try {
    const response = await axios.get("http://localhost:3002/products");
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Product service error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const response = await axios.post(
      "http://localhost:3002/products",
      req.body,
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Product service error" });
  }
});

module.exports = router;

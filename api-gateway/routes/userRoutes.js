const express = require("express");
const axios = require("axios");

const router = express.Router();

// Forward request to user-service
router.get("/", async (req, res) => {
  try {
    const response = await axios.get("http://localhost:3001/users");
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "User service error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const response = await axios.post("http://localhost:3001/users", req.body);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "User service error" });
  }
});

module.exports = router;

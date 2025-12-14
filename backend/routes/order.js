const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const auth = require("../middleware/auth"); // your existing JWT middleware

// POST /api/orders → create a new order
router.post("/", auth, async (req, res) => {
  try {
    const { productId, productName, price, firstName, lastName, mobile, email, address } = req.body;

    // Basic validation
    if (!productId || !productName || !price || !firstName || !lastName || !mobile || !email || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create new order
    const newOrder = new Order({
      userId: req.user.id, // from JWT
      productId,
      productName,
      price,
      firstName,
      lastName,
      mobile,
      email,
      address
    });

    await newOrder.save();

    res.status(201).json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

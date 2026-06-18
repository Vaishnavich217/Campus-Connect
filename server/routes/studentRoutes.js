const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware"); // Import the guard
const User = require("../models/User");

// Mount the 'protect' middleware right before the async request handler
router.get("/", protect, async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

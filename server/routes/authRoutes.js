const express = require("express");
const router = express.Router();
// Import your decoupled controllers
const { registerUser, loginUser } = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;



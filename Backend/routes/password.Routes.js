const express = require("express");
const router = express.Router();
const passwordController = require("../controllers/passwordController");

// Request a password reset token
router.post("/request", passwordController.requestReset);

// Verify token validity
router.get("/verify/:token", passwordController.verifyToken);

// Reset password
router.post("/reset", passwordController.resetPassword);

module.exports = router;
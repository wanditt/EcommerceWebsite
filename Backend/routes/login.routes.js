const express = require("express");
const router = express.Router();
const { loginController } = require("../controllers/login.Conrtoller");

// POST /api/login
router.post("/login", loginController);

module.exports = router;
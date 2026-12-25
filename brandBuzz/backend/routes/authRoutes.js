
const express = require("express");
const router = express.Router();

const { login, logout, profile } = require("../controllers/authController.js");
const protect = require("../middleware/authMiddleware");

router.post("/login", login);
router.post("/logout", protect, logout);
router.get("/profile", protect, profile);

module.exports = router;

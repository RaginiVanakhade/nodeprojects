
const express = require("express");
const router = express.Router();

const { login, logout, profile } = require("../controllers/authController.js");
const protect = require("../middleware/authMiddleware");

router.post("/login", login);
router.post("/logout", protect, logout);
router.get("/profile", (req, res, next) => {
    if (!req.cookies.token) {
        return res.status(200).json({
            success: true,
            admin: null
        });
    }

    return protect(req, res, next);
}, profile);

module.exports = router;

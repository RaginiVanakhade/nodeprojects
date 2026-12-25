
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getCompanyContent,
    updateCompanyContent
} = require("../controllers/companyController");

// Public
router.get("/", getCompanyContent);

// Admin
router.put("/", protect, updateCompanyContent);

module.exports = router;

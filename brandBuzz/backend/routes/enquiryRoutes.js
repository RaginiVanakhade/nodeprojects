
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createEnquiry,
    getEnquiries,
    getEnquiryById,
    updateEnquiryStatus,
    deleteEnquiry
} = require("../controllers/enquiryController");

// Public route
router.post("/", createEnquiry);

// Admin protected routes
router.get("/", protect, getEnquiries);
router.get("/:id", protect, getEnquiryById);
router.patch("/:id/status", protect, updateEnquiryStatus);
router.delete("/:id", protect, deleteEnquiry);

module.exports = router;


const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getTestimonials,
    getAllTestimonials,
    createTestimonial,
    updateTestimonial,
    deleteTestimonial,
    updateTestimonialStatus
} = require("../controllers/testimonialController");

// Public route
router.get("/", getTestimonials);

// Admin routes
router.get("/admin/all", protect, getAllTestimonials);
router.post("/", protect, createTestimonial);
router.put("/:id", protect, updateTestimonial);
router.delete("/:id", protect, deleteTestimonial);
router.patch("/:id/status", protect, updateTestimonialStatus);

module.exports = router;

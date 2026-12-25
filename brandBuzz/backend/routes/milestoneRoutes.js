const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getMilestones,
    getAllMilestones,
    createMilestone,
    updateMilestone,
    deleteMilestone,
    updateMilestonePublishStatus
} = require("../controllers/milestoneController");

// Public
router.get("/", getMilestones);

// Admin
router.get("/admin/all", protect, getAllMilestones);
router.post("/", protect, createMilestone);
router.put("/:id", protect, updateMilestone);
router.delete("/:id", protect, deleteMilestone);
router.patch(
    "/:id/publish",
    protect,
    updateMilestonePublishStatus
);

module.exports = router;
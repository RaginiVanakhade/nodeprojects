
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getProjects,
    getProjectById,
    getAdminProjects,
    createProject,
    updateProject,
    deleteProject,
    updateProjectStatus
} = require("../controllers/projectController");

// Public routes
router.get("/", getProjects);
router.get("/admin/all", protect, getAdminProjects);
router.get("/:id", getProjectById);

// Admin protected routes
router.post("/", protect, createProject);
router.put("/:id", protect, updateProject);
router.delete("/:id", protect, deleteProject);
router.patch("/:id/status", protect, updateProjectStatus);

module.exports = router;

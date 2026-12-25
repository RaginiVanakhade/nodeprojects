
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
    updateProjectStatus,
     uploadProjectImages,
    deleteProjectImage
} = require("../controllers/projectController");

const upload = require("../middleware/uploadMiddleware");

const {
    uploadProjectImages,
    deleteProjectImage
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

router.post(
    "/:id/images",
    protect,
    upload.array("images", 10),
    uploadProjectImages
);

router.delete(
    "/:id/images/:imageId",
    protect,
    deleteProjectImage
);

router.patch(
    "/:id/publish",
    protect,
    updateProjectPublishStatus
);

module.exports = router;



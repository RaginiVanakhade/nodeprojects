const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getTeamMembers,
    getAllTeamMembers,
    createTeamMember,
    updateTeamMember,
    deleteTeamMember
} = require("../controllers/teamController");

router.get("/", getTeamMembers);

router.get("/admin/all", protect, getAllTeamMembers);
router.post("/", protect, createTeamMember);
router.put("/:id", protect, updateTeamMember);
router.delete("/:id", protect, deleteTeamMember);

module.exports = router;
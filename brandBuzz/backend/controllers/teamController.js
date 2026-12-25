const mongoose = require("mongoose");
const Team = require("../models/Team");

// Get published team members
exports.getTeamMembers = async (req, res) => {
    try {
        const teamMembers = await Team.find({
            isPublished: true
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: teamMembers.length,
            teamMembers
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all team members for admin
exports.getAllTeamMembers = async (req, res) => {
    try {
        const teamMembers = await Team.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: teamMembers.length,
            teamMembers
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Create team member
exports.createTeamMember = async (req, res) => {
    try {
        const {
            name,
            designation,
            description,
            image,
            isPublished
        } = req.body;

        if (!name || !designation) {
            return res.status(400).json({
                success: false,
                message: "Name and designation are required"
            });
        }

        const teamMember = await Team.create({
            name,
            designation,
            description,
            image,
            isPublished
        });

        res.status(201).json({
            success: true,
            message: "Team member created successfully",
            teamMember
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Update team member
exports.updateTeamMember = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid team member ID"
            });
        }

        const allowedFields = [
            "name",
            "designation",
            "description",
            "image",
            "isPublished"
        ];
        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const teamMember = await Team.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!teamMember) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team member updated successfully",
            teamMember
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete team member
exports.deleteTeamMember = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid team member ID"
            });
        }

        const teamMember = await Team.findByIdAndDelete(req.params.id);

        if (!teamMember) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team member deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// Publish / Unpublish Team Member
exports.updateTeamPublishStatus = async (req, res) => {
    try {
        const { isPublished } = req.body;

        if (typeof isPublished !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "isPublished must be true or false"
            });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid team member ID"
            });
        }

        const teamMember = await Team.findByIdAndUpdate(
            req.params.id,
            { isPublished },
            {
                new: true,
                runValidators: true
            }
        );

        if (!teamMember) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: isPublished
                ? "Team member published successfully"
                : "Team member unpublished successfully",
            teamMember
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

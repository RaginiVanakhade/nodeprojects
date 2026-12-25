const mongoose = require("mongoose");
const Milestone = require("../models/Milestone");

// Get published milestones
exports.getMilestones = async (req, res) => {
    try {
        const milestones = await Milestone.find({
            isPublished: true
        }).sort({ year: 1 });

        res.status(200).json({
            success: true,
            count: milestones.length,
            milestones
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all milestones for admin
exports.getAllMilestones = async (req, res) => {
    try {
        const milestones = await Milestone.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: milestones.length,
            milestones
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Create milestone
exports.createMilestone = async (req, res) => {
    try {
        const { year, title, description, isPublished } = req.body;

        if (!year || !title) {
            return res.status(400).json({
                success: false,
                message: "Year and title are required"
            });
        }

        const milestone = await Milestone.create({
            year,
            title,
            description,
            isPublished
        });

        res.status(201).json({
            success: true,
            message: "Milestone created successfully",
            milestone
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Update milestone
exports.updateMilestone = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid milestone ID"
            });
        }

        const allowedFields = [
            "year",
            "title",
            "description",
            "isPublished"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const milestone = await Milestone.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!milestone) {
            return res.status(404).json({
                success: false,
                message: "Milestone not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Milestone updated successfully",
            milestone
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete milestone
exports.deleteMilestone = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid milestone ID"
            });
        }

        const milestone = await Milestone.findByIdAndDelete(
            req.params.id
        );

        if (!milestone) {
            return res.status(404).json({
                success: false,
                message: "Milestone not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Milestone deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// Publish / Unpublish Milestone
exports.updateMilestonePublishStatus = async (req, res) => {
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
                message: "Invalid milestone ID"
            });
        }

        const milestone = await Milestone.findByIdAndUpdate(
            req.params.id,
            { isPublished },
            {
                new: true,
                runValidators: true
            }
        );

        if (!milestone) {
            return res.status(404).json({
                success: false,
                message: "Milestone not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: isPublished
                ? "Milestone published successfully"
                : "Milestone unpublished successfully",
            milestone
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

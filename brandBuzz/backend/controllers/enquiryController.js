
const mongoose = require("mongoose");
const Enquiry = require("../models/Enquiry");

// 1. Create Enquiry - Public API
exports.createEnquiry = async (req, res) => {
    try {
        const { name, email, phone, subject, message, project } = req.body;

        if (!name || !email || !phone || !message) {
            return res.status(400).json({
                success: false,
                message: "Name, email, phone and message are required"
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email"
            });
        }

        if (project && !mongoose.isValidObjectId(project)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        if (project) {
            const Project = require("../models/Project");
            const existingProject = await Project.findById(project);

            if (!existingProject) {
                return res.status(404).json({
                    success: false,
                    message: "Project not found"
                });
            }
        }

        const enquiry = await Enquiry.create({
            name,
            email,
            phone,
            subject,
            message,
            project: project || null
        });

        res.status(201).json({
            success: true,
            message: "Enquiry submitted successfully",
            enquiry
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Get all Enquiries - Admin
exports.getEnquiries = async (req, res) => {
    try {
        const enquiries = await Enquiry.find()
            .populate("project", "title location")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: enquiries.length,
            enquiries
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Get single Enquiry - Admin
exports.getEnquiryById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid enquiry ID"
            });
        }

        const enquiry = await Enquiry.findById(req.params.id)
            .populate("project", "title location");

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found"
            });
        }

        res.status(200).json({
            success: true,
            enquiry
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Update Enquiry Status - Admin
exports.updateEnquiryStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "New",
            "Contacted",
            "In Progress",
            "Closed"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid enquiry status"
            });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid enquiry ID"
            });
        }

        const enquiry = await Enquiry.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Enquiry status updated successfully",
            enquiry
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 5. Delete Enquiry - Admin
exports.deleteEnquiry = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid enquiry ID"
            });
        }

        const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Enquiry deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

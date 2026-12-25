
const mongoose = require("mongoose");
const Testimonial = require("../models/Testimonial");

// 1. Get Published Testimonials - Public
exports.getTestimonials = async (req, res) => {
    try {
        const testimonials = await Testimonial.find({
            isPublished: true
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: testimonials.length,
            testimonials
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Get All Testimonials - Admin
exports.getAllTestimonials = async (req, res) => {
    try {
        const testimonials = await Testimonial.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: testimonials.length,
            testimonials
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Create Testimonial - Admin
exports.createTestimonial = async (req, res) => {
    try {
        const {
            name,
            designation,
            message,
            rating,
            image,
            isPublished
        } = req.body;

        if (!name || !message) {
            return res.status(400).json({
                success: false,
                message: "Name and message are required"
            });
        }

        const testimonial = await Testimonial.create({
            name,
            designation,
            message,
            rating,
            image,
            isPublished
        });

        res.status(201).json({
            success: true,
            message: "Testimonial created successfully",
            testimonial
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Update Testimonial - Admin
exports.updateTestimonial = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid testimonial ID"
            });
        }

        const allowedFields = [
            "name",
            "designation",
            "message",
            "rating",
            "image",
            "isPublished"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const testimonial = await Testimonial.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!testimonial) {
            return res.status(404).json({
                success: false,
                message: "Testimonial not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Testimonial updated successfully",
            testimonial
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// 5. Delete Testimonial - Admin
exports.deleteTestimonial = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid testimonial ID"
            });
        }

        const testimonial = await Testimonial.findByIdAndDelete(
            req.params.id
        );

        if (!testimonial) {
            return res.status(404).json({
                success: false,
                message: "Testimonial not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Testimonial deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 6. Publish / Unpublish Testimonial - Admin
exports.updateTestimonialStatus = async (req, res) => {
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
                message: "Invalid testimonial ID"
            });
        }

        const testimonial = await Testimonial.findByIdAndUpdate(
            req.params.id,
            { isPublished },
            {
                new: true,
                runValidators: true
            }
        );

        if (!testimonial) {
            return res.status(404).json({
                success: false,
                message: "Testimonial not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Testimonial status updated successfully",
            testimonial
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

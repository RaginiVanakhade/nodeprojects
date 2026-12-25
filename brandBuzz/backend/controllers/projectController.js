
const mongoose = require("mongoose");
const Project = require("../models/Project");

// Create a unique slug from project title
const createSlug = async (title, excludeId = null) => {
    const baseSlug = title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    let slug = baseSlug;
    let count = 1;

    while (true) {
        const filter = { slug };

        if (excludeId) {
            filter._id = { $ne: excludeId };
        }

        const existingProject = await Project.findOne(filter);

        if (!existingProject) {
            return slug;
        }

        slug = `${baseSlug}-${count}`;
        count++;
    }
};

// 1. Get all published projects (Public API)
exports.getProjects = async (req, res) => {
    try {
        const filter = { isPublished: true };

        if (req.query.status) {
            filter.status = req.query.status;
        }

        if (req.query.category) {
            filter.category = req.query.category;
        }

        const projects = await Project.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Get single published project

exports.getProjectById = async (req, res) => {
    try {
        const { id } = req.params;

        const isObjectId = mongoose.isValidObjectId(id);

        const filter = {
            isPublished: true
        };

        if (isObjectId) {
            filter._id = id;
        } else {
            filter.slug = id;
        }

        const project = await Project.findOne(filter);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            project
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Get all projects for Admin
exports.getAdminProjects = async (req, res) => {
    try {
        const projects = await Project.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Create new project
exports.createProject = async (req, res) => {
    try {
        const {
            title,
            location,
            description,
            price,
            category,
            status,
            amenities,
            isPublished
        } = req.body;

        if (!title || !location || !description) {
            return res.status(400).json({
                success: false,
                message: "Title, location and description are required"
            });
        }

        const slug = await createSlug(title);

        const project = await Project.create({
            title,
            slug,
            location,
            description,
            price,
            category,
            status,
            amenities,
            isPublished
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            project
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// 5. Update project
// Update Project
exports.updateProject = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const oldTitle = project.title;

        const allowedFields = [
            "title",
            "location",
            "description",
            "price",
            "category",
            "status",
            "amenities",
            "isPublished"
        ];

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                project[field] = req.body[field];
            }
        }

        // Generate new slug if title changes
        if (
            req.body.title !== undefined &&
            req.body.title !== oldTitle
        ) {
            project.slug = await createSlug(
                req.body.title,
                project._id
            );
        }

        await project.save();

        return res.status(200).json({
            success: true,
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// 6. Delete project
exports.deleteProject = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const project = await Project.findByIdAndDelete(
            req.params.id
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 7. Update project status
exports.updateProjectStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Ongoing",
            "Completed",
            "Upcoming"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project status"
            });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const project = await Project.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project status updated",
            project
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};








const path = require("path");
const fs = require("fs");

// Upload project images
exports.uploadProjectImages = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            if (req.files) {
                req.files.forEach(file => {
                    fs.unlinkSync(file.path);
                });
            }

            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please select images"
            });
        }

        const imageData = req.files.map(file => ({
            url: `/uploads/${file.filename}`,
            publicId: file.filename
        }));

        project.images.push(...imageData);

        await project.save();

        res.status(200).json({
            success: true,
            message: "Images uploaded successfully",
            images: project.images
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Project Image
exports.deleteProjectImage = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const image = project.images.id(req.params.imageId);

        if (!image) {
            return res.status(404).json({
                success: false,
                message: "Image not found"
            });
        }

        const filePath = path.join(
            __dirname,
            "../uploads",
            image.publicId
        );

        // Remove image from database first
        image.deleteOne();

        await project.save();

        // Remove physical file
        if (fs.existsSync(filePath)) {
            await fs.promises.unlink(filePath);
        }

        return res.status(200).json({
            success: true,
            message: "Image deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Publish / Unpublish Project
exports.updateProjectPublishStatus = async (req, res) => {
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
                message: "Invalid project ID"
            });
        }

        const project = await Project.findByIdAndUpdate(
            req.params.id,
            { isPublished },
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: isPublished
                ? "Project published successfully"
                : "Project unpublished successfully",
            project
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

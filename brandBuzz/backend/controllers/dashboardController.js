const Project = require("../models/Project");
const Enquiry = require("../models/Enquiry");
const Testimonial = require("../models/Testimonial");

// Get Admin Dashboard Statistics
exports.getDashboardStats = async (req, res) => {
    try {
        const [
            totalProjects,
            ongoingProjects,
            completedProjects,
            upcomingProjects,
            totalEnquiries,
            newEnquiries,
            totalTestimonials
        ] = await Promise.all([

            Project.countDocuments(),

            Project.countDocuments({
                status: "Ongoing"
            }),

            Project.countDocuments({
                status: "Completed"
            }),

            Project.countDocuments({
                status: "Upcoming"
            }),

            Enquiry.countDocuments(),

            Enquiry.countDocuments({
                status: "New"
            }),

            Testimonial.countDocuments()

        ]);

        return res.status(200).json({
            success: true,
            message: "Dashboard statistics fetched successfully",

            stats: {
                totalProjects,
                ongoingProjects,
                completedProjects,
                upcomingProjects,
                totalEnquiries,
                newEnquiries,
                totalTestimonials
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
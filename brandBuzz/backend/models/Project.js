
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        slug: {
            type: String,
            unique: true,
            trim: true
        },

        location: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        price: {
            type: String,
            default: ""
        },

        category: {
            type: String,
            enum: ["Residential", "Commercial"],
            default: "Residential"
        },

        status: {
            type: String,
            enum: ["Ongoing", "Completed", "Upcoming"],
            default: "Upcoming"
        },

        amenities: [{
            type: String
        }],

        images: [{
            url: String,
            publicId: String
        }],

        isPublished: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Project", projectSchema);

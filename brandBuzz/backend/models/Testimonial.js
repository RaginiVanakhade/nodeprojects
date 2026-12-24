
const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        designation: {
            type: String,
            default: "Customer"
        },

        message: {
            type: String,
            required: true
        },

        rating: {
            type: Number,
            min: 1,
            max: 5,
            default: 5
        },

        image: {
            type: String,
            default: ""
        },

        isPublished: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Testimonial",
    testimonialSchema
);

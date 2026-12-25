const mongoose = require("mongoose");

const milestoneSchema = new mongoose.Schema({
    year: {
        type: String,
        required: true,
        trim: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ""
    },

    isPublished: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "Milestone",
    milestoneSchema
);
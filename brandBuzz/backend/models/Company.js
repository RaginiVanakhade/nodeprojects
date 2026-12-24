
const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            default: "BrandBuzz Developers"
        },

        description: {
            type: String,
            default: ""
        },

        vision: {
            type: String,
            default: ""
        },

        mission: {
            type: String,
            default: ""
        },

        phone: {
            type: String,
            default: ""
        },

        email: {
            type: String,
            default: ""
        },

        address: {
            type: String,
            default: ""
        },

        whatsapp: {
            type: String,
            default: ""
        },

        mapUrl: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Company", companySchema);

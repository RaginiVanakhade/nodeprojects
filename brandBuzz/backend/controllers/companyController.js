
const Company = require("../models/Company");

// Get Company Content - Public
exports.getCompanyContent = async (req, res) => {
    try {
        const company = await Company.findOne();

        res.status(200).json({
            success: true,
            company: company || {}
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Company Content - Admin
exports.updateCompanyContent = async (req, res) => {
    try {
        const allowedFields = [
            "companyName",
            "description",
            "vision",
            "mission",
            "phone",
            "email",
            "address",
            "whatsapp",
            "mapUrl"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide company details to update"
            });
        }

        const company = await Company.findOneAndUpdate(
            {},
            { $set: updates },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Company content updated successfully",
            company
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const Admin = require("./models/Admin");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password || password.length < 12) {
            throw new Error(
                "Set ADMIN_EMAIL and a password of at least 12 characters"
            );
        }

        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {
            console.log("Admin already exists!");
            return;
        }

        await Admin.create({
            name: "Website Admin",
            email,
            password
        });

        console.log("Admin created successfully!");

    } catch (error) {
        console.log("Error:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();

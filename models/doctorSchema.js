const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Doctor name is required"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true // Good practice for doctors
    },
    phone: {
        type: String,
        required: [true, "Phone number is required"]
    },
    gender: {
        type: String,
        required: [true, "Gender is required"],
        enum: ["Male", "Female", "Other"]
    },
    department: {
        type: String,
        required: [true, "Department is required"]
    },
    degree: {
        type: String,
        required: [true, "Degree is required"]
    },
    experience: {
        type: String,
        required: [true, "Experience is required"]
    },
    fees: {
        type: Number,
        required: [true, "Consultation fees are required"]
    },
    status: {
        type: String,
        default: "Available",
        enum: ["Available", "Not Available"]
    }
}, { timestamps: true });

const Doctor = mongoose.model("Doctor", doctorSchema);
module.exports = Doctor;
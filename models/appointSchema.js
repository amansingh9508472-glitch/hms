const Mongoose = require("mongoose");

const appointmentSchema = new Mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"]
    },
    email: {
        type: String,
        required: [true, "Email is required"]
    },
    phone: {
        type: String,
        required: [true, "Phone number is required"]
    },
    dob: {
        type: String,
        required: [true, "Date of birth is required"]
    },
    gender: {
        type: String,
        required: [true, "Gender is required"],
        enum: ["Male", "Female"]
    },
    appointDate: {
        type: String,
        required: [true, "Appointment date is required"]
    },
    department: {
        type: String,
        required: [true, "Department is required"]
    },
    address: {
        type: String,
        required: [true, "Address is required"]
    },
    status: {
        type: String,
        enum: ["Pending", "Accepted", "Rejected"],
        default: "Pending"
    }
}, { timestamps: true }); // Adding timestamps is helpful for tracking when appointments are made

// define the model or the collection name
const Appointment = Mongoose.model("Appointment", appointmentSchema);

module.exports = Appointment;
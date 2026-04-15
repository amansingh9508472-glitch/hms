const Mongoose = require("mongoose");

const msgSchema = new Mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
    },
    phone: {
        type: String,
        required: [true, "Phone is required"],
    },
    message: {
        type: String,
        required: [true, "Message is required"]
    },
    date: {
        type: Date,
        default: Date.now,
    }
}, { timestamps: true }); // Adding timestamps lets you see exactly when a user contacted you

const Messages = Mongoose.model("Message", msgSchema);

module.exports = Messages;
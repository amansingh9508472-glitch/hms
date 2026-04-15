
const Mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await Mongoose.connect("mongodb://localhost:27017/PharmEase");
        console.log("Database connected successfully!");
    } catch (error) {
        console.log("database connection failed");
        console.error(error)
        process.exit(0); 
    }
}

module.exports = connectDB;
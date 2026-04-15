const Mongoose = require("mongoose");
const SendEmail = require("../utils/sendMail");
const OtpTemplate = require("../template/email-verification");

const otpSchema = new Mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    otp: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 300, // OTP expires in 5 minutes
    }
});

// Function to send email
const sendVerificationEmail = async (email, otp) => {
    try {
        const mailResponse = await SendEmail(
            email, 
            "Verification Email from Hospital Management", 
            OtpTemplate(otp)
        );
        console.log("Email sent successfully: ", mailResponse);
    } catch (error) {
        console.log("Error occurred while sending mail: ", error);
        throw error;
    }
}

// Pre-save hook to send email BEFORE saving to DB
otpSchema.pre("save", async function (next) {
    // Only send an email if it's a new document
    if (this.isNew) {
        await sendVerificationEmail(this.email, this.otp);
    }
    next();
});

module.exports = Mongoose.model("Otp", otpSchema);
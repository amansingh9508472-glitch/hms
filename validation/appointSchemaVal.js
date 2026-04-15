const { z } = require("zod");

const appointSchemaVal = z.object({
    name: z
        .string({ required_error: "Name is required" })
        .trim()
        .min(3, { message: "Name must be at least 3 characters" })
        .max(255, { message: "Name must not be more than 255 characters" }),

    email: z
        .string({ required_error: "Email is required" })
        .trim()
        .email({ message: "Invalid email address" })
        .min(3, { message: "Email must be at least 3 characters" })
        .max(255, { message: "Email must not be more than 255 characters" }), // Fixed this line

    phone: z
        .string({ required_error: "Phone is required" })
        .trim()
        .length(10, { message: "Phone must be exactly 10 characters" }), // Simplified 10-digit check

    dob: z.string({ required_error: "Date of birth is required" }),
    gender: z.string({ required_error: "Gender is required" }),
    appointDate: z.string({ required_error: "Appointment Date is required" }),
    address: z.string({ required_error: "Address is required" })
});

module.exports = appointSchemaVal;
const express = require("express");
const router = express.Router();

const userControllers = require("../controllers/userControllers")

const userSchemaValidation = require("../validation/userSchemaValidation");
const forgotPassValidation = require("../validation/forgotPassVal");

const userLoginSchemaVal = require("../validation/userLoginSchemaVal");

const validate = require("../middlewares/validatorMiddleware");
const authMiddleware = require("../middlewares/authMiddleware");


router
    .route("/send-otp")
    .post(validate(userSchemaValidation), userControllers.sendOTP)

router
    .route("/resend-otp")
    .post(userControllers.sendOTP)

router
    .route("/register").
    post(userControllers.register);

router
    .route("/login").
    post(validate(userLoginSchemaVal), userControllers.login);

router
    .route("/user-details")
    .get(authMiddleware, userControllers.user);

router
    .route("/forgot-password")
    .put(validate(forgotPassValidation), userControllers.forgotPassword)




module.exports = router; 

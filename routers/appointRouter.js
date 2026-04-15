const express = require("express");
const router = express.Router();
const { appoint } = require("../controllers/appointmentController");

// ❌ REMOVE auth for now (important)
router.post("/", appoint);

module.exports = router;

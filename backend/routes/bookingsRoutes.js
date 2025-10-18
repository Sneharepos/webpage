const { Router } = require("express");
const express = require("express");
const { createBooking } = require("../controllers/bookings");

const router = express.Router();

router.post("/create", createBooking);

module.exports = router;

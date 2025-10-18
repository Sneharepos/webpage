const Booking = require("../models/booking");
const zod = require("zod");

const createBooking = async (req, res) => {
  try {
    const { customerId, hostId, listingId, startDate, endDate, totalPrice } =
      req.body;
    console.log(customerId, hostId, listingId, startDate, endDate, totalPrice);
    const newBooking = new Booking({
      customerId,
      hostId,
      listingId,
      startDate,
      endDate,
      totalPrice,
    });
    await newBooking.save();
    res.status(200).json(newBooking);
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ message: "Failed to create Booking" });
  }
};

module.exports = { createBooking };

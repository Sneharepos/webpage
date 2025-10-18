const { Router } = require("express");
const express = require("express");
const {
  getTripList,
  addToWishList,
  getPropertiesList,
  getReservationList,
} = require("../controllers/userList");

const router = express.Router();

router.get("/:userId/trips", getTripList);
router.get("/:userId/properties", getPropertiesList);
router.get("/:userId/reservations", getReservationList);
router.patch("/:userId/:listingId", addToWishList);

module.exports = router;

const Booking = require("../models/booking");
const user = require("../models/user");
const listing = require("../models/listing");
const User = require("../models/user");

const getTripList = async (req, res) => {
  try {
    const { userId } = req.params;
    const trips = await Booking.find({ customerId: userId }).populate(
      "customerId hostId listingId"
    );
    res.status(200).json(trips);
  } catch (err) {
    console.error("Error:", err);
    return res
      .status(500)
      .json({ message: "Cannot Find Trips", error: err.message });
  }
};

const getPropertiesList = async (req, res) => {
  try {
    const { userId } = req.params;
    const properties = await listing
      .find({ creator: userId })
      .populate("creator");
    res.status(200).json(properties);
  } catch (err) {
    console.error("Error:", err);
    return res
      .status(500)
      .json({ message: "Cannot Find Properties", error: err.message });
  }
};

const getReservationList = async (req, res) => {
  try {
    const { userId } = req.params;
    const reservations = await Booking.find({ hostId: userId }).populate(
      "customerId hostId listingId"
    );
    res.status(200).json(reservations);
  } catch (err) {
    console.error("Error:", err);
    return res
      .status(500)
      .json({ message: "Cannot Find Reservation", error: err.message });
  }
};

const addToWishList = async (req, res) => {
  try {
    const { userId, listingId } = req.params;
    const user = await User.findById(userId);
    const wishListing = await listing.findById(listingId).populate("creator");

    const favoriteListing = user.wishList.find((item) => {
      console.log(item);
      return item._id.toString() === listingId;
    });
    

    if (favoriteListing) {
      console.log("removing");
      user.wishList = user.wishList.filter(
        (item) => item._id.toString() !== listingId
      );
      await user.save();
      res.status(200).json({
        message: "Listing is removed from wish list",
        wishList: user.wishList,
      });
    } else {
      console.log("adding");
      user.wishList.push(wishListing);
      await user.save();
      res.status(200).json({
        message: "Listing is added to wish list",
        wishList: user.wishList,
      });
    }
  } catch (err) {
    console.log(err);
    res.status(404).json({ error: err.message });
  }
};

module.exports = {
  getTripList,
  addToWishList,
  getPropertiesList,
  getReservationList,
};

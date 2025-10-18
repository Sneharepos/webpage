const mongoose = require("mongoose");
const listing = require("../models/listing");
const zod = require("zod");

const listingBody = zod.object({
  category: zod.string(),
  type: zod.string(),
  streetAddress: zod.string(),
  aptSuite: zod.string(),
  city: zod.string(),
  province: zod.string(),
  country: zod.string(),
  title: zod.string(),
  description: zod.string(),
  highlights: zod.string(),
  price: zod.number(),
});

const createListingHandler = async (req, res) => {
  const {
    creator,
    category,
    type,
    title,
    description,
    highlight,
    price,
    streetAddress,
    aptSuite,
    city,
    province,
    country,
  } = req.body;
  const { success } = listingBody.safeParse(req.body);

  const image = req.file.path;
  try {
    const newListing = new listing({
      creator,
      category,
      type,
      streetAddress,
      aptSuite,
      city,
      province,
      country,
      title,
      description,
      highlight,
      price,
      image,
    });

    await newListing.save();

    res.status(200).json({ message: "Listings Created", newListing });
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};

const getAllListings = async (req, res) => {
  const qCategory = req.query.category;
  try {
    let listings;
    if (qCategory != "All") {
      listings = await listing
        .find({ category: qCategory })
        .populate("creator");
    } else {
      listings = await listing.find().populate("creator");
    }
    res.status(200).json({ data: listings });
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};

const getSingleListing = async (req, res) => {
  try {
    const { listingId } = req.params;
    const reqListing = await listing
      .findById({ _id: listingId })
      .populate("creator");
    res.status(200).json(reqListing);
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};

const getSearchListings = async (req, res) => {
  const { search } = req.params;

  try {
    let searchListings = [];

    if (search === "all") {
      searchListings = await listing.find().populate("creator");
    } else {
      searchListings = await listing
        .find({
          $or: [
            { category: { $regex: search, $options: "i" } },
            { title: { $regex: search, $options: "i" } },
          ],
        })
        .populate("creator");
    }

    res.status(200).json(searchListings);
  } catch (err) {
    res
      .status(404)
      .json({ message: "Fail to search fetch listings", error: err.message });
    console.log(err);
  }
};

module.exports = {
  createListingHandler,
  getAllListings,
  getSingleListing,
  getSearchListings,
};

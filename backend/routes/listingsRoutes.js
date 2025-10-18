const express = require("express");
const { Router } = require("express");
const { listing } = require("../models/listing");
const {
  createListingHandler,
  getAllListings,
  getSingleListing,
  getSearchListings,
} = require("../controllers/listings");
const multer = require("multer");
const authMiddleWare = require("../middlewares/userAuth");

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/uploads/"); // Store uploaded files in the 'uploads' folder
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname); // save the same file name in the folder
  },
});

const upload = multer({ storage });
router.post(
  "/create",
  authMiddleWare,
  upload.single("image"),
  createListingHandler
);
router.get("/", getAllListings);
router.get("/search/:search", getSearchListings);
router.get("/:listingId", getSingleListing);

module.exports = router;

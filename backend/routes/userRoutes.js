const express = require("express");
const { signupHandler, signinHandler } = require("../controllers/user");
const multer = require("multer");

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });
router.post("/signup", upload.single("profileImage"), signupHandler);

router.post("/signin", signinHandler);

module.exports = router;

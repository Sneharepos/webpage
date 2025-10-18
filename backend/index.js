const express = require("express");
const app = express();
const cors = require("cors");
const { default: mongoose } = require("mongoose");
const dotenv = require("dotenv").config();
const userRoutes = require("./routes/userRoutes");
const listingRoutes = require("./routes/listingsRoutes");
const bookingRoutes = require("./routes/bookingsRoutes");
const userTripListRoutes = require("./routes/userRentalListRoutes");

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const PORT = process.env.PORT;

mongoose
  .connect(process.env.MONGO_URL, {
    dbName: "Rental",
  })
  .then(() => {
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  })
  .catch((e) => console.error(e));

// routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/properties", listingRoutes);
app.use("/api/v1/bookings", bookingRoutes);
app.use("/api/v1/bookings", userTripListRoutes);

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { DateRange } from "react-date-range";
import Navbar from "../components/Navbar";
import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const ListingDetails = () => {
  const [loading, setLoading] = useState(true);
  const [listing, setListing] = useState(null);

  const { listingsId } = useParams();
  const navigate = useNavigate();

  const getListing = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/v1/properties/${listingsId}`
      );
      console.log(response.data);
      setListing(response.data);
      setLoading(false);
    } catch (err) {
      console.log("Required Listing fetching Failed!!", err.message);
    }
  };

  useEffect(() => {
    getListing();
  }, [listingsId]);

  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const handleSelect = (ranges) => {
    setDateRange([ranges.selection]);
  };

  const start = new Date(dateRange[0].startDate);
  const end = new Date(dateRange[0].endDate);
  const dayCount = Math.round(end - start) / (1000 * 60 * 60 * 24);

  const customerId = useSelector((state) => state?.user?._id);
  const user = useSelector((state) => state.user);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const bookingForm = {
        customerId,
        listingId: listingsId,
        hostId: listing.creator._id,
        startDate: dateRange[0].startDate.toDateString(),
        endDate: dateRange[0].endDate.toDateString(),
        totalPrice: listing.price * dayCount,
      };
      console.log("booking form", bookingForm);
      const response = await axios.post(
        "http://localhost:3001/api/v1/bookings/create",
        bookingForm
      );
      console.log(response);
      console.log(response.statusText);
      if (response.statusText === "OK") {
        navigate(`/${customerId}/trips`);
      }
    } catch (err) {
      console.log("Failed Submit Booking ", err.message);
    }
  };


  return (
    <>
      <Navbar />
      <div className="bg-white text-center text-white min-h-screen">
        {loading ? (
          <Loader />
        ) : (
          <div className="max-w-4xl mx-auto py-8 px-4">
            <img
              src={`http://localhost:3001/${listing.image?.replace("public", "")}`}
              alt="listing-image"
              className="mb-8 rounded-lg"
            />
            <div className="bg-customRed p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">
                {listing.type} in {listing.city}, {listing.province},{" "}
                {listing.country}
              </h2>
              <h2 className="text-2xl font-bold mb-4">
                Owner : {listing.creator.username}
              </h2>
              <div className="mb-4">
                <h2 className="text-lg font-semibold mb-2">Description</h2>
                <p>{listing.description}</p>
              </div>
              <div className="flex m-4 text-left">
                <h2 className="text-lg p-4  font-semibold">Price</h2>
                <p className="text-lg p-4">₹ {listing.price} per night</p>
              </div>
              <div className="mb-4 p-2">
                <h2 className="text-lg font-semibold mb-2">
                  How long do you want to stay?
                </h2>
                <div className="date-range-calendar">
                  <DateRange ranges={dateRange} onChange={handleSelect} />
                </div>
                {dayCount > 1 ? (
                  <h2>
                    ${listing.price} x {dayCount} nights
                  </h2>
                ) : (
                  <h2>
                    ${listing.price} x {dayCount} night
                  </h2>
                )}

                <h2>Total price: ₹ {listing.price * dayCount}</h2>
                <p className="mt-2">
                  Start Date: {dateRange[0].startDate.toDateString()}
                </p>
                <p>End Date: {dateRange[0].endDate.toDateString()}</p>
              </div>
              <button
                className="button bg-customRed text-white px-6 py-3 rounded-md shadow-md hover:bg-opacity-80"
                type="submit"
                onClick={handleSubmit}>
                BOOKING
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ListingDetails;

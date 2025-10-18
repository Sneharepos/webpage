import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setTripList } from "../redux/state";
import axios from "axios";
import ListingCard from "../components/ListingCard";

export const TripList = () => {
  const [loading, setLoading] = useState(true);
  const userId = useSelector((state) => state.user._id);
  const tripList = useSelector((state) => state.user.tripList);

  const dispatch = useDispatch();
  const getTripList = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/v1/bookings/${userId}/trips`
      );
      dispatch(setTripList(response.data));
      setLoading(false);
    } catch (err) {
      console.log("Fetch tripList failed", err.message);
    }
  };

  useEffect(() => {
    getTripList();
  }, []);

  return loading ? (
    <Loader />
  ) : (
    <div>
      <Navbar />
      <h1 className="text-3xl font-extrabold sm:text-5xl m-4 text-customRed">
        Trip Lists
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 justify-center">
        {tripList.map(
          ({
            listingId,
            hostId,
            startDate,
            endDate,
            totalPrice,
            booking = true,
          }) => (
            <ListingCard
              key={listingId}
              listingId={listingId}
              creator={hostId}
              startDate={startDate}
              endDate={endDate}
              totalPrice={totalPrice}
              country={listingId?.country}
              image={listingId.image}
              province={listingId?.province}
              category={listingId?.category}
              city={listingId?.city}
              booking={booking}
            />
          )
        )}
      </div>
    </div>
  );
};

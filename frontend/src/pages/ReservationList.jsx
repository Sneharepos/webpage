import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setReservationList } from "../redux/state";
import axios from "axios";
import ListingCard from "../components/ListingCard";
import Footer from "../components/Footer";

export const ReservationList = () => {
  const [loading, setLoading] = useState(true);
  const userId = useSelector((state) => state.user._id);
  const reservationList = useSelector((state) => state.user.reservationList);

  const dispatch = useDispatch();
  const getReservationList = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/v1/bookings/${userId}/reservations`
      );
      console.log("reservation response", response.data);
      dispatch(setReservationList(response.data));
      setLoading(false);
    } catch (err) {
      console.log("Fetch reservationList failed", err.message);
    }
  };

  useEffect(() => {
    getReservationList();
  }, []);

  return loading ? (
    <Loader />
  ) : (
    <div>
      <Navbar />
      <h1 className="text-3xl font-extrabold sm:text-5xl m-4 text-customRed">
        Reservations
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 justify-center">
        {reservationList.map(
          ({
            listingId,
            startDate,
            hostId,
            endDate,
            totalPrice,
            booking = true,
          }) => (
            <ListingCard
              key={listingId}
              listingId={listingId}
              startDate={startDate}
              creator={hostId}
              endDate={endDate}
              totalPrice={totalPrice}
              image={listingId.image}
              country={listingId?.country}
              province={listingId?.province}
              category={listingId?.category}
              city={listingId?.city}
              booking={booking}
            />
          )
        )}
      </div>
      <Footer />
    </div>
  );
};

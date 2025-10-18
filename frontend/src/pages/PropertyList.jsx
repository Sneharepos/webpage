import { useSelector, useDispatch } from "react-redux";
import Navbar from "../components/Navbar";
import ListingCard from "../components/ListingCard";
import axios from "axios";
import { useEffect } from "react";
import { setPropertyList } from "../redux/state";
import Footer from "../components/Footer";

const PropertyList = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const propertyList = user?.propertyList;

  const getPropertyList = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/v1/bookings/${user._id}/properties`
      );
      const data = response.data;
      dispatch(setPropertyList(data));
    } catch (err) {
      console.log("Fetch All Properties Failed", err.message);
    }
  };

  useEffect(() => {
    getPropertyList();
  }, []);

  return (
    <>
      <Navbar />
      <h1 className="text-3xl font-extrabold sm:text-5xl m-4 text-customRed">
        Your Properties
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 justify-center">
        {propertyList?.map(
          ({
            _id,
            city,
            creator,
            province,
            price,
            country,
            category,
            image,
            type,
            booking = false,
          }) => (
            <ListingCard
              key={_id}
              city={city}
              province={province}
              country={country}
              price={price}
              category={category}
              type={type}
              image={image}
              creator={creator}
              booking={booking}
            />
          )
        )}
      </div>
      <Footer/>
    </>
  );
};

export default PropertyList;

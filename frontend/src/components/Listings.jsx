
import { useEffect, useState } from "react";
import { categories } from "../Data";
import ListingCard from "./ListingCard";
import Loader from "./Loader";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setListings } from "../redux/state";

const Listings = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const listings = useSelector((state) => state.listings);

  const categoryHandler = (label) => {
    const newCategory = label === category ? "All" : label;
    setCategory(newCategory);
  
    // Update the URL to reflect the selected category
    const url = new URL(window.location);
    url.searchParams.set('category', newCategory === 'All' ? '' : newCategory); // Add or remove category query
    window.history.pushState({}, '', url); // Push the updated URL to the browser's address bar
  };

  const getListings = async () => {
    try {
      console.log(category);
      const response = await axios.get(
        `http://localhost:3001/api/v1/properties/?category=${category}`
      );
      dispatch(setListings({ listings: response.data.data }));
      setLoading(false);
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    getListings();
  }, [category]);

  return (
    <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 flex mt-4 flex-col md:flex-col">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
        {categories?.map((item, index) => (
          <div
            key={index}
            className={`flex items-center justify-center border rounded-md p-4 cursor-pointer ${
              category === item.label
                ? "bg-customRed text-white"
                : "bg-white text-rose-700 hover:bg-customRed hover:text-white"
            }`}
            onClick={() => categoryHandler(item.label)}>
            <p>{item.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 justify-center">
        {loading ? (
          <Loader />
        ) : (
          listings.map(
            ({
              _id,
              creator,
              image,
              city,
              province,
              country,
              category,
              type,
              price,
              booking = false,
            }) => (
              <ListingCard
                key={_id}
                listingId={_id}
                creator={creator}
                image={image}
                city={city}
                province={province}
                country={country}
                category={category}
                type={type}
                price={price}
                booking={booking}
              />
            )
          )
        )}
      </div>
    </div>
  );
};

export default Listings;

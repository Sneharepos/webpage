
import { useNavigate } from "react-router-dom";

import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setWishList } from "../redux/state";

const ListingCard = ({
  listingId,
  creator,
  image,
  city,
  province,
  country,
  category,
  type,
  price,
  startDate,
  endDate,
  totalPrice,
  booking,
}) => {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const user = useSelector((state) => state.user);
  const wishList = user?.wishList || [];

  const isLiked = wishList?.find((item) => item?._id === listingId);
  const patchWishList = async () => {
    if (user?._id !== creator?._id) {
      const response = await axios.patch(
        `http://localhost:3001/api/v1/bookings/${user._id}/${listingId}`
      );
      const data = response.data;
      dispatch(setWishList(data.wishList));
    } else {
      return;
    }
  };

  const handleCardClick = () => {
    navigate(`/properties/${listingId}`);
  };

  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white m-4 cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-xl">
      <div onClick={handleCardClick}>
        <img
          className="w-full"
          src={`http://localhost:3001/${image?.replace("public", "")}`}
          alt="src-image"
        />

        <div className="p-4">
          <h3 className="text-xl font-bold mb-2">
            {city}, {province}, {country}
          </h3>
          <p className="text-gray-700 text-base mb-2">{category}</p>

          {!booking ? (
            <>
              <p className="text-gray-700 text-base mb-2">{type}</p>
              <p className="text-gray-700 text-base">
                <span className="font-bold">₹{price}</span>
              </p>
            </>
          ) : (
            <>
              <p className="text-gray-700 text-base mb-2">
                {startDate}-{endDate}
              </p>
              <p className="text-gray-700 text-base">
                <span className="font-bold">₹{totalPrice}</span> total
              </p>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center">
        <input
          type="checkbox"
          id="wishlistCheckbox"
          className="mr-2"
          disabled={!user ||  user?._id === creator?._id}
          onClick={patchWishList}
          checked={isLiked}
          onChange={() => {
            !isLiked;
          }}
        />
        <label htmlFor="wishlistCheckbox" className="cursor-pointer">
          {isLiked ? <h2>Added to Wishlist</h2> : <h2>Add to Wishlist</h2>}
        </label>
      </div>
    </div>
  );
};

export default ListingCard;

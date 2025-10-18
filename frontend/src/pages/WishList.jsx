import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import ListingCard from "../components/ListingCard";
import Footer from "../components/Footer";

const WishList = () => {
  const wishList = useSelector((state) => state.user.wishList);

  return (
    <>
      <Navbar />
      <h1 className="text-3xl font-extrabold sm:text-5xl m-4 text-customRed">
        Your Wishlists
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 justify-center">
        {wishList?.map(
          ({
            _id,
            city,
            creator,
            province,
            country,
            category,
            price,
            image,
            type,
            booking = false,
          }) => (
            <ListingCard
              key={_id}
              listingId={_id}
              image={image}
              city={city}
              province={province}
              country={country}
              price={price}
              category={category}
              type={type}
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

export default WishList;

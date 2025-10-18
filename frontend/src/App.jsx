import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import CreateListing from "./pages/CreateListing";
import ListingDetails from "./pages/ListingDetails";
import { TripList } from "./pages/TripList";
import WishList from "./pages/WishList";
import PropertyList from "./pages/PropertyList";
import { ReservationList } from "./pages/ReservationList";
import SearchPage from "./pages/SearchPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/signin" element={<SignIn />}></Route>
          <Route path="/signup" element={<SignUp />}></Route>
          <Route path="/createlisting" element={<CreateListing />}></Route>
          <Route
            path="/properties/:listingsId"
            element={<ListingDetails />}></Route>
          <Route path="/:userId/trips" element={<TripList />}></Route>
          <Route path="/:userId/wishList" element={<WishList />}></Route>
          <Route path="/:userId/properties" element={<PropertyList />}></Route>
          <Route
            path="/:userId/reservations"
            element={<ReservationList />}></Route>
          <Route
            path="/properties/search/:search"
            element={<SearchPage />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

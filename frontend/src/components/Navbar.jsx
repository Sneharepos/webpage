import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { setLogout } from "../redux/state";

const Navbar = () => {
  const user = useSelector((state) => state.user);
  const [isOpen, setIsOpen] = useState(false);

  const dispatch = useDispatch();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="bg-customRed">
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 text-white hover:text-white hover:bg-customRed-700 px-3 py-2 rounded-md">
              <NavLink to="/">RentEase</NavLink>
            </div>
          </div>

          {user && (
            <div className="hidden md:block">
              <div className="ml-4 flex items-center md:ml-6">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive
                      ? "text-white bg-rose-700 hover:bg-rose-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                      : "text-white hover:bg-rose-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                  }>
                  Home
                </NavLink>
                <NavLink
                  to={`/${user._id}/wishList`}
                  className={({ isActive }) =>
                    isActive
                      ? "text-white bg-rose-700 hover:bg-rose-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                      : "text-white hover:bg-rose-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                  }>
                  WishList
                </NavLink>
                <NavLink
                  to={`/${user._id}/trips`}
                  className={({ isActive }) =>
                    isActive
                      ? "text-white bg-rose-700 hover:bg-rose-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                      : "text-white hover:bg-rose-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                  }>
                  TripList
                </NavLink>
                <NavLink
                  to={`/${user._id}/properties`}
                  className={({ isActive }) =>
                    isActive
                      ? "text-white bg-rose-700 hover:bg-rose-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                      : "text-white hover:bg-rose-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                  }>
                  Property List
                </NavLink>
                <NavLink
                  to={`/${user._id}/reservations`}
                  className={({ isActive }) =>
                    isActive
                      ? "text-white bg-rose-700 hover:bg-rose-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                      : "text-white hover:bg-rose-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                  }>
                  Reservation List
                </NavLink>
                <NavLink
                  to="/createlisting"
                  className={({ isActive }) =>
                    isActive
                      ? "text-white bg-rose-700 hover:bg-rose-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                      : "text-white hover:bg-rose-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                  }>
                  Become a Host
                </NavLink>
                <NavLink
                  to="/signup"
                  className="text-white hover:bg-rose-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                  onClick={() => dispatch(setLogout())}>
                  Log Out
                </NavLink>
                <div className="ml-4 flex items-center md:ml-6">
                  <img
                    className="h-8 w-8 rounded-full"
                    src={`http://localhost:3001/${user?.image.replace(
                      "public",
                      ""
                    )}`}
                    alt="Profile"
                  />
                </div>
              </div>
            </div>
          )}

          {!user && (
            <div className="hidden md:block">
              <div className="ml-4 flex items-center md:ml-6">
                <NavLink
                  to="/signin"
                  className="text-white hover:bg-rose-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                  SignIn
                </NavLink>
                <NavLink
                  to="/signup"
                  className="text-white hover:bg-rose-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                  SignUp
                </NavLink>
              </div>
            </div>
          )}

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-white inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:bg-customRed">
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && user && (
        <div className="md:hidden bg-customRed">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink
              to="/"
              className="text-white hover:bg-rose-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              Home
            </NavLink>
            <NavLink
              to={`/${user._id}/wishList`}
              className="text-white hover:bg-rose-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              WishList
            </NavLink>
            <NavLink
              to={`/${user._id}/properties`}
              className="text-white hover:bg-rose-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              PropertiesList
            </NavLink>
            <NavLink
              to={`/${user._id}/reservations`}
              className="text-white hover:bg-rose-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              ReservationList
            </NavLink>
            <NavLink
              to="/createlisting"
              className="text-white hover:bg-rose-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              Become a Host
            </NavLink>
            <NavLink
              to="/signup"
              className="text-white hover:bg-rose-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
              onClick={() => dispatch(setLogout())}>
              Log Out
            </NavLink>
          </div>
        </div>
      )}
      {isOpen && !user && (
        <div className="md:hidden bg-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink
              to="/signin"
              className="text-gray-300 hover:bg-rose-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              SignIn
            </NavLink>
            <NavLink
              to="/signup"
              className="text-gray-300 hover:bg-rose-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              SignUp
            </NavLink>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;

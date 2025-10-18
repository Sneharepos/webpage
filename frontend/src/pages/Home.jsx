import { useState } from "react";
import Footer from "../components/Footer";
import Listings from "../components/Listings";
import Navbar from "../components/Navbar";
import {  useNavigate } from "react-router-dom";

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  return (
    <div>
      <Navbar />
      <section
        className="relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1604014237800-1c9102c219da?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80")',
        }}>
        <div className="absolute inset-0 bg-white/75 sm:bg-transparent sm:from-white/95 sm:to-white/25 ltr:sm:bg-gradient-to-r rtl:sm:bg-gradient-to-l"></div>
        <div className="relative mx-auto max-w-screen-xl px-4 py-32 sm:px-6 lg:flex lg:h-screen lg:items-center lg:px-8">
          <div className="max-w-xl text-center ltr:sm:text-left rtl:sm:text-right">
            <h1 className="text-3xl font-extrabold sm:text-5xl">
              Let us find your
              <strong className="block font-extrabold text-rose-700">
                Temporary Home.
              </strong>
            </h1>
            <p className="mt-4 max-w-lg sm:text-xl/relaxed">
            Book Your Dream Stay or Rent Out Your Home with Ease
            </p>
            <div className="mt-8 flex flex-wrap text-center">
              <input
                type="text"
                placeholder="Search ..."
                value={search}
                className="block w-full rounded bg-white px-12 py-3 text-sm
                font-medium text-rose-600 shadow hover:text-rose-700
                  focus:outline-none focus:ring active:text-rose-500 sm:w-auto"
                onChange={(e) => setSearch(e.target.value)}
              />
              <button
                disabled={search === undefined || search === ""}
                className="bg-customRed text-white p-4 hover:bg-rose-700 hover:text-white cursor-pointer"
                onClick={() => {
                  navigate(`/properties/search/${search}`);
                }}>

                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      <Listings />
      <Footer />
    </div>
  );
}

export default Home;

import { useState } from "react";
import Navbar from "../components/Navbar";
import { categories, types } from "../Data";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";

function CreateListing() {
  const navigate = useNavigate();
  const creatorId = useSelector((state) => state.user._id);
  const [category, setCategory] = useState(null);
  const [type, setType] = useState(null);
  const [form, setForm] = useState({
    type: "",
    category: "",
    title: "",
    description: "",
    highlight: "",
    price: "",
    image: null,
    streetAddress: "",
    aptSuite: "",
    city: "",
    province: "",
    country: "",
  });

  const typeHandler = (label) => {
    setType(label === type ? null : label);
    setForm({ ...form, type: label });
  };

  const categoryHandler = (label) => {
    setCategory(label === category ? null : label);
    setForm({ ...form, category: label });
  };

  const changeHandler = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      console.log(files, files[0].name);
    }

    setForm({ ...form, [name]: name === "image" ? files[0] : value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const listing_form = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        listing_form.append(key, value);
      });
      listing_form.append("creator", creatorId);

      console.log(listing_form);
      console.log(creatorId);

      const response = await axios.post(
        "http://localhost:3001/api/v1/properties/create",
        listing_form
      );
      if (response.status === 200) {
        console.log("Listing Created sucessfully");
        navigate("/");
      }
    } catch (err) {
      console.log("Listing Not Created", err.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 p-2">
        <h1 className="text-2xl font-bold mt-8">Publish Your Place</h1>
        <form className="mt-8" onSubmit={submitHandler}>
          <div className="mt-4">
            <h2 className="text-xl font-bold">Tell us about your place</h2>
            <hr className="my-4" />
            <h3 className="text-lg font-bold">
              Which of these categories best describes your place?
            </h3>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {categories?.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center border rounded-md p-4 ${
                    category === item.label
                      ? "bg-customRed text-white"
                      : "hover:bg-rose-700 hover:text-white"
                  }`}
                  onClick={() => categoryHandler(item.label)}>
                  <p>{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <h3 className="text-lg font-bold mt-8">
            What type of place will guests have?
          </h3>
          <div>
            {types?.map((item, index) => (
              <div key={index} className="mt-4 border rounded-md p-4">
                <div
                  className={`flex-col items-center border rounded-md p-4 ${
                    type === item.name
                      ? "bg-customRed text-white"
                      : "hover:bg-rose-700 hover:text-white"
                  }`}
                  onClick={() => typeHandler(item.name)}>
                  <p className="font-bold ">{item.name}</p>
                  <p className="">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-lg font-bold mt-8">Location</h3>
          <div className="mt-4">
            <p className="font-bold">Street Address(if applicable)</p>
            <input
              type="text"
              placeholder="Street Address"
              name="streetAddress"
              className="w-full border rounded-md px-4 py-2 mt-2"
              onChange={changeHandler}
              required
            />
            <p className="font-bold">Apt, Suite, etc. (if applicable)</p>
            <input
              type="text"
              placeholder="Apt, Suite, etc. (if applicable)"
              name="aptSuite"
              className="w-full border rounded-md px-4 py-2 mt-2"
              onChange={changeHandler}
              required
            />
            <p className="font-bold mt-4">City</p>
            <textarea
              placeholder="City"
              name="city"
              className="w-full border rounded-md px-4 py-2 mt-2"
              onChange={changeHandler}
              required
            />
            <p className="font-bold mt-4">Province</p>
            <input
              type="text"
              placeholder="Province"
              name="province"
              className="w-full border rounded-md px-4 py-2 mt-2"
              onChange={changeHandler}
              required
            />
            <p className="font-bold mt-4">Country</p>
            <div className="flex items-center mt-2">
              <input
                type="text"
                placeholder="Country"
                name="country"
                className="w-full border rounded-md px-4 py-2 mt-2"
                onChange={changeHandler}
                required
              />
            </div>
          </div>

          <p className="font-bold mt-4">Upload a photo</p>
          <div className="register_content_form mt-5 w-3/5 md:w-4/5 lg:w-3/5 flex flex-col items-center gap-6 p-10 bg-customRed bg-opacity-80 rounded-lg">
            <input
              id="image"
              type="file"
              name="image"
              accept="image/*"
              className="hidden"
              onChange={changeHandler}
              required
            />
            <label
              htmlFor="image"
              className="flex flex-start items-center gap-3 cursor-pointer text-white text-sm">
              <p>Upload Your Photo</p>
            </label>

            {form.image && (
              <img
                src={URL.createObjectURL(form.image)}
                alt="profile photo"
                className="max-w-20"
              />
            )}
          </div>
          <h3 className="text-lg font-bold mt-8">
            What makes your place attractive and exciting?
          </h3>
          <div className="mt-4">
            <p className="font-bold">Title</p>
            <input
              type="text"
              placeholder="Title"
              name="title"
              className="w-full border rounded-md px-4 py-2 mt-2"
              onChange={changeHandler}
              required
            />
            <p className="font-bold mt-4">Description</p>
            <textarea
              placeholder="Description"
              name="description"
              className="w-full border rounded-md px-4 py-2 mt-2"
              onChange={changeHandler}
              required
            />
            <p className="font-bold mt-4">Highlight</p>
            <input
              type="text"
              placeholder="Highlight"
              name="highlight"
              className="w-full border rounded-md px-4 py-2 mt-2"
              onChange={changeHandler}
              required
            />
            <p className="font-bold mt-4">Now, set your PRICE</p>
            <div className="flex items-center mt-2">
              <span className="font-bold">₹</span>
              <input
                type="number"
                placeholder="100"
                name="price"
                className="w-full border rounded-md px-4 py-2 mt-2"
                onChange={changeHandler}
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-half bg-customRed hover:bg-rose-700 text-white font-bold py-2 px-4 rounded mt-8 text-sm mb-4">
            Create Listing
          </button>
        </form>
      </div>
    </>
  );
}

export default CreateListing;

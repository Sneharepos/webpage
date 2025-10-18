import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { setLogin } from "../redux/state";
import { useDispatch } from "react-redux";

function SignIn() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    password: "",
    emailAddress: "",
  });

  const dispatch = useDispatch();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3001/api/v1/user/signin",
        {
          password: form.password,
          email: form.emailAddress,
        },
      );
      if (response) {
        dispatch(
          setLogin({
            user: response.data.user,
            token: response.data.token,
          })
        );
        navigate("/");
      }
    } catch (err) {
      console.log("Registration failed", err.message);
    }
  };

  const changeHandler = (e) => {
    const { id, value } = e.target;
    setForm({ ...form, [id]: value });
  };

  return (
    <>
      <div className="bg-cover bg-center">
        <div className="flex justify-center items-center flex-col">
          <div className="mt-20 w-3/5 md:w-4/5 lg:w-3/5 bg-black bg-opacity-80 rounded-lg p-10">
            <h1 className="text-xl font-bold text-white capitalize">SignIn</h1>
            <form onSubmit={submitHandler}>
              <div className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2">
                <div>
                  <label className="text-white" htmlFor="emailAddress">
                    Email Address
                  </label>
                  <input
                    id="emailAddress"
                    type="email"
                    className="block w-full px-4 py-2 mt-2 text-white bg-transparent border-b border-white outline-none placeholder-white"
                    required
                    onChange={changeHandler}
                  />
                </div>
                <div>
                  <label className="text-white" htmlFor="password">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    className="block w-full px-4 py-2 mt-2 text-white bg-transparent border-b border-white outline-none placeholder-white"
                    required
                    onChange={changeHandler}
                  />
                </div>
              </div>
              <div className="flex justify-end mt-6">
                <button className="px-6 py-2 leading-5 text-white transition-colors duration-200 bg-pinkred rounded-md hover:bg-pinkred-700 focus:outline-none focus:bg-gray-600">
                  Submit
                </button>
              </div>
              <div className="flex text-white justify-end hover:text-pinkred mt-6">
                <Link to="/signup">Not a User, SignUp</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default SignIn;

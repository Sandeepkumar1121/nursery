import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:1000/api/v1/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Signup failed");
        return;
      }

      alert("Signup successful!");
      navigate("/login"); // redirect to login page after success
    } catch (error) {
      console.error("Signup error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="bg-white relative lg:py-20">
      <div className="flex flex-col items-center justify-between px-10 max-w-7xl mx-auto xl:px-5 lg:flex-row">
        <div className="flex flex-col items-center w-full lg:pt-20 lg:flex-row">
          <div className="w-full relative max-w-md lg:max-w-2xl lg:w-7/12">
            <div className="flex flex-col items-center justify-center w-full h-full relative lg:pr-10">
              <img
                src="https://res.cloudinary.com/macxenon/image/upload/v1631570592/Run_-_Health_qcghbu.png"
                alt="signup"
              />
            </div>
          </div>

          <div className="w-full mt-20 lg:mt-0 lg:w-5/12 z-10 relative max-w-2xl">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-start justify-start p-10 bg-white shadow-2xl rounded-xl"
            >
              <p className="w-full text-4xl font-medium text-center leading-snug font-serif">
                Sign up for an account
              </p>

              <div className="w-full mt-6 space-y-8">
                <div className="relative">
                  <p className="bg-white px-2 -mt-3 ml-2 font-medium text-gray-600 absolute">
                    Username
                  </p>
                  <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="John"
                    type="text"
                    required
                    className="border placeholder-gray-400 focus:outline-none
                    focus:border-black w-full p-4 mt-2 text-base block bg-white
                    border-gray-300 rounded-md"
                  />
                </div>

                <div className="relative">
                  <p className="bg-white px-2 -mt-3 ml-2 font-medium text-gray-600 absolute">
                    Email
                  </p>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="123@ex.com"
                    type="email"
                    required
                    className="border placeholder-gray-400 focus:outline-none
                    focus:border-black w-full p-4 mt-2 text-base block bg-white
                    border-gray-300 rounded-md"
                  />
                </div>

                <div className="relative">
                  <p className="bg-white px-2 -mt-3 ml-2 font-medium text-gray-600 absolute">
                    Password
                  </p>
                  <input
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    type="password"
                    required
                    className="border placeholder-gray-400 focus:outline-none
                    focus:border-black w-full p-4 mt-2 text-base block bg-white
                    border-gray-300 rounded-md"
                  />
                </div>

                <div className="relative">
                  <button
                    type="submit"
                    className="w-full inline-block py-4 text-xl font-medium text-center text-white bg-indigo-500
                    rounded-lg transition duration-200 hover:bg-indigo-600 ease"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;

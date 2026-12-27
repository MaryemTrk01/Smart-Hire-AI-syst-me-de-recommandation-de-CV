import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import NavbarHome from "../components/NavbarHome"; // Ensure the correct path to NavbarHome

const SignUp = () => {
  const [name, setName] = useState(""); // Initialize as an empty string
  const [email, setEmail] = useState(""); // Initialize as an empty string
  const [password, setPassword] = useState(""); // Initialize as an empty string
  const navigate = useNavigate();

  const handleSignUp = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3001/signup", {
        name,
        email,
        password,
      })
      .then((response) => {
        console.log("Signup success:", response.data);
        navigate("/login"); // Redirect to login on success
      })
      .catch((error) => {
        console.error("Signup error:", error.response?.data || error.message);
      });
  };
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-900">
       {/* Insert Navbar at the top */}
       <NavbarHome />
      
      <div className="bg-white p-8 rounded-lg drop-shadow-[0_4px_6px_rgba(135,206,250,0.9)] max-w-md w-full border border-gray-200 hover:drop-shadow-[0_6px_8px_rgba(135,206,250,4)] transition-shadow duration-500 transform ">

        <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
        <form onSubmit={handleSignUp}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your Password"
              className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300"
          >
            Sign Up
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-gray-600">
            Already have an account?{" "}
            <a href="/login" className="text-blue-500 hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};


export default SignUp;

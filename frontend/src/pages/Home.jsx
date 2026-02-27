import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="text-center p-4">
    <h1 className="text-3xl mb-4">Aid Assistant</h1>
    <div className="space-x-4">
      <Link to="/login" className="text-blue-600 hover:underline">
        Login
      </Link>{" "}
      |
      <Link to="/register/patient" className="text-blue-600 hover:underline">
        Register as Patient
      </Link>{" "}
      |
      <Link to="/register/doctor" className="text-blue-600 hover:underline">
        Register as Doctor
      </Link>
    </div>
  </div>
);

export default Home;

import React, { useState } from "react";
import { registerDoctor } from "../services/api";
import { useNavigate } from "react-router-dom";

const RegisterDoctor = () => {
  const [data, setData] = useState({
    name: "",
    phone: "",
    unique_id: "",
    pin: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerDoctor(data);
      alert("Registered successfully. Please login.");
      navigate("/login");
    } catch (error) {
      alert("Registration failed: Invalid ID or PIN");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-4 bg-white shadow-md rounded"
    >
      <input
        name="name"
        value={data.name}
        onChange={handleChange}
        placeholder="Name"
        className="w-full mb-2 p-2 border rounded"
      />
      <input
        name="phone"
        value={data.phone}
        onChange={handleChange}
        placeholder="Phone"
        className="w-full mb-2 p-2 border rounded"
      />
      <input
        name="unique_id"
        value={data.unique_id}
        onChange={handleChange}
        placeholder="Unique ID"
        className="w-full mb-2 p-2 border rounded"
      />
      <input
        name="pin"
        value={data.pin}
        onChange={handleChange}
        placeholder="PIN"
        className="w-full mb-2 p-2 border rounded"
      />
      <input
        name="password"
        type="password"
        value={data.password}
        onChange={handleChange}
        placeholder="Password"
        className="w-full mb-2 p-2 border rounded"
      />
      <button
        type="submit"
        className="w-full bg-green-500 text-white p-2 rounded"
      >
        Register
      </button>
    </form>
  );
};

export default RegisterDoctor;

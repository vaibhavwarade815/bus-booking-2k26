import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    source: "",
    destination: "",
    date: "",
    seats: "",
    busType: "",
    gender: "",
    agree: false
  });

  // Load from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem("busBooking");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.source ||
      !formData.destination ||
      !formData.date ||
      !formData.seats
    ) {
      alert("Please fill all required fields!");
      return;
    }

    if (!formData.agree) {
      alert("Please accept terms & conditions!");
      return;
    }

    localStorage.setItem("busBooking", JSON.stringify(formData));
    alert("✅ Booking Saved Successfully!");
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>🚌 Bus Booking Form</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="source"
            placeholder="From"
            value={formData.source}
            onChange={handleChange}
          />

          <input
            type="text"
            name="destination"
            placeholder="To"
            value={formData.destination}
            onChange={handleChange}
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />

          <input
            type="number"
            name="seats"
            placeholder="Number of Seats"
            value={formData.seats}
            onChange={handleChange}
          />

          {/* Dropdown */}
          <select name="busType" value={formData.busType} onChange={handleChange}>
            <option value="">Select Bus Type</option>
            <option value="AC">AC</option>
            <option value="Non-AC">Non-AC</option>
            <option value="Sleeper">Sleeper</option>
          </select>

          {/* Radio */}
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={formData.gender === "Male"}
                onChange={handleChange}
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={formData.gender === "Female"}
                onChange={handleChange}
              />
              Female
            </label>
          </div>

          {/* Checkbox */}
          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
              />
              I agree to Terms & Conditions
            </label>
          </div>

          <button type="submit">Book Now</button>
        </form>
      </div>
    </div>
  );
}

export default App;
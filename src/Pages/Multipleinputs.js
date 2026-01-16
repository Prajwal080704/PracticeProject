import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function Multipleinputs() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    message: "",
    country: "",
  });

  // Common change handler for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setFormData({
      username: "gfg123",
      email: "abc@gfg.org",
      message: "Hello React",
      country: "India",
    });
  };

  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      <form onSubmit={handleSubmit}>
        {/* Text input */}
        <label>Username:</label>
        <br />
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
        <br /><br />

        {/* Email input */}
        <label>Email:</label>
        <br />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <br /><br />

        {/* Textarea */}
        <label>Message:</label>
        <br />
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
        />
        <br /><br />

        {/* Select */}
        <label>Country:</label>
        <br />
        <select
          name="country"
          value={formData.country}
          onChange={handleChange}
        >
          <option value="">Select</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="caneda">caneda</option>
        </select>
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      <hr />
      <h4>Entered Values</h4>
      <p>Username: {formData.username}</p>
      <p>Email: {formData.email}</p>
      <p>Message: {formData.message}</p>
      <p>Country: {formData.country}</p>
    </div>
  );
}
export default Multipleinputs;
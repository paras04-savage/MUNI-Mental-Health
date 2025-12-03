import React, { useState } from "react";
import axios from "axios";
import "./Register.css";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    age: "",
    gender: "",
    phone: "",
    occupation: "Student",  // ✅ Default added
    education: "High School" // ✅ Default added
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataToSend = {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      personalInfo: {
        age: Number(formData.age),
        gender: formData.gender,
        phone: formData.phone,
        occupation: formData.occupation,   // ✅ Required by backend
        education: formData.education     // ✅ Required by backend
      }
    };

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        dataToSend,
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Registration Success:", res.data);
      alert("Registration Successful");
      window.location.href = "/login"; // ✅ Redirect after success

    } catch (err) {
      console.error("Registration Failed:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create your Account</h2>

        <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password (min 6 characters)" value={formData.password} onChange={handleChange} required />
        <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} required />

        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Prefer not to say</option>
        </select>

        <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />

        {/* ✅ Hidden Inputs */}
        <input type="hidden" name="occupation" value={formData.occupation} />
        <input type="hidden" name="education" value={formData.education} />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;

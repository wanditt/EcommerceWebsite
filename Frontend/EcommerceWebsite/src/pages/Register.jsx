import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import userService from "../../services/user.service";
import "./Register.css"; // 👈 import the CSS file

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    user_firstName: "",
    user_lastName: "",
    user_email: "",
    user_password: "",
    user_role: "customer",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setMessage("");

  try {
    const payload = {
      firstName: formData.user_firstName,
      lastName: formData.user_lastName,
      email: formData.user_email,
      password: formData.user_password,
      roleId: formData.user_role === "Admin" ? 1 : 2, // or whatever your DB uses
    };

    const response = await userService.createUser(payload);

    if (response.ok) {
      setMessage("🎉 Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } else {
      const data = await response.json();
      setMessage(data.message || "⚠️ Registration failed. Try again.");
    }
  } catch (error) {
    console.error("Register Error:", error);
    setMessage("Something went wrong. Please try again later.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Create an Account</h2>

        {message && (
          <div
            className={`register-message ${
              message.includes("successful") ? "success" : "error"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="register-form">
          <label>First Name</label>
          <input
            type="text"
            name="user_firstName"
            value={formData.user_firstName}
            onChange={handleChange}
            placeholder="Enter first name"
            required
          />

          <label>Last Name</label>
          <input
            type="text"
            name="user_lastName"
            value={formData.user_lastName}
            onChange={handleChange}
            placeholder="Enter last name"
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="user_email"
            value={formData.user_email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="user_password"
            value={formData.user_password}
            onChange={handleChange}
            placeholder="Enter password"
            required
          />

          <label>Role</label>
          <select
            name="user_role"
            value={formData.user_role}
            onChange={handleChange}
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>

          <p className="register-login-link">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>Login here</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginService from "../../services/login.service"; // adjust path
const API_URL = "http://localhost:3000/API";

const Login = () => {
  const navigate = useNavigate();

  // ✅ Declare formData state
  const [formData, setFormData] = useState({
    user_email: "",
    user_password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle login submission
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const payload = {
        email: formData.user_email,
        password: formData.user_password,
      };

      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Login Success:", data);
        localStorage.setItem("authToken", data.token);
        navigate("/"); // redirect after login
      } else {
        console.error("Login failed:", data.message);
        setMessage(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Fetch request failed:", error);
      setMessage("Network error or server not running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      {message && <p className="error">{message}</p>}
      <form onSubmit={handleLogin}>
        <input
          type="email"
          name="user_email"
          value={formData.user_email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          type="password"
          name="user_password"
          value={formData.user_password}
          onChange={handleChange}
          placeholder="Password"
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
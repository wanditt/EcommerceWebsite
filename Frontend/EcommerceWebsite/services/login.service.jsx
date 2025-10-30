// ========================= LOGIN SERVICE =========================

// Base URL for your API backend
const API_URL = "http://localhost:3000/API";

// ========================= LOGIN USER =========================

// Function to log in a user
export const loginUser = async (email, password) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  };

  try {
    const response = await fetch(`${API_URL}/login`, options);

    // Check if the response is OK (status 200–299)
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Login failed");
    }

    const data = await response.json();

    // Save token to localStorage (optional)
    if (data.success && data.token) {
      localStorage.setItem("authToken", data.token);
    }

    return data;
  } catch (error) {
    console.error("Error during login:", error);
    throw error;
  }
};

// ========================= VERIFY TOKEN =========================

// Function to verify and fetch current logged-in user data
export const verifyToken = async (token) => {
  const options = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
  };

  try {
    const response = await fetch(`${API_URL}/verifyToken`, options);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Token verification failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error verifying token:", error);
    throw error;
  }
};

// ========================= LOGOUT USER =========================

// Function to log out user (clears token)
export const logoutUser = () => {
  try {
    localStorage.removeItem("authToken");
    return { success: true, message: "User logged out successfully" };
  } catch (error) {
    console.error("Error during logout:", error);
    throw error;
  }
};

// ========================= EXPORT LOGIN SERVICE =========================

const loginService = {
  loginUser,
  verifyToken,
  logoutUser,
};

export default loginService;
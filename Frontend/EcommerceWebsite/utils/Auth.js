import {jwtDecode} from "jwt-decode";

/**
 * Retrieves the authenticated user info from localStorage.
 * Decodes JWT token and checks expiration.
 * @returns {object} User info or empty object if not authenticated
 */
const getAuth = () => {
  try {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return {};

    const user = JSON.parse(storedUser);
    if (!user.token) return {};

    // Decode JWT token
    const decodedToken = jwtDecode(user.token);

    // Check if token has expired
    if (decodedToken.exp && decodedToken.exp < Math.floor(Date.now() / 1000)) {
      console.warn("Token has expired");
      localStorage.removeItem("user");
      return {};
    }

    // Return user info from decoded token
    return {
      user_id: decodedToken.id,
      email: decodedToken.email,
      firstName: decodedToken.firstName,
      lastName: decodedToken.lastName,
      token: user.token,
        role: decodedToken.role || "user", // default to 'user' if no role
    };
  } catch (error) {
    console.error("Error retrieving auth info:", error);
    return {};
  }
};

export default getAuth;
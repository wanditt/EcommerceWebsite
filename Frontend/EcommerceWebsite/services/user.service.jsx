// ========================= USER SERVICE =========================

// Base URL for your API backend
const API_URL = "http://localhost:3000/API";

// ========================= CREATE USER =========================

// Function to create a new user
export const createUser = async (userData, loggedInUserToken) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": loggedInUserToken,
    },
    body: JSON.stringify(userData),
  };

  try {
    const response = await fetch(`${API_URL}/users`, options);
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

// ========================= GET ALL USERS =========================

// Function to get all users
export const getAllUsers = async (token) => {
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
  };

  try {
    const response = await fetch(`${API_URL}/users`, requestOptions);
    return response;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

// ========================= GET USER BY ID =========================

// Function to get a single user by ID
export const getUserById = async (id, token) => {
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
  };

  try {
    const response = await fetch(`${API_URL}/users/${id}`, requestOptions);
    return response;
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    throw error;
  }
};

// ========================= UPDATE USER =========================

// Function to update an existing user
export const updateUser = async (id, userData, token) => {
  const options = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
    body: JSON.stringify(userData),
  };

  try {
    const response = await fetch(`${API_URL}/users/${id}`, options);
    return response;
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
};

// ========================= DELETE USER =========================

// Function to delete a user
export const deleteUser = async (userId, token) => {
  const requestOptions = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
  };

  try {
    const response = await fetch(`${API_URL}/users/${userId}`, requestOptions);
    return response;
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
};

// ========================= GET USER BY EMAIL =========================

// Function to fetch a user by their email address
export const getUserByEmail = async (email, token) => {
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
  };

  try {
    const response = await fetch(`${API_URL}/users/email/${email}`, requestOptions);
    return response;
  } catch (error) {
    console.error("Error fetching user by email:", error);
    throw error;
  }
};

// ========================= GET ROLES (optional endpoint) =========================

export const getRoles = async (token) => {
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
  };

  try {
    const response = await fetch(`${API_URL}/roles`, requestOptions);
    return response;
  } catch (error) {
    console.error("Error fetching roles:", error);
    throw error;
  }
};

// ========================= EXPORT SERVICE =========================

const userService = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserByEmail,
  getRoles,
};

export default userService;
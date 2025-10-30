const { myquery } = require("../config/db");
const bcrypt = require("bcrypt");

// ========================= CREATE USER =========================
async function createUser(firstName, lastName, email, password, roleId) {
  try {
    // Check if email already exists
    const existingUser = await myquery("SELECT * FROM users WHERE user_email = ?", [email]);
    if (existingUser.length > 0) {
      return { success: false, message: "Email already registered" };
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const sql = `
      INSERT INTO users (user_firstName, user_lastName, user_email, user_password, user_role)
      VALUES (?, ?, ?, ?, ?)
    `;
    const result = await myquery(sql, [firstName, lastName, email, hashedPassword, roleId || "customer"]);

    return { success: true, message: "User created successfully", user_id: result.insertId };
  } catch (error) {
    console.error("createUser Error:", error);
    return { success: false, message: "Internal Server Error" };
  }
}

// ========================= GET ALL USERS =========================
async function getAllUsers() {
  try {
    const sql = "SELECT user_id, user_firstName, user_lastName, user_email, user_role FROM users";
    const users = await myquery(sql);
    return { success: true, data: users };
  } catch (error) {
    console.error("getAllUsers Error:", error);
    return { success: false, message: "Internal Server Error" };
  }
}

// ========================= GET USER BY ID =========================
async function getUserById(id) {
  try {
    const sql = "SELECT user_id, user_firstName, user_lastName, user_email, user_role FROM users WHERE user_id = ?";
    const result = await myquery(sql, [id]);
    if (result.length === 0) return { success: false, message: "User not found" };
    return { success: true, data: result[0] };
  } catch (error) {
    console.error("getUserById Error:", error);
    return { success: false, message: "Internal Server Error" };
  }
}

// ========================= UPDATE USER =========================
async function updateUser(id, firstName, lastName, email) {
  try {
    const sql = "UPDATE users SET user_firstName = ?, user_lastName = ?, user_email = ? WHERE user_id = ?";
    await myquery(sql, [firstName, lastName, email, id]);
    return { success: true, message: "User updated successfully" };
  } catch (error) {
    console.error("updateUser Error:", error);
    return { success: false, message: "Internal Server Error" };
  }
}

// ========================= DELETE USER =========================
async function deleteUser(id) {
  try {
    const sql = "DELETE FROM users WHERE user_id = ?";
    await myquery(sql, [id]);
    return { success: true, message: "User deleted successfully" };
  } catch (error) {
    console.error("deleteUser Error:", error);
    return { success: false, message: "Internal Server Error" };
  }
}

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
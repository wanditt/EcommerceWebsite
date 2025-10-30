const bcrypt = require("bcrypt");
const db = require("../config/db");

// ============================
// CREATE USER
// ============================
async function createUser(firstName, lastName, email, password, roleId) {
  try {
    // Check if email exists
    const existingUser = await db.query("SELECT * FROM users WHERE user_email = ?", [email]);
    if (existingUser.length > 0) {
      return { success: false, message: "Email already exists" };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert into users table
    const insertUserSQL = `
      INSERT INTO users (user_firstName, user_lastName, user_password, user_email)
      VALUES (?, ?, ?, ?)
    `;
    const userResult = await db.query(insertUserSQL, [firstName, lastName, hashedPassword, email]);

    // Assign role (if provided)
    if (roleId) {
      const insertRoleSQL = `
        INSERT INTO user_role (user_id, role_id)
        VALUES (?, ?)
      `;
      await db.query(insertRoleSQL, [userResult.insertId, roleId]);
    }

    return { success: true, message: "User created successfully" };
  } catch (error) {
    console.error("createUser Error:", error);
    return { success: false, message: "Server Error" };
  }
}

// ============================
// GET ALL USERS
// ============================
async function getAllUsers() {
  try {
    const sql = `
      SELECT u.user_id, u.user_firstName, u.user_lastName, u.user_email,
             r.Company_role
      FROM users u
      LEFT JOIN user_role ur ON u.user_id = ur.user_id
      LEFT JOIN roles r ON ur.role_id = r.role_id
      ORDER BY u.user_id ASC
    `;
    const users = await db.query(sql);
    return { success: true, data: users };
  } catch (error) {
    console.error("getAllUsers Error:", error);
    return { success: false, message: "Server Error" };
  }
}

// ============================
// GET USER BY ID
// ============================
async function getUserById(userId) {
  try {
    const sql = `
      SELECT u.user_id, u.user_firstName, u.user_lastName, u.user_email,
             r.Company_role
      FROM users u
      LEFT JOIN user_role ur ON u.user_id = ur.user_id
      LEFT JOIN roles r ON ur.role_id = r.role_id
      WHERE u.user_id = ?
    `;
    const result = await db.query(sql, [userId]);
    if (result.length === 0) {
      return { success: false, message: "User not found" };
    }
    return { success: true, data: result[0] };
  } catch (error) {
    console.error("getUserById Error:", error);
    return { success: false, message: "Server Error" };
  }
}

// ============================
// UPDATE USER
// ============================
async function updateUser(userId, firstName, lastName, email) {
  try {
    const sql = `
      UPDATE users 
      SET user_firstName = ?, user_lastName = ?, user_email = ?
      WHERE user_id = ?
    `;
    await db.query(sql, [firstName, lastName, email, userId]);
    return { success: true, message: "User updated successfully" };
  } catch (error) {
    console.error("updateUser Error:", error);
    return { success: false, message: "Server Error" };
  }
}

// ============================
// DELETE USER
// ============================
async function deleteUser(userId) {
  try {
    const sql = `DELETE FROM users WHERE user_id = ?`;
    await db.query(sql, [userId]);
    return { success: true, message: "User deleted successfully" };
  } catch (error) {
    console.error("deleteUser Error:", error);
    return { success: false, message: "Server Error" };
  }
}

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
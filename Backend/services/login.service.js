const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function loginUser(email, password) {
  try {
    const sql = "SELECT * FROM users WHERE user_email = ?";
    const result = await db.query(sql, [email]);

    if (result.length === 0) {
      return { success: false, message: "User not found" };
    }

    const user = result[0];
    const match = await bcrypt.compare(password, user.user_password);

    if (!match) {
      return { success: false, message: "Incorrect password" };
    }

    // generate token
    const token = jwt.sign({ user_id: user.user_id, role: user.user_role }, "your_jwt_secret", {
      expiresIn: "1h",
    });

    return { success: true, message: "Login successful", token, user };
  } catch (err) {
    console.error("loginUser Error:", err);
    return { success: false, message: "Server error" };
  }
}

module.exports = { loginUser };
const crypto = require("crypto");
const bcrypt = require("bcrypt");
const { myquery } = require("../config/db");

// Generate a reset token
exports.createResetToken = async (email) => {
  // 1️⃣ Check if the user exists
  const user = await myquery("SELECT * FROM users WHERE user_email = ?", [email]);
  if (user.length === 0) throw new Error("User not found");

  const userId = user[0].user_id;
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  // 2️⃣ Save token
  await myquery(
    "INSERT INTO password_reset_tokens (user_id, token, expires_at) VALUES (?, ?, ?)",
    [userId, token, expiresAt]
  );

  return { message: "Reset token created", token };
};

// Verify reset token
exports.verifyResetToken = async (token) => {
  const result = await myquery(
    "SELECT * FROM password_reset_tokens WHERE token = ? AND used = FALSE",
    [token]
  );
  if (result.length === 0) throw new Error("Invalid or used token");

  const record = result[0];
  if (new Date(record.expires_at) < new Date()) throw new Error("Token expired");

  return record;
};

// Reset password
exports.resetPassword = async (token, newPassword) => {
  const record = await this.verifyResetToken(token);
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  // 1️⃣ Update user's password
  await myquery("UPDATE users SET user_password = ? WHERE user_id = ?", [
    hashedPassword,
    record.user_id,
  ]);

  // 2️⃣ Mark token as used
  await myquery("UPDATE password_reset_tokens SET used = TRUE WHERE id = ?", [record.id]);

  return { message: "Password reset successful" };
};
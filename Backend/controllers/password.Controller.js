const passwordService = require("../services/passwordService");

// Request a password reset token
exports.requestReset = async (req, res) => {
  try {
    const { email } = req.body;
    const result = await passwordService.createResetToken(email);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Verify token
exports.verifyToken = async (req, res) => {
  try {
    const { token } = req.params;
    const result = await passwordService.verifyResetToken(token);
    res.status(200).json({ valid: true, user_id: result.user_id });
  } catch (error) {
    res.status(400).json({ valid: false, message: error.message });
  }
};

// Reset password
exports.resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    const result = await passwordService.resetPassword(token, newPassword);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
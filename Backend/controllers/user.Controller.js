const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../services/user.service");

// Create new user
async function createUserController(req, res) {
  try {
    const { firstName, lastName, email, password, roleId } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const result = await createUser(firstName, lastName, email, password, roleId);
    res.status(result.success ? 201 : 400).json(result);
  } catch (error) {
    console.error("createUserController Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
}

// Get all users
async function getAllUsersController(req, res) {
  const result = await getAllUsers();
  res.status(result.success ? 200 : 500).json(result);
}

// Get single user by ID
async function getUserByIdController(req, res) {
  const { id } = req.params;
  const result = await getUserById(id);
  res.status(result.success ? 200 : 404).json(result);
}

// Update user
async function updateUserController(req, res) {
  const { id } = req.params;
  const { firstName, lastName, email } = req.body;
  const result = await updateUser(id, firstName, lastName, email);
  res.status(result.success ? 200 : 500).json(result);
}

// Delete user
async function deleteUserController(req, res) {
  const { id } = req.params;
  const result = await deleteUser(id);
  res.status(result.success ? 200 : 500).json(result);
}

module.exports = {
  createUserController,
  getAllUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
};
import React, { useState, useEffect } from "react";
import userService from "../../services/user.service";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ========================= FETCH USERS =========================
  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      // ✅ Get token (you can adjust the key name based on your login setup)
      const savedToken = localStorage.getItem("authToken");
      if (!savedToken) {
        setError("You must be logged in to view users.");
        setLoading(false);
        return;
      }

      setToken(savedToken);
      const response = await userService.getAllUsers(savedToken);
      const data = await response.json();

      if (response.ok && data.success) {
        setUsers(data.data);
      } else {
        setError(data.message || "Failed to fetch users");
      }
    } catch (err) {
      console.error("Error fetching users:", err);
      setError("An error occurred while fetching users");
    } finally {
      setLoading(false);
    }
  };

  // ========================= DELETE USER =========================
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const response = await userService.deleteUser(id, token);
      const data = await response.json();

      if (response.ok && data.success) {
        alert("User deleted successfully");
        setUsers((prevUsers) => prevUsers.filter((u) => u.user_id !== id));
      } else {
        alert(data.message || "Failed to delete user");
      }
    } catch (err) {
      console.error("Delete user error:", err);
      alert("An error occurred while deleting the user");
    }
  };

  // ========================= USE EFFECT =========================
  useEffect(() => {
    fetchUsers();
  }, []);

  // ========================= RENDER =========================
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-600">
        Loading users...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 mt-10 font-medium">
        {error}
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">User Management</h2>

      {users.length === 0 ? (
        <p className="text-gray-500">No users found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg shadow-sm">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">#</th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">First Name</th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Last Name</th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Email</th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Role</th>
                <th className="py-3 px-4 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, index) => (
                <tr key={u.user_id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">{index + 1}</td>
                  <td className="py-2 px-4">{u.user_firstName}</td>
                  <td className="py-2 px-4">{u.user_lastName}</td>
                  <td className="py-2 px-4">{u.user_email}</td>
                  <td className="py-2 px-4">{u.Company_role || "N/A"}</td>
                  <td className="py-2 px-4 text-center space-x-2">
                    <button
                      onClick={() => alert("Edit feature coming soon")}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(u.user_id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default UserList;
import React, { useEffect, useState } from "react";
import orderService from "../services/order.service"; // adjust path if needed

const OrderList = () => {
  const [orders, setOrders] = useState([]);        // Store all orders
  const [loading, setLoading] = useState(true);    // Loading indicator
  const [error, setError] = useState(null);        // Error message
  const [updating, setUpdating] = useState(false); // For status update action

  // Fetch all orders on component mount
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          setError("Unauthorized. Please log in first.");
          setLoading(false);
          return;
        }

        const data = await orderService.getAllOrders(token);

        if (!data.success) throw new Error(data.message || "Failed to fetch orders");

        setOrders(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Handle delete order
  const handleDelete = async (orderId) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      const token = localStorage.getItem("authToken");
      const data = await orderService.deleteOrder(orderId, token);
      if (data.success) {
        setOrders(orders.filter((order) => order.order_id !== orderId));
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  // Handle order status update
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdating(true);
      const token = localStorage.getItem("authToken");
      const data = await orderService.updateOrderStatus(orderId, newStatus, token);
      if (data.success) {
        setOrders(
          orders.map((order) =>
            order.order_id === orderId ? { ...order, order_status: newStatus } : order
          )
        );
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <p className="text-center text-blue-500">Loading orders...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
        Order List
      </h2>

      {orders.length === 0 ? (
        <p className="text-gray-600 text-center">No orders found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border-b">Order ID</th>
                <th className="px-4 py-2 border-b">Customer</th>
                <th className="px-4 py-2 border-b">Delivery Date</th>
                <th className="px-4 py-2 border-b">Items</th>
                <th className="px-4 py-2 border-b">Total Price</th>
                <th className="px-4 py-2 border-b">Status</th>
                <th className="px-4 py-2 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.order_id} className="hover:bg-gray-50 text-center">
                  <td className="px-4 py-2 border-b">{order.order_id}</td>
                  <td className="px-4 py-2 border-b">
                    {order.user_firstName} {order.user_lastName}
                    <br />
                    <span className="text-sm text-gray-500">{order.user_email}</span>
                  </td>
                  <td className="px-4 py-2 border-b">
                    {new Date(order.delivery_date).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2 border-b">
                    🍪 {order.habesha_cookies_quantity || 0} | 🧁{" "}
                    {order.baklava_quantity || 0}
                  </td>
                  <td className="px-4 py-2 border-b">${order.total_price}</td>
                  <td className="px-4 py-2 border-b capitalize">
                    <select
                      value={order.order_status || "pending"}
                      onChange={(e) => handleStatusChange(order.order_id, e.target.value)}
                      disabled={updating}
                      className="border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-4 py-2 border-b">
                    <button
                      onClick={() => handleDelete(order.order_id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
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

export default OrderList; 
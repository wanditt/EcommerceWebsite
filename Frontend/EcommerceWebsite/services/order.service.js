// ========================= ORDER SERVICE =========================

// Base URL for your API backend
const API_URL = "http://localhost:3000/api";

// ========================= CREATE ORDER WITH ADDRESS =========================

// Function to create a new order along with address
export const createOrderWithAddress = async (orderData, addressData, token) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
    body: JSON.stringify({
      order: orderData,
      address: addressData,
    }),
  };

  try {
    const response = await fetch(`${API_URL}/order`, options);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create order with address");
    }

    return data;
  } catch (error) {
    console.error("❌ Error creating order with address:", error);
    throw error;
  }
};

// ========================= GET ALL ORDERS WITH ADDRESSES =========================

// Function to get all orders with addresses
export const getAllOrders = async (token) => {
  const options = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
  };

  try {
    const response = await fetch(`${API_URL}/order`, options);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch orders");
    }

    return data;
  } catch (error) {
    console.error("❌ Error fetching order:", error);
    throw error;
  }
};

// ========================= GET ORDER BY ID =========================

// Function to get a single order and its address by ID
export const getOrderById = async (orderId, token) => {
  const options = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
  };

  try {
    const response = await fetch(`${API_URL}/order/${orderId}`, options);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch order details");
    }

    return data;
  } catch (error) {
    console.error("❌ Error fetching order by ID:", error);
    throw error;
  }
};

// ========================= UPDATE ORDER STATUS =========================

// Function to update the order status
export const updateOrderStatus = async (orderId, status, token) => {
  const options = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
    body: JSON.stringify({ status }),
  };

  try {
    const response = await fetch(`${API_URL}/order/${orderId}/status`, options);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update order status");
    }

    return data;
  } catch (error) {
    console.error("❌ Error updating order status:", error);
    throw error;
  }
};

// ========================= DELETE ORDER =========================

// Function to delete an order and its address
export const deleteOrder = async (orderId, token) => {
  const options = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token,
    },
  };

  try {
    const response = await fetch(`${API_URL}/order/${orderId}`, options);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete order");
    }

    return data;
  } catch (error) {
    console.error("❌ Error deleting order:", error);
    throw error;
  }
};

// ========================= EXPORT ORDER SERVICE =========================

const orderService = {
  createOrderWithAddress,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
};

export default orderService;
const orderService = require("../services/order.service");

// POST /orders
exports.createOrderWithAddress = async (req, res) => {
  try {
    const { order, address } = req.body;
console.log(req.body);
    if (!order || !address) {
      return res.status(400).json({ success: false, message: "Order and address data are required" });
    }

    const result = await orderService.createOrderWithAddress(order, address);
    res.status(201).json(result);
  } catch (error) {
    console.error("Error creating order with address:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET /orders
exports.getAllOrdersWithAddresses = async (req, res) => {
  try {
    const data = await orderService.getAllOrdersWithAddresses();
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET /orders/:order_id
exports.getOrderWithAddressById = async (req, res) => {
  try {
    const { order_id } = req.params;
    const data = await orderService.getOrderWithAddressById(order_id);
    if (!data) return res.status(404).json({ success: false, message: "Order not found" });
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// PUT /orders/:order_id/status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { order_id } = req.params;
    const { status } = req.body;

    const result = await orderService.updateOrderStatus(order_id, status);
    res.status(200).json(result);
  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE /orders/:order_id
exports.deleteOrderWithAddress = async (req, res) => {
  try {
    const { order_id } = req.params;
    const result = await orderService.deleteOrderWithAddress(order_id);
    res.status(200).json(result);
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
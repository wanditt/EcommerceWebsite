const express = require("express");
const router = express.Router();
const {
  createOrderWithAddress,
  getAllOrdersWithAddresses,
  getOrderWithAddressById,
  updateOrderStatus,
  deleteOrderWithAddress,
} = require("../controllers/order.Controller");

// Create new order with address
router.post("/", createOrderWithAddress);

// Get all orders with addresses
router.get("/", getAllOrdersWithAddresses);

// Get one order by ID
router.get("/:order_id", getOrderWithAddressById);

// Update order status
router.put("/:order_id/status", updateOrderStatus);

// Delete order and its address
router.delete("/:order_id", deleteOrderWithAddress);

module.exports = router;
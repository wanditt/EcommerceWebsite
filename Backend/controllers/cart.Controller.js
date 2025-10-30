// controllers/cartController.js
const cartService = require("../services/cartService");

// ✅ Add to cart
exports.addToCart = async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;
    const result = await cartService.addToCart(user_id, product_id, quantity);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get user’s cart
exports.getCartByUser = async (req, res) => {
  try {
    const { user_id } = req.params;
    const cartItems = await cartService.getCartByUser(user_id);
    res.status(200).json(cartItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update item quantity
exports.updateCartItem = async (req, res) => {
  try {
    const { cart_item_id } = req.params;
    const { quantity } = req.body;
    const result = await cartService.updateCartItem(cart_item_id, quantity);
    res.status(200).json({ message: "Quantity updated", result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Remove item
exports.removeCartItem = async (req, res) => {
  try {
    const { cart_item_id } = req.params;
    const result = await cartService.removeCartItem(cart_item_id);
    res.status(200).json({ message: "Item removed", result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Clear all items for user
exports.clearCart = async (req, res) => {
  try {
    const { user_id } = req.params;
    const result = await cartService.clearCart(user_id);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
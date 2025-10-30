// services/cartService.js
const db = require("../config/db");

// ✅ Add product to cart
exports.addToCart = async (user_id, product_id, quantity = 1) => {
  try {
    // 1️⃣ Check if user has an existing cart
    const [cart] = await db.query("SELECT * FROM cart WHERE user_id = ?", [user_id]);
    let cart_id;

    if (cart.length === 0) {
      const [newCart] = await db.query("INSERT INTO cart (user_id) VALUES (?)", [user_id]);
      cart_id = newCart.insertId;
    } else {
      cart_id = cart[0].cart_id;
    }

    // 2️⃣ Check if product already exists in the cart
    const [existingItem] = await db.query(
      "SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ?",
      [cart_id, product_id]
    );

    if (existingItem.length > 0) {
      // Update quantity if product already exists
      await db.query(
        "UPDATE cart_items SET quantity = quantity + ? WHERE cart_id = ? AND product_id = ?",
        [quantity, cart_id, product_id]
      );
    } else {
      // Insert new item
      await db.query(
        "INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?)",
        [cart_id, product_id, quantity]
      );
    }

    return { success: true, message: "Product added to cart successfully" };
  } catch (error) {
    throw error;
  }
};

// ✅ Get cart items for a user
exports.getCartByUser = async (user_id) => {
  const sql = `
    SELECT ci.cart_item_id, ci.quantity, p.product_id, p.product_name, p.price, p.description
    FROM cart_items ci
    JOIN cart c ON ci.cart_id = c.cart_id
    JOIN products p ON ci.product_id = p.product_id
    WHERE c.user_id = ?
  `;
  const [rows] = await db.query(sql, [user_id]);
  return rows;
};

// ✅ Update cart item quantity
exports.updateCartItem = async (cart_item_id, quantity) => {
  const [result] = await db.query(
    "UPDATE cart_items SET quantity = ? WHERE cart_item_id = ?",
    [quantity, cart_item_id]
  );
  return result;
};

// ✅ Remove one item from cart
exports.removeCartItem = async (cart_item_id) => {
  const [result] = await db.query("DELETE FROM cart_items WHERE cart_item_id = ?", [cart_item_id]);
  return result;
};

// ✅ Clear all items from user’s cart
exports.clearCart = async (user_id) => {
  const [cart] = await db.query("SELECT cart_id FROM cart WHERE user_id = ?", [user_id]);
  if (cart.length === 0) return { message: "Cart not found" };

  const cart_id = cart[0].cart_id;
  await db.query("DELETE FROM cart_items WHERE cart_id = ?", [cart_id]);
  return { message: "Cart cleared successfully" };
};
const db = require("../config/db");

// CREATE: Order + Address
async function createOrderWithAddress(orderData, addressData) {
  const connection = await db.pool.getConnection();
  try {
    await connection.beginTransaction();

    // 1️⃣ Insert order
    const orderSql = `
      INSERT INTO orders (
        user_id, delivery_date, habesha_cookies_quantity, baklava_quantity,
        almunium_phoil_quantity, packaging_type, special_instructions,
        order_status, total_price
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const [orderResult] = await connection.query(orderSql, [
      orderData.user_id,
      orderData.delivery_date,
      orderData.habesha_cookies_quantity,
      orderData.baklava_quantity,
      orderData.almunium_phoil_quantity,
      orderData.packaging_type,
      orderData.special_instructions,
      orderData.order_status || "Pending",
      orderData.total_price,
    ]);

    const orderId = orderResult.insertId;

    // 2️⃣ Insert address linked to this order
    const addressSql = `
      INSERT INTO addresses (
        order_id, first_name, last_name, phone, email, address,
        address_2, city, state, zip_code, shipping_option
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    await connection.query(addressSql, [
      orderId,
      addressData.first_name,
      addressData.last_name,
      addressData.phone,
      addressData.email,
      addressData.address,
      addressData.address_2,
      addressData.city,
      addressData.state,
      addressData.zip_code,
      addressData.shipping_option,
    ]);

    await connection.commit();
    return { success: true, message: "Order and address created successfully", order_id: orderId };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

// READ: All Orders + Addresses
async function getAllOrdersWithAddresses() {
  const sql = `
    SELECT o.*, a.*
    FROM orders o
    LEFT JOIN addresses a ON o.order_id = a.order_id
    ORDER BY o.created_at DESC
  `;
  return await db.query(sql);
}

// READ: One Order + Address
async function getOrderWithAddressById(orderId) {
  const sql = `
    SELECT o.*, a.*
    FROM orders o
    LEFT JOIN addresses a ON o.order_id = a.order_id
    WHERE o.order_id = ?
  `;
  const rows = await db.query(sql, [orderId]);
  return rows[0];
}

// UPDATE: Order Status
async function updateOrderStatus(orderId, status) {
  const sql = `UPDATE orders SET order_status = ? WHERE order_id = ?`;
  await db.query(sql, [status, orderId]);
  return { success: true, message: "Order status updated successfully" };
}

// DELETE: Order + Address (cascade)
async function deleteOrderWithAddress(orderId) {
  const sql = `DELETE FROM orders WHERE order_id = ?`;
  await db.query(sql, [orderId]);
  return { success: true, message: "Order and related address deleted successfully" };
}

module.exports = {
  createOrderWithAddress,
  getAllOrdersWithAddresses,
  getOrderWithAddressById,
  updateOrderStatus,
  deleteOrderWithAddress,
};
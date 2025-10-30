const db = require("../config/db");

// Create product detail
exports.createProductDetail = async (data) => {
  const sql = `
    INSERT INTO product_details (product_id, detail_name, detail_value)
    VALUES (?, ?, ?)
  `;
  const params = [data.product_id, data.detail_name, data.detail_value];
  const [result] = await db.query(sql, params);
  return { id: result.insertId, ...data };
};

// Get all product details
exports.getAllProductDetails = async () => {
  const [rows] = await db.query("SELECT * FROM product_details ORDER BY id DESC");
  return rows;
};

// Get product detail by ID
exports.getProductDetailById = async (id) => {
  const [rows] = await db.query("SELECT * FROM product_details WHERE id = ?", [id]);
  return rows[0];
};

// Update product detail
exports.updateProductDetail = async (id, data) => {
  const sql = `
    UPDATE product_details
    SET product_id = ?, detail_name = ?, detail_value = ?
    WHERE id = ?
  `;
  const params = [data.product_id, data.detail_name, data.detail_value, id];
  const [result] = await db.query(sql, params);
  return result;
};

// Delete product detail
exports.deleteProductDetail = async (id) => {
  const [result] = await db.query("DELETE FROM product_details WHERE id = ?", [id]);
  return result;
};
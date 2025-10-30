// services/productService.js
const db = require("../config/db");

// Create a product
exports.createProduct = async (productData) => {
  const sql = `
    INSERT INTO products (product_name, description, price, stock_quantity)
    VALUES (?, ?, ?, ?)
  `;
  const params = [
    productData.product_name,
    productData.description,
    productData.price,
    productData.stock_quantity,
  ];
  const [result] = await db.query(sql, params);
  return { id: result.insertId, ...productData };
};

// Get all products
exports.getAllProducts = async () => {
  const [rows] = await db.query("SELECT * FROM products ORDER BY created_at DESC");
  return rows;
};

// Get product by ID
exports.getProductById = async (id) => {
  const [rows] = await db.query("SELECT * FROM products WHERE product_id = ?", [id]);
  return rows[0];
};

// Update product
exports.updateProduct = async (id, productData) => {
  const sql = `
    UPDATE products 
    SET product_name = ?, description = ?, price = ?, stock_quantity = ?
    WHERE product_id = ?
  `;
  const params = [
    productData.product_name,
    productData.description,
    productData.price,
    productData.stock_quantity,
    id,
  ];
  const [result] = await db.query(sql, params);
  return result;
};

// Delete product
exports.deleteProduct = async (id) => {
  const [result] = await db.query("DELETE FROM products WHERE product_id = ?", [id]);
  return result;
};
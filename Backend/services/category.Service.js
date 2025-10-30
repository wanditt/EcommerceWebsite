const db = require("../config/db");

// Create category
exports.createCategory = async (data) => {
  const sql = `
    INSERT INTO categories (category_name, description)
    VALUES (?, ?)
  `;
  const params = [data.category_name, data.description];
  const [result] = await db.query(sql, params);
  return { id: result.insertId, ...data };
};

// Get all categories
exports.getAllCategories = async () => {
  const [rows] = await db.query("SELECT * FROM categories ORDER BY created_at DESC");
  return rows;
};

// Get category by ID
exports.getCategoryById = async (id) => {
  const [rows] = await db.query("SELECT * FROM categories WHERE category_id = ?", [id]);
  return rows[0];
};

// Update category
exports.updateCategory = async (id, data) => {
  const sql = `
    UPDATE categories 
    SET category_name = ?, description = ?
    WHERE category_id = ?
  `;
  const params = [data.category_name, data.description, id];
  const [result] = await db.query(sql, params);
  return result;
};

// Delete category
exports.deleteCategory = async (id) => {
  const [result] = await db.query("DELETE FROM categories WHERE category_id = ?", [id]);
  return result;
};
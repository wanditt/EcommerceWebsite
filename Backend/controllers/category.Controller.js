const categoryService = require("../services/category.Service");

// Create category
exports.createCategory = async (req, res) => {
  try {
    const data = req.body;
    const result = await categoryService.createCategory(data);
    res.status(201).json({ success: true, message: "Category created successfully", category: result });
  } catch (error) {
    console.error("Error creating category:", error);
    res.status(500).json({ success: false, message: "Failed to create category" });
  }
};

// Get all categories
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await categoryService.getAllCategories();
    res.status(200).json({ success: true, categories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ success: false, message: "Failed to fetch categories" });
  }
};

// Get category by ID
exports.getCategoryById = async (req, res) => {
  try {
    const id = req.params.id;
    const category = await categoryService.getCategoryById(id);
    if (!category) return res.status(404).json({ success: false, message: "Category not found" });
    res.status(200).json({ success: true, category });
  } catch (error) {
    console.error("Error fetching category:", error);
    res.status(500).json({ success: false, message: "Failed to fetch category" });
  }
};

// Update category
exports.updateCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const result = await categoryService.updateCategory(id, data);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Category not found" });
    res.status(200).json({ success: true, message: "Category updated successfully" });
  } catch (error) {
    console.error("Error updating category:", error);
    res.status(500).json({ success: false, message: "Failed to update category" });
  }
};

// Delete category
exports.deleteCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await categoryService.deleteCategory(id);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Category not found" });
    res.status(200).json({ success: true, message: "Category deleted successfully" });
  } catch (error) {
    console.error("Error deleting category:", error);
    res.status(500).json({ success: false, message: "Failed to delete category" });
  }
};
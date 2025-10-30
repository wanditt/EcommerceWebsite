const productDetailService = require("../services/productDetail.Service");

// Create product detail
exports.createProductDetail = async (req, res) => {
  try {
    const data = req.body;
    const result = await productDetailService.createProductDetail(data);
    res.status(201).json({ success: true, message: "Product detail created", productDetail: result });
  } catch (error) {
    console.error("Error creating product detail:", error);
    res.status(500).json({ success: false, message: "Failed to create product detail" });
  }
};

// Get all product details
exports.getAllProductDetails = async (req, res) => {
  try {
    const details = await productDetailService.getAllProductDetails();
    res.status(200).json({ success: true, productDetails: details });
  } catch (error) {
    console.error("Error fetching product details:", error);
    res.status(500).json({ success: false, message: "Failed to fetch product details" });
  }
};

// Get product detail by ID
exports.getProductDetailById = async (req, res) => {
  try {
    const id = req.params.id;
    const detail = await productDetailService.getProductDetailById(id);
    if (!detail) return res.status(404).json({ success: false, message: "Product detail not found" });
    res.status(200).json({ success: true, productDetail: detail });
  } catch (error) {
    console.error("Error fetching product detail:", error);
    res.status(500).json({ success: false, message: "Failed to fetch product detail" });
  }
};

// Update product detail
exports.updateProductDetail = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const result = await productDetailService.updateProductDetail(id, data);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Product detail not found" });
    res.status(200).json({ success: true, message: "Product detail updated" });
  } catch (error) {
    console.error("Error updating product detail:", error);
    res.status(500).json({ success: false, message: "Failed to update product detail" });
  }
};

// Delete product detail
exports.deleteProductDetail = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await productDetailService.deleteProductDetail(id);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Product detail not found" });
    res.status(200).json({ success: true, message: "Product detail deleted" });
  } catch (error) {
    console.error("Error deleting product detail:", error);
    res.status(500).json({ success: false, message: "Failed to delete product detail" });
  }
};
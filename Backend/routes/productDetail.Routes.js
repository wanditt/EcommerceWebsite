const express = require("express");
const router = express.Router();
const productDetailController = require("../controllers/productDetail.Controller");

// Routes
router.post("/", productDetailController.createProductDetail);
router.get("/", productDetailController.getAllProductDetails);
router.get("/:id", productDetailController.getProductDetailById);
router.put("/:id", productDetailController.updateProductDetail);
router.delete("/:id", productDetailController.deleteProductDetail);

module.exports = router;
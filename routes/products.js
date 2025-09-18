const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { ensureAuth } = require("../middleware/auth");

// Danh sách sản phẩm
router.get("/", ensureAuth, productController.index);

// Tạo sản phẩm mới
router.get("/new", ensureAuth, productController.new);
router.post("/", ensureAuth, productController.create);

// Edit
router.get("/:id/edit", ensureAuth, productController.edit);
router.put("/:id", ensureAuth, productController.update);

// Delete
router.delete("/:id", ensureAuth, productController.delete);

module.exports = router;

const router = require("express").Router();
const productController = require("../controllers/productController");
const { ensureAuth } = require("../middleware/auth");

router.get("/", ensureAuth, productController.index);
router.get("/new", ensureAuth, productController.new);
router.post("/new", ensureAuth, productController.create);
router.get("/:id/edit", ensureAuth, productController.edit);
router.post("/:id/edit", ensureAuth, productController.update);
router.post("/:id/delete", ensureAuth, productController.delete);

module.exports = router;

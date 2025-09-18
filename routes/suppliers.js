const router = require("express").Router();
const supplierController = require("../controllers/supplierController");
const { ensureAuth } = require("../middleware/auth");

router.get("/", ensureAuth, supplierController.index);
router.get("/new", ensureAuth, supplierController.createGet);
router.post("/new", ensureAuth, supplierController.createPost);
router.get("/:id/edit", ensureAuth, supplierController.editGet);
router.post("/:id/edit", ensureAuth, supplierController.editPost);
router.post("/:id/delete", ensureAuth, supplierController.delete);

module.exports = router;

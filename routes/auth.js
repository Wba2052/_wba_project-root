const router = require("express").Router();
const authController = require("../controllers/authController");
const { ensureGuest } = require("../middleware/auth");

router.get("/register", ensureGuest, authController.registerGet);
router.post("/register", authController.registerPost);
router.get("/login", ensureGuest, authController.loginGet);
router.post("/login", authController.loginPost);
router.get("/logout", authController.logout);

module.exports = router;

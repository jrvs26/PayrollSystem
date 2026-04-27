const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { verifyToken } = require("../middleware/authMiddleware");

// PUBLIC ROUTES
router.post("/register", authController.register);
router.post("/login", authController.login);

// PROTECTED ROUTES
router.get("/profile", verifyToken, authController.getProfile);
router.get("/verify", verifyToken, (req, res) => {
  res.json({
    valid: true,
    user: req.user,
  });
});
module.exports = router;

const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  updateProfile,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");



// Authentication routes
router.post("/signup", signup);
router.post("/login", login);

// Profile route
router.put("/profile/:id", updateProfile);

// Password reset routes
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

module.exports = router;

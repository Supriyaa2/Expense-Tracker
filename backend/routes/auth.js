const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  forgotPassword,
  resetPassword,
} = require("../controllers/auth");

// =====================
// AUTH ROUTES
// =====================

// SIGNUP
router.post("/auth/signup", signup);

// LOGIN
router.post("/auth/login", login);

// 🔐 FORGOT PASSWORD
router.post("/auth/forgot-password", forgotPassword);

// 🔐 RESET PASSWORD
router.post("/auth/reset-password/:token", resetPassword);

module.exports = router;

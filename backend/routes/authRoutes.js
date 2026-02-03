const express = require("express");
const router = express.Router();

// Controller imports
const {
  register,     // from userController.js
  login,        // from userController.js
  sendOTP,      // from userController.js
  verifyOTP,    // from userController.js
  verifyOtp     // optional, if separate verifyOtp function is needed
} = require("../controllers/userController");

// Routes
router.post("/register", register);
router.post("/login", login);
router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP);

// Optional: if you want a separate route for verifyOtp
// router.post("/verify-otp-code", verifyOtp);

module.exports = router;

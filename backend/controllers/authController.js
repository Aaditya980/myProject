const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

// ---------------- SEND OTP ----------------
const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) return res.status(400).json({message: "Phone is required" });

    const otp = Math.floor(100000 + Math.random() * 900000);

    console.log("Generated OTP:", otp);

    global.storedOtp = otp;
    /* global.pendingPhone = phone; */

    res.json({message: "OTP Sent Successfully", otp });
  } catch (err) {
    console.error(err);
    res.status(500).json({message: "Error sending OTP" });
  }
};

// ---------------- VERIFY OTP ----------------
const verifyOtp = async (req, res) => {
  const { otp } = req.body;

  if (otp == global.storedOtp) {
    return res.json({ success: true, message: "OTP Verified!" });
  } else {
    return res.status(400).json({ success: false, message: "Invalid OTP" });
  }
};

// ---------------- REGISTER USER ----------------
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    res.status(200).json({ message: "User data received", name, email });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};


// ---------------- LOGIN USER ----------------
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ success: false, message: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ success: false, message: "Incorrect password" });

  res.json({ success: true, message: "Login Successful", user });
};

module.exports = {
  sendOtp,
  verifyOtp,
  registerUser,
  loginUser,
};

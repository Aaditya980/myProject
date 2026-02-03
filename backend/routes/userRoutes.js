const express = require("express");
const { register, login, sendOTP, verifyOTP } = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");
const User = require("../models/user");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP);

// 📌 UPDATED PROFILE ROUTE (FIXED)
router.get("/profile", protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id)
            .select("-password")
            .populate("bookings"); // <-- 👈 Important FIX

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({
            name: user.name,
            email: user.email,
            bookings: user.bookings || []
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;

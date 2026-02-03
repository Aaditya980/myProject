const express = require("express");
const router = express.Router();
const {
  createBooking,
  getBookings,
  cancelBooking   // ✅ correct name
} = require("../controllers/bookingController");

const protect = require("../middleware/authMiddleware");

// 🔐 Login required
router.post("/", protect, createBooking);
router.get("/", protect, getBookings);

// ❌ Cancel Booking
router.delete("/:id", protect, cancelBooking);

module.exports = router;

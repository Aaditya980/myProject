const Booking = require("../models/booking");
const User = require("../models/user");

// ✅ CREATE BOOKING
const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      user: req.user._id,
      service: req.body.service,
      price: req.body.price,
      date: req.body.date,
      location: req.body.location
    });

    // save booking id in user
    await User.findByIdAndUpdate(req.user._id, {
      $push: { bookings: booking._id }
    });

    res.status(201).json({
      message: "Booking created successfully",
      booking
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ GET BOOKINGS
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// ❌ CANCEL BOOKING (IMPORTANT)
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // check owner
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await booking.deleteOne();

    // remove booking from user
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { bookings: req.params.id }
    });

    res.json({ message: "Booking cancelled successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  createBooking,
  getBookings,
  cancelBooking   // ✅ MUST be exported
};

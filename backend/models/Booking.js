const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  fullName: String,
  email: String,
  phone: String,
  eventType: String,
  serviceName: String,
  eventDate: String,
  price: String,
  location: String
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "user" },
  otp: String,


  bookings: [{ type: mongoose.Schema.Types.ObjectId, ref: "Booking" }]

});

module.exports = mongoose.model("User", userSchema);

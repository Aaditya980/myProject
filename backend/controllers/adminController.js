const nodemailer = require("nodemailer");
const admin = require("../models/admin");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ---------------------- ADMIN LOGIN ----------------------

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingAdmin = await admin.findOne({ email });
        if (!existingAdmin) {
            return res.status(404).json({ message: "Admin not found" });
        }
        const isMatch = await bcrypt.compare(password, existingAdmin.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect password" });
        }
        const token = jwt.sign({ id: existingAdmin._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });
        res.json({
            message: "Admin Login Successful",
            token,
            admin: { name: existingAdmin.name, email: existingAdmin.email },
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
};

/* const fetchBookings = async (req, res) => {
    try {
        // Assuming you have a Booking model to fetch bookings
        const bookings = await Booking.find().populate("user").populate("service");
        res.json(bookings);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }   
};

 */

// Exporting the adminLogin function
module.exports = {
    adminLogin,fetchBookings
};



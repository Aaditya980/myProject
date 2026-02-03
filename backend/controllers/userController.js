const nodemailer = require("nodemailer");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ---------------------- REGISTER + SEND OTP ----------------------

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "Email already exists" });

        const otp = Math.floor(100000 + Math.random() * 900000);
        const hashedPassword = await bcrypt.hash(password, 10);

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: `EventBook <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Your OTP Verification Code",
            text: `Your OTP is: ${otp}`,
        });

        await User.create({
            name,
            email,
            password: hashedPassword,
            otp,
            verified: false,
        });

        res.json({ message: "OTP sent to your email. Please verify." });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
};

// ---------------------- VERIFY OTP ----------------------

const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user.otp == otp) {
            user.verified = true;
            user.otp = null;
            await user.save();
            return res.json({ message: "OTP verified successfully!" });
        }

        res.status(400).json({ message: "Invalid OTP" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
};

// ---------------------- LOGIN ----------------------

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

       /*  if (!user.verified) {
            return res.status(400).json({ message: "Please verify OTP before login." });
        }
 */
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Incorrect password" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });

        res.json({
            message: "Login Successful",
            token,
            user: { name: user.name, email: user.email },
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
};

// ---------------------- DUMMY OTP FUNCTIONS (IF NEEDED) ----------------------

const sendOTP = async (req, res) => {
    res.json({ message: "OTP Sent (Dummy API)" });
};

const verifyOTP = async (req, res) => {
    res.json({ message: "OTP Verified (Dummy API)" });
};

module.exports = { register, verifyOtp, login, sendOTP, verifyOTP };

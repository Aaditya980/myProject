const nodemailer = require("nodemailer");

async function sendEmail(to, subject, text) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,      // env variable se user
        pass: process.env.EMAIL_PASS       // env variable se password
      },
    });

    const mailOptions = {
      from: `Eventify <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
    };

    await transporter.sendMail(mailOptions);
    console.log("📩 Email sent successfully!");
    return true;

  } catch (error) {
    console.log("❌ Error sending email:", error);
    return false;
  }
}

module.exports = sendEmail;

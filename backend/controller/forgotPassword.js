const crypto = require("crypto");
const userModel = require("../models/userModel");
const sendEmail = require("../utils/sendEmail"); // your nodemailer helper

async function forgotPasswordController(req, res) {
  try {
    const { email } = req.body;

    if (!email) {
      return res.json({
        success: false,
        message: "Email is required",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "Email not registered",
      });
    }

    // create reset token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // expiry 15 minutes
    const resetTokenExpiry = Date.now() + 15 * 60 * 1000;

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = resetTokenExpiry;

    await user.save();

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    const message = `
      <h3>Password Reset</h3>
      <p>Click the link below to reset your password</p>
      <a href="${resetUrl}">${resetUrl}</a>
      <p>This link expires in 15 minutes</p>
    `;

    await sendEmail(user.email, "Password Reset", message);

    res.json({
      success: true,
      message: "Password reset link sent to email",
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

module.exports = forgotPasswordController
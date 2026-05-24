const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');
const jwt = require('jsonwebtoken');
const sendLoginEmail = require('../utils/sendLoginEmail');

async function userSignInController(req, res) {

  try {

    const { email, password } = req.body;
     const userEmail = req.body.email;

    if (!email) throw new Error("Please provide email");
    if (!password) throw new Error("Please provide password");

    const user = await userModel.findOne({ email });

    if (!user) {
      throw new Error("User not found with this email");
    }

    const checkPassword = await bcrypt.compare(password, user.password);

    if (!checkPassword) {
      throw new Error("Please provide correct password");
    }

    const allowedRoles = ["ADMIN", "SELLER", "USER", "DELIVERY"];

    if (!allowedRoles.includes(user.role)) {
      throw new Error("Invalid user role");
    }

    if (user.role === "SELLER" && user.isSellerApproved === false) {
      return res.status(403).json({
        message: "Seller account is pending admin approval",
        error: true,
        success: false
      });
    }

    let redirectRoute = "/";

    switch (user.role) {
      case "ADMIN":
        redirectRoute = "/admin-panel";
        break;

      case "SELLER":
        redirectRoute = "/seller-dashboard";
        break;

      case "DELIVERY":
        redirectRoute = "/delivery-dashboard";
        break;

      case "USER":
      default:
        redirectRoute = "/";
    }

    const tokenData = {
      _id: user._id,
      email: user.email,
      role: user.role
    };

    const token = jwt.sign(
      tokenData,
      process.env.TOKEN_SECRET_KEY,
      { expiresIn: "8h" }
    );

    const tokenOptions = {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    };

    // ================= EMAIL NOTIFICATION =================
    if (user.role === "USER") {
     
      await sendLoginEmail(userEmail, req);
     
    }

    res.cookie("token", token, tokenOptions).json({
      message: "Login successful",
      data: token,
      role: user.role,
      redirect: redirectRoute,
      error: false,
      success: true,
    });

  } catch (err) {

    res.status(400).json({
      message: err.message || "Something went wrong",
      error: true,
      success: false,
    });

  }
}

module.exports = userSignInController
const adminModel = require("../models/admin.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

//@ Route POST /api/admin/login
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await adminModel.findOne({ email }).select("+password");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Admin does not exists",
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, admin.password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = generateToken(admin._id);

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // 'none' required for cross-domain cookies
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      admin: { id: admin._id, name: admin.username, email: admin.email },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal Server error",
      error: err.message,
    });
  }
};
// @Route post /api/admin/logout
const adminLogout = (req, res) => {
  res.clearCookie("adminToken");
  res.json({ success: true, message: "Logged out" });
};

module.exports = { adminLogin, adminLogout };

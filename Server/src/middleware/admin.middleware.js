const jwt = require("jsonwebtoken");
const adminModel = require("../models/admin.model");

const protectAdmin = async (req, res, next) => {
  try {
    const token = req.cookies.adminToken;
    console.log(token)

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "You are not authorized as admin",
      });
    }

    const decoded = await jwt.verify(token, process.env.JWT_SECRET);

    const admin = await adminModel.findById(decoded.id);


    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token",
      });
    }

    req.admin = admin;
    next();
  } catch (err) {
    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

module.exports= {protectAdmin}

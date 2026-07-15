const userModel = require("../models/user.model");
const crypto = require("crypto");
const generateToken = require("../utils/generateToken");
const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/sendEmail");

// fucntion to send cookie to token
async function sendTokenToCookie(res, userId) {
  const token = generateToken(userId);

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // 'none' required for cross-domain cookies
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}
//@ Route POST /api/auth/register
const registerUser = async (req, res) => {
  console.log(req.body);
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");

    const user = await userModel.create({
      username,
      email,
      password,
      verificationToken: rawToken,
      verificationTokenExpires: Date.now() + 24 * 60 * 60 * 1000,
    });

    const verifyUrl = `${process.env.CLIENT_URL}/verify-email/${rawToken}`;

    await sendEmail({
      to: user.email,
      subject: "Please verify your email",
      html: `<p>Hi ${user.username},</p>
             <p>Click below to verify your account:</p>
             <a href="${verifyUrl}">${verifyUrl}</a>
             <p>This link expires in 24 hours.</p>`,
    });

    res.status(201).json({
      success: true,
      message: "Registerd. Please check your email to verify",
    });
    // NOTE: we do NOT log them in here anymore — no cookie set until verified.
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
//@Route Get /api/auth/verify-email/:token
const verifyEmail = async (req, res) => {
  const { token } = req.params;

  const user = await userModel
    .findOne({
      verificationToken: token,
      verificationTokenExpires: { $gt: Date.now() },
    })
    .select("+verificationToken +verificationTokenExpires");

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired verification link",
    });
  }

  ((user.isverified = true),
    //to delete the one time data from the database(to not store this in database)
    (user.verificationToken = undefined),
    (user.verificationTokenExpires = undefined));

  await user.save();
  sendTokenToCookie(res, user._id);

  res.json({ success: true, message: "Email verified successfully" });
};
//@ Route POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credntials",
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credntials",
      });
    }

    if (!user.isverified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email first",
      });
    }

    sendTokenToCookie(res, user._id);

    res.status(201).json({
      success: true,
      message: "Login Successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server error",
      error: err.message,
    });
  }
};
// @route  POST /api/auth/logout
const logoutUser = (req, res) => {
  res.clearCookie("token");
  res.json({ success: true, message: "Logged out" });
};
// @Route Post /api/auth/forgotPassword
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({
        success: true,
        message: "If the email is regsiterd, reset link has been sent",
      });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = rawToken;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;
    await user.save();

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${rawToken}`;

    await sendEmail({
      to: user.email,
      subject: "Reset your Pizza Delivery password",
      html: `<p>Click below to reset your password. This link expires in 15 minutes.</p>
             <a href="${resetUrl}">${resetUrl}</a>
             <p>If you didn't request this, ignore this email.</p>`,
    });

    res.json({
      success: true,
      message: "If the email is regsiterd, reset link has been sent",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      messgae: "Internal server error",
      error: err.message,
    });
  }
};
//@Route /api/auth/reset-password/:token
const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || password.length < 6) {
      return res.status(400).json({
        success: fasle,
        message: "password must be greater than 6 characters",
      });
    }
    const user = await userModel
      .findOne({
        resetPasswordToken: token,
        resetPasswordExpires: { $gt: Date.now() },
      })
      .select("+resetPasswordToken +resetPasswordExpires");

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset link",
      });
    }

    user.password = password; // it hashes automatically before saving
    ((user.resetPasswordExpires = undefined),
      (user.resetPasswordToken = undefined));
    await user.save();

    res.json({
      success: true,
      message: "Password reset successfully. Please log in.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      messgae: "Internal server error",
      error: err.message,
    });
  }
};
module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  verifyEmail,
  forgotPassword,
  resetPassword,
};

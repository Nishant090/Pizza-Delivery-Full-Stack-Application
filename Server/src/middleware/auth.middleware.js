const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const protect = async (req, res, next) => {
  try {

    const token=req.cookies.token

    if(!token){
        res.status(401).json({
            success:false,
            message:"Unauthorized"
        })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ success: false, message: 'User no longer exists' });
    }

    req.user = user; // attach user to request so later handlers can use it
    next();

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server error",
      error: err.message,
    });
  }
};

module.exports=protect

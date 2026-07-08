const jwt = require("jsonwebtoken");

const generateToken = (userID) => {
  return jwt.sign(
    {
      id: userID,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d", //token will expire in 1 day
    },
  );
};


module.exports = generateToken;
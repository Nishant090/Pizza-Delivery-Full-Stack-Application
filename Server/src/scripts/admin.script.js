require("dotenv").config();
const connectDB = require("../config/db");
const adminModel = require("../models/admin.model");

const adminSeed = async () => {
  await connectDB();

  const existingAdmin = await adminModel.findOne({
    email: "nishant@admin.com",
  });

  if (existingAdmin) {
    console.log("Admin already exists");
    return process.exit(0);
  }

  await adminModel.create({
    username: "Admin",
    email: "nishant@admin.com",
    password: "admin123",
  });

  console.log("Admin created sucessfully");
  process.exit(0);
};

adminSeed();

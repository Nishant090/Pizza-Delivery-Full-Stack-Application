const express = require("express");
const protect = require("../middleware/auth.middleware");
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/order.controller");
const protectAdmin = require("../middleware/admin.middleware");

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/my-orders", protect, getMyOrders); // user
router.get("/admin/all", protectAdmin, getAllOrders); // admin
router.patch("/admin/:id/status", protectAdmin, updateOrderStatus); // admin

module.exports = router;

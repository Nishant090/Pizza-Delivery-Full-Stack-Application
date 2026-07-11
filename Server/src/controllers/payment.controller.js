const crypto = require("crypto");
const razorpayInstance = require("../config/razorPay");
const orderModel = require("../models/order.model");

const razorCreateOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      res.status(400).json({
        status: false,
        message: "Invalid Amount",
      });
    }

    const razorPayOrder = await razorpayInstance.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    res.status(401).json({
      status: true,
      message: "Order created sucessfully",
      order: razorPayOrder,
    });
  } catch (err) {
    res.status(500).json({
      status: false,
      message: "Internal Server error",
      error: err.message,
    });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderId,
    } = req.body; //its come from the razor pay after payment

    // Recompute the expected signature ourselves, using our SECRET key
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({
        status: false,
        message: "Payment verification failed",
      });
    }
    const order = await orderModel.findByIdAndUpdate(
      orderId,
      {
        "payment.razorpayOrderId": razorpay_order_id,
        "payment.razorpayPaymentId": razorpay_payment_id,
        "payment.status": "paid",
      },
      { new: true }, // return the UPDATED document, not the pre-update one
    );

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({
      status: false,
      message: "Internal Server error",
      error: err.message,
    });
  }
};


module.exports={razorCreateOrder,verifyPayment}
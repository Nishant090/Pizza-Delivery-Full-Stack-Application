const mongoose = require("mongoose");

const pizzaItemSchema = new mongoose.Schema(
  {
    base: {
      name: { type: String, required: true },
      price: { type: Number, required: true },
    },
    sauce: {
      name: { type: String, required: true },
      price: { type: Number, required: true },
    },
    cheese: {
      name: { type: String, required: true },
      price: { type: Number, required: true },
    },
    vegetable: [
      {
        name: { type: String, required: true },
        price: { type: Number, required: true },
      },
    ],
    quantity: {
      type: Number,
      required: true,
      default: 1,
      min: 1,
    },
    itemTotal: {
      type: Number, // (base+sauce+cheese+sum(veggies)) * quantity, calculated at order time
      required: true,
    },
  },
  { _id: false }, // no need for a separate _id per pizza item within the order
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: {
      type: [pizzaItemSchema],
      required: true,
      validate: (v) => Array.isArray(v) && v.length > 0,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["Order Received", "In Kitchen", "Sent To Delivery"],
      default: "Order Received",
    },
    payment: {
      razorpayOrderId: { type: String },
      razorpayPaymentId: { type: String },
      status: {
        type: String,
        enum: ["pending", "paid", "failed"],
        default: "pending",
      },
    },
  },
  {
    timestamps: true,
  },
);

const orderModel = mongoose.model("Order", orderSchema);

module.exports = orderModel;

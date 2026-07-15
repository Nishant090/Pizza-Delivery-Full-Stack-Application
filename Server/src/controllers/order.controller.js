const mongoose = require("mongoose");
const orderModel = require("../models/order.model");
const pizzaOptionModel = require("../models/pizzaOption.model");
const inventoryModel = require("../models/inventory.model");

const decrementInverntoryItems = async (optionsIds, quantity, session) => {
  for (const optionId of optionsIds) {
    const update = await inventoryModel.findOneAndUpdate(
      { PizzaOption: optionId, stock: { $gte: quantity } }, //checking condition if quantity is greater tha stock
      { $inc: { stock: -quantity } }, //decrease the stock by the quantity
      { new: true, session },
    );

    if (!update) {
      const option = await pizzaOptionModel.findById(optionId).session(session);
      throw new Error(
        `Insufficient stock for ${option ? option.name : "an item"}`,
      );
    }
  }
};

const createOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { items } = req.body;


    if (!items || items.length === 0) {
      throw new Error("cart is empty");
    }

    const orderItems = [];
    let totalAmount = 0;

    for (const cartItem of items) {
      const {
        baseId,
        cheeseId,
        sauceId,
        vegetableIds = [],
        quantity = 1,
      } = cartItem;

      // fetch name and price of the follwoing
      const base = await pizzaOptionModel.findById(baseId).session(session);
      const cheese = await pizzaOptionModel.findById(cheeseId).session(session);
      const sauce = await pizzaOptionModel.findById(sauceId).session(session);
      const vegetable = await pizzaOptionModel
        .find({ _id: { $in: vegetableIds } })
        .session(session);
        console.log(vegetable)

      if (!base || !cheese || !sauce) {
        throw new Error("One or more selected pizza options no longer exist");
      }

      const vegetablesPrice = vegetable.reduce((sum, v) => sum + v.price, 0);

      const singlePizzaPrice =
        base.price + cheese.price + sauce.price + vegetablesPrice;

      const itemTotal = singlePizzaPrice * quantity;
      console.log(itemTotal)

      orderItems.push({
        base: { name: base.name, price: base.price },
        sauce: { name: sauce.name, price: sauce.price },
        cheese: { name: cheese.name, price: cheese.price },
        vegetable: vegetable.map((v) => ({ name: v.name, price: v.price })),
        quantity,
        itemTotal,
      });

      totalAmount += itemTotal;
      console.log(orderItems)

      //decrementing stock
      const allOptionsId = [baseId, cheeseId, sauceId, ...vegetableIds];
      await decrementInverntoryItems(allOptionsId, quantity, session);
    }
    

    const order = await orderModel.create(
      [
        {
          user: req.user._id,
          items: orderItems,
          totalAmount,
          status: "Order Received",
        },
      ],
      { session },
    );

    await session.commitTransaction();
    session.endSession();
    

    res.status(201).json({ success: true, data: order[0] });
  } catch (err) {
    console.log(err);
    await session.abortTransaction();
    session.endSession();
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

//admin get all order
const getAllOrders = async (req, res) => {
  try {
    const orders = await orderModel
      .find()
      .populate("user", "username email")
      .sort({ createdAt: -1 });

    res.json({ success: true, data: orders });
  } catch (err) {
    res.status(500).json({
      status: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

//admin update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // the NEW status admin wants to set

    const validStatuses = ["Order Received", "In Kitchen", "Sent To Delivery"];
    if (!validStatuses.includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid status value" });
    }

    const order = await orderModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }, // return the document AFTER the update, so the response shows the new status
    );

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    // req.user._id comes from the `protect` middleware
    const orders = await orderModel.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json({ success: true, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createOrder,getAllOrders,updateOrderStatus,getMyOrders };

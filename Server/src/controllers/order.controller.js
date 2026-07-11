const mongoose = require("mongoose");
const orderModel = require("../models/order.model");
const pizzaOptionModel = require("../models/pizzaOption.model");
const inventoryModel = require("../models/inventory.model");

const decrementInverntoryItems = async (optionsIds, quantity, session) => {
  for (const optionId of optionsIds) {
    const update = await inventoryModel.findOneAndUpdate(
      { pizzaOption: optionId, stock: { $gte: quantity } }, //checking condition if quantity is greater tha stock
      { $inc: { stock: -quantity } }, //decrease the stock by the quantity
      { new: true, session },
    );

    if (!update) {
      const option = await pizzaOptionModel.findById(optionId).session(session);
      throw new error(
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

      if (!base || !cheese || !sauce) {
        throw new Error("One or more selected pizza options no longer exist");
      }

      const vegetablesPrice = vegetable.reduce((sum, v) => sum + v.price, 0);

      const singlePizzaPrice =
        base.price + cheese.price + sauce.price + vegetablesPrice;

      const itemTotal = singlePizzaPrice * quantity;

      orderItems.push({
        base: { name: base.name, price: base.price },
        sauce: { name: sauce.name, price: sauce.price },
        cheese: { name: cheese.name, price: cheese.price },
        vegetable: vegetable.map((v) => ({ name: v.name, price: v.price })),
        quantity,
        itemTotal,
      });

      totalAmount += itemTotal;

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
    await session.abortTransaction();
    session.endSession();
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

module.exports = { createOrder };

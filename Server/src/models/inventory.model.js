const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema(
  {
    PizzaOption: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PizzaOption',
      required: true,
      unique: true,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0, // stocks can't be negative
    },
    lowStockThreshold: {
      type: Number,
      required: true,
      default: 20, // configurable per item, per the spec ("< 20 units")
    },
  },
  { timestamps: true },
);


const inventoryModel = mongoose.model("Inventory", inventorySchema)


module.exports=inventoryModel
const inventoryModel = require("../models/inventory.model");


// @GEt  /api/inventory
const getInventory = async (req, res) => {
  try {
    const inventory = await inventoryModel.find().populate("PizzaOption");
    res.status(200).json({
      success: true,
      message: "Inventory fetched successfully",
      data: inventory,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @Patch  /api/inventory/:id
const updateInventory = async (req, res) => {
  try {
    const { id } = req.params;
    const { stock, lowStockThreshold } = req.body;

    const inventory = await inventoryModel.findById(id);

    if (!inventory) {
      return res.status(404).json({
        success: false,
        message: "Inventory not found",
      });
    }

    if (stock !== undefined) inventory.stock = stock;
    if (lowStockThreshold !== undefined)
      inventory.lowStockThreshold = lowStockThreshold;

    await inventory.save();

    res.status(200).json({
      success: true,
      message: "Inventory updated successfully",
      data: inventory,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getInventory ,updateInventory};

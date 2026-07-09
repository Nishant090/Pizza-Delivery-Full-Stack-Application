const pizzaOptionModel = require("../models/pizzaOption.model");

// @GET /
const getPizzaOptions = async (req, res) => {
  try {
    const options = await pizzaOptionModel.find({ isActive: true });
    console.log(options);

    // Create an empty object that will store the grouped options.
    const grouped = {};

    for (const opt of options) {
      // If this category doesn't exist in the object yet,
      // create an empty array for it.
      // Example:
      // grouped["cheese"] = []
      if (!grouped[opt.category]) {
        grouped[opt.category] = [];
      }

      // Add the current option to its category array.
      // Example:
      // grouped["cheese"].push(opt)
      grouped[opt.category].push(opt);
    }

    res.json({
      success: true,
      options: grouped,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

module.exports = { getPizzaOptions };

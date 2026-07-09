const pizzaOptionModel = require("../models/pizzaOption.model");

const getPizzaOptions = async (req, res) => {
  try {
    
    const options = await pizzaOptionModel.find({ isActive: true });
    console.log(options)
     

    const grouped = {};

    for (const opt of options) {
      if (!grouped[opt.category]) {
        grouped[opt.category] = [];
      }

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

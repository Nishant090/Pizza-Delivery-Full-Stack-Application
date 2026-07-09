require('dotenv').config()
const connectDB = require("../config/db");
const pizzaOptionModel = require("../models/pizzaOption.model");
const inventoryModel = require("../models/inventory.model");

const options = [
  // bases
  { category: "base", name: "Classic Hand-Tossed", price: 0 },
  { category: "base", name: "Thin Crust", price: 0 },
  { category: "base", name: "Cheese Burst", price: 60 },
  { category: "base", name: "Whole Wheat", price: 20 },
  { category: "base", name: "Gluten-Free", price: 80 },
  // sauces
  { category: "sauce", name: "Classic Tomato", price: 0 },
  { category: "sauce", name: "Pesto", price: 30 },
  { category: "sauce", name: "BBQ", price: 30 },
  { category: "sauce", name: "Alfredo (White)", price: 40 },
  { category: "sauce", name: "Spicy Arrabbiata", price: 30 },
  // cheese
  { category: "cheese", name: "Mozzarella", price: 0 },
  { category: "cheese", name: "Cheddar", price: 30 },
  { category: "cheese", name: "Vegan Cheese", price: 50 },
  // vegetables
  { category: "vegetable", name: "Onion", price: 10 },
  { category: "vegetable", name: "Capsicum", price: 10 },
  { category: "vegetable", name: "Mushroom", price: 20 },
  { category: "vegetable", name: "Corn", price: 10 },
  { category: "vegetable", name: "Jalapeno", price: 15 },
  { category: "vegetable", name: "Olives", price: 20 },
];

const seed = async () => {
  await connectDB();
  //idempotent
  await pizzaOptionModel.deleteMany({});
  await inventoryModel.deleteMany({});

  const createdOptions = await pizzaOptionModel.insertMany(options);

  const inventoryOptions = createdOptions.map((opt) => ({
    PizzaOption: opt._id,
    stock: 100,
    lowStockThreshold:20,
  }));

  await inventoryModel.insertMany(inventoryOptions);

  console.log(`Seeded ${createdOptions.length} pizza options with inventory.`);
  process.exit(0);
};

seed();

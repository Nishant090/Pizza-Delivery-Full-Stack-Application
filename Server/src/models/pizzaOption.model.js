const mongoose = require("mongoose");

const pizzaOptionSchema = new mongoose.Schema(
  {
    category: {
        type:String,
        enum:["base","sauce","cheese","vegetable"],
        required:true
    },
    name: {
        type:String,
        required:true,
        trim:true
    },
    price: {
        type:Number,
        required:true,
        default:0
    },
    isActive: {
        type:Boolean,
        default:true
    },
  },
  { timestamps: true },
);


const pizzaOptionModel= mongoose.model("PizzaOption",pizzaOptionSchema)


module.exports=pizzaOptionModel

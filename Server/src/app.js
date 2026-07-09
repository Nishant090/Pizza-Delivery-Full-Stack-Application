const express = require("express");
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes= require('./routes/auth.routes')
const adminRoutes=require('./routes/admin.routes')
const pizzaOptionRoutes=require('./routes/pizzaOptions.routes')

const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());

//Auth Routes
app.use('/api/auth', authRoutes)
//Admin Routes
app.use('/api/admin',adminRoutes)
//Pizza routes
app.use('/api/pizza-options',pizzaOptionRoutes)




module.exports = app;

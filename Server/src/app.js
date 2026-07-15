const express = require("express")
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes= require('./routes/auth.routes')
const adminRoutes=require('./routes/admin.routes')
const pizzaOptionRoutes=require('./routes/pizzaOptions.routes')
const inventoryRoutes=require('./routes/inventory.routes')
const orderRoutes= require('./routes/order.routes')
const paymentRoutes = require('./routes/payment.routes')

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  process.env.CLIENT_URL,
];
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Pizza server is running' });
  });

//Auth Routes
app.use('/api/auth', authRoutes)
//Admin Routes
app.use('/api/admin/auth',adminRoutes)
//Pizza routes
app.use('/api/pizza-options',pizzaOptionRoutes)
//Inventory routes
app.use('/api/inventory',inventoryRoutes)
//order routes
app.use('/api/orders',orderRoutes)
//payment routes
app.use('/api/payment',paymentRoutes)




module.exports = app;

const express = require('express')
const protect =require ('../middleware/auth.middleware')
const { razorCreateOrder, verifyPayment } = require('../controllers/payment.controller')

const router= express.Router()

router.post('/create-order',protect,razorCreateOrder)


router.post('/verify',protect,verifyPayment)



module.exports=router


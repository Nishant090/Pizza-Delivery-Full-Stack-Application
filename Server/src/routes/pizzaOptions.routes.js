const express= require ('express')
const { getPizzaOptions } = require('../controllers/pizzaOptions.controller')


const router=express.Router()

router.get('/',getPizzaOptions)


module.exports=router
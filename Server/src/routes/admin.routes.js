const express = require('express')
const { adminLogin, adminLogout } = require('../controllers/admin.controller')
const protectAdmin  = require('../middleware/admin.middleware')

const router=express.Router()

router.post('/login',adminLogin)
router.post('/logout',adminLogout)



module.exports=router
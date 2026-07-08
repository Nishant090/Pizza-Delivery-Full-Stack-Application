const express=require('express')
const { registerUser,loginUser, logoutUser } = require('../controllers/auth.controller')
const protect=require('../middleware/auth.middleware')
const router=express.Router()


//Routes
router.post("/register",registerUser)
router.post("/login",loginUser)
router.post('/logout',logoutUser)

router.get('/me', protect, (req, res) => {
  res.json({ success: true, user: req.user });
});



module.exports=router
const express = require('express')
const { protectAdmin } = require('../middleware/admin.middleware');
const { getInventory,updateInventory } = require('../controllers/inventory.controller');
const router =express.Router()


router.get('/',protectAdmin,getInventory)
router.patch('/:id',protectAdmin,updateInventory)

module.exports = router;
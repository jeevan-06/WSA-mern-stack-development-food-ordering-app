const express = require('express');
const router = express.Router();
const { addMenuItem, getMenu, getAllMenuItems } = require('../controllers/menuController');
const { protect, roleCheck } = require('../middleware/authMiddleware');

router.post('/:restaurantId', protect, roleCheck('restaurant-owner', 'admin'), addMenuItem);
router.get('/', getAllMenuItems);
router.get('/:restaurantId', getMenu);

module.exports = router;

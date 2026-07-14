const express = require('express');
const router = express.Router();
const { createRestaurant, getMyRestaurant, getRestaurants } = require('../controllers/restaurantController');
const { protect, roleCheck } = require('../middleware/authMiddleware');

router.post('/', protect, roleCheck('restaurant-owner', 'admin'), createRestaurant);
router.get('/me', protect, roleCheck('restaurant-owner', 'admin'), getMyRestaurant);
router.get('/', getRestaurants);

module.exports = router;

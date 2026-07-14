const Restaurant = require('../models/Restaurant');

// @desc    Create a new restaurant
// @route   POST /api/restaurants
// @access  Private (restaurant-owner)
exports.createRestaurant = async (req, res) => {
  try {
    const { name, location, cuisine } = req.body;

    // Check if user already has a restaurant
    const existing = await Restaurant.findOne({ owner: req.user._id });
    if (existing) {
      return res.status(400).json({ message: 'You already have a restaurant profile' });
    }

    const restaurant = await Restaurant.create({
      name,
      location,
      cuisine,
      owner: req.user._id
    });

    res.status(201).json({ success: true, restaurant });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get owner's restaurant
// @route   GET /api/restaurants/me
// @access  Private (restaurant-owner)
exports.getMyRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ owner: req.user._id });
    
    if (!restaurant) {
      return res.status(404).json({ message: 'No restaurant found for this user' });
    }

    res.status(200).json({ success: true, restaurant });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all restaurants
// @route   GET /api/restaurants
// @access  Public
exports.getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({});
    res.status(200).json({ success: true, restaurants });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

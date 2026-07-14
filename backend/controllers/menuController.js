const MenuItem = require('../models/MenuItem');
const Restaurant = require('../models/Restaurant');

// @desc    Add a menu item to a restaurant
// @route   POST /api/menu/:restaurantId
// @access  Private (restaurant-owner)
exports.addMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, imageUrl, isAvailable } = req.body;
    const { restaurantId } = req.params;

    // Verify restaurant exists and belongs to the current user
    const restaurant = await Restaurant.findById(restaurantId);
    
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    if (restaurant.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to add items to this restaurant' });
    }

    const menuItem = await MenuItem.create({
      name,
      description,
      price,
      category,
      imageUrl,
      isAvailable,
      restaurant: restaurantId
    });

    res.status(201).json({ success: true, menuItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get menu items for a restaurant
// @route   GET /api/menu/:restaurantId
// @access  Public
exports.getMenu = async (req, res) => {
  try {
    const menuItems = await MenuItem.find({ restaurant: req.params.restaurantId });
    res.status(200).json({ success: true, menuItems });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get ALL menu items globally
// @route   GET /api/menu
// @access  Public
exports.getAllMenuItems = async (req, res) => {
  try {
    // Optionally populate restaurant info if we want to display restaurant name on the menu card
    const menuItems = await MenuItem.find({ isAvailable: true }).populate('restaurant', 'name location');
    res.status(200).json({ success: true, menuItems });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

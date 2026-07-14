const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Restaurant = require('./models/Restaurant');
const MenuItem = require('./models/MenuItem');

const MOCK_FOOD_ITEMS = [
  // Rice & Biryani Varieties
  { name: 'Chicken Biryani', description: 'Aromatic basmati rice cooked with tender chicken pieces and authentic spices.', price: 12.99, category: 'Rice & Biryani', imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2000&auto=format&fit=crop' },
  { name: 'Mutton Biryani', description: 'Rich, flavorful biryani with succulent mutton pieces.', price: 15.99, category: 'Rice & Biryani', imageUrl: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=2000&auto=format&fit=crop' },
  { name: 'Veg Biryani', description: 'Mixed vegetables cooked with fragrant basmati rice.', price: 10.99, category: 'Rice & Biryani', imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2000&auto=format&fit=crop' },
  { name: 'Curd Rice', description: 'Comforting yogurt mixed with rice, tempered with spices.', price: 7.99, category: 'Rice & Biryani', imageUrl: 'https://images.unsplash.com/photo-1606755456206-b25206c524ea?q=80&w=2000&auto=format&fit=crop' },
  { name: 'Tamarind Rice (Puliyodarai)', description: 'Tangy and spicy tamarind rice infused with peanuts.', price: 8.99, category: 'Rice & Biryani', imageUrl: 'https://images.unsplash.com/photo-1626307436287-c3319069d587?q=80&w=2000&auto=format&fit=crop' },
  
  // Tiffin / Breakfast Specials
  { name: 'Idli with Sambar & Chutney', description: 'Soft, fluffy steamed rice cakes served with lentil stew.', price: 6.99, category: 'Tiffin', imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?q=80&w=2000&auto=format&fit=crop' },
  { name: 'Dosa (Plain/Masala)', description: 'Crispy fermented crepe made from rice batter, filled with spiced potato.', price: 8.50, category: 'Tiffin', imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop' },
  
  // Curries
  { name: 'Chettinad Chicken Curry', description: 'Fiery chicken curry from the Chettinad region.', price: 13.99, category: 'Curries', imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=2000&auto=format&fit=crop' },
  { name: 'Sambar', description: 'Classic South Indian lentil stew with vegetables.', price: 5.99, category: 'Curries', imageUrl: 'https://images.unsplash.com/photo-1546833998-314224b45550?q=80&w=2000&auto=format&fit=crop' },
  
  // Snacks
  { name: 'Medu Vada', description: 'Crispy on the outside, soft on the inside lentil donuts.', price: 4.99, category: 'Snacks', imageUrl: 'https://images.unsplash.com/photo-1605556218167-73b30fc8d132?q=80&w=2000&auto=format&fit=crop' },
  
  // Desserts
  { name: 'Payasam', description: 'Traditional South Indian sweet pudding.', price: 4.50, category: 'Desserts', imageUrl: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=2000&auto=format&fit=crop' }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding...');

    // 1. Create a dummy Restaurant Owner
    let owner = await User.findOne({ email: 'owner@flavor.com' });
    if (!owner) {
      owner = await User.create({
        name: 'Master Chef',
        email: 'owner@flavor.com',
        password: 'password123',
        role: 'restaurant-owner'
      });
      console.log('Dummy owner created.');
    }

    // 2. Create a dummy Restaurant
    let restaurant = await Restaurant.findOne({ owner: owner._id });
    if (!restaurant) {
      restaurant = await Restaurant.create({
        name: 'FlavorDash Flagship',
        location: 'Chennai',
        cuisine: 'South Indian',
        owner: owner._id
      });
      console.log('Dummy restaurant created.');
    }

    // 3. Clear existing menu items for this restaurant just in case
    await MenuItem.deleteMany({ restaurant: restaurant._id });

    // 4. Seed the menu items
    const itemsToInsert = MOCK_FOOD_ITEMS.map(item => ({
      ...item,
      restaurant: restaurant._id,
      isAvailable: true
    }));

    await MenuItem.insertMany(itemsToInsert);
    console.log(`Successfully seeded ${itemsToInsert.length} menu items!`);

    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedDatabase();

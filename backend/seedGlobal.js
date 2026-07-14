const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Restaurant = require('./models/Restaurant');
const MenuItem = require('./models/MenuItem');

const GLOBAL_FOOD_ITEMS = [
  // Chinese
  { name: 'Kung Pao Chicken', description: 'Spicy, stir-fried Chinese dish made with cubes of chicken, peanuts, vegetables, and chili peppers.', price: 14.99, category: 'Chinese', imageUrl: '/images/kung-pao-chicken.jpg' },
  { name: 'Dim Sum Platter', description: 'Assortment of bite-sized steamed and fried dumplings filled with meat and vegetables.', price: 16.50, category: 'Chinese', imageUrl: '/images/dim-sum.jpg' },
  { name: 'Peking Duck', description: 'Famous Beijing dish featuring thin, crisp skin and tender meat served with pancakes and hoisin sauce.', price: 28.00, category: 'Chinese', imageUrl: '/images/peking-duck.jpg' },

  // Indian
  { name: 'Palak Paneer', description: 'Classic North Indian curry made with fresh spinach puree and soft paneer cheese cubes.', price: 11.99, category: 'Indian', imageUrl: '/images/palak-paneer.jpg' },
  { name: 'Butter Chicken', description: 'Tender chicken simmered in a rich, creamy, and mildly spiced tomato gravy.', price: 15.99, category: 'Indian', imageUrl: '/images/butter-chicken.jpg' },
  { name: 'Tandoori Chicken', description: 'Juicy chicken legs marinated in yogurt and spices, roasted in a traditional clay oven.', price: 13.99, category: 'Indian', imageUrl: '/images/tandoori-chicken.jpg' },

  // French
  { name: 'Coq au Vin', description: 'Classic French chicken braised with wine, mushrooms, and garlic.', price: 22.50, category: 'French', imageUrl: '/images/coq-au-vin.jpg' },
  { name: 'Beef Bourguignon', description: 'Slow-simmered beef stew in red wine, flavored with carrots, onions, and bouquet garni.', price: 24.99, category: 'French', imageUrl: '/images/beef-bourguignon.jpg' },
  { name: 'Ratatouille', description: 'Traditional French Provencal stewed vegetable dish, elegantly layered and baked.', price: 18.00, category: 'French', imageUrl: '/images/ratatouille.jpg' },

  // Russian
  { name: 'Beef Stroganoff', description: 'Sautéed pieces of beef served in a smetana (sour cream) sauce over noodles.', price: 19.99, category: 'Russian', imageUrl: '/images/beef-stroganoff.jpg' },
  { name: 'Pelmeni', description: 'Traditional Russian meat dumplings served with a dollop of sour cream and fresh dill.', price: 14.50, category: 'Russian', imageUrl: '/images/pelmeni.jpg' },

  // Japanese
  { name: 'Sushi Platter', description: 'A chef-curated selection of fresh Nigiri and Maki rolls.', price: 26.00, category: 'Japanese', imageUrl: '/images/sushi-platter.jpg' },
  { name: 'Tonkotsu Ramen', description: 'Rich pork broth noodle soup topped with chashu pork, soft boiled egg, and scallions.', price: 15.99, category: 'Japanese', imageUrl: '/images/ramen.jpg' },

  // American
  { name: 'Classic Cheeseburger', description: 'Juicy beef patty topped with melted cheddar, crisp lettuce, tomato, and house sauce on a brioche bun.', price: 12.99, category: 'American', imageUrl: '/images/classic-cheeseburger.jpg' },
  { name: 'BBQ Pork Ribs', description: 'Slow-cooked, fall-off-the-bone ribs smothered in a tangy and sweet barbecue sauce.', price: 21.99, category: 'American', imageUrl: '/images/bbq-pork-ribs.jpg' }
];

const seedGlobalDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Global Seeding...');

    // Find the dummy Restaurant
    const restaurant = await Restaurant.findOne({ name: 'FlavorDash Flagship' });
    if (!restaurant) {
      console.error('Restaurant not found. Please run seed.js first.');
      process.exit(1);
    }

    // Seed the new global menu items
    const itemsToInsert = GLOBAL_FOOD_ITEMS.map(item => ({
      ...item,
      restaurant: restaurant._id,
      isAvailable: true
    }));

    await MenuItem.insertMany(itemsToInsert);
    console.log(`Successfully added ${itemsToInsert.length} global menu items!`);

    process.exit();
  } catch (error) {
    console.error('Error seeding global data:', error);
    process.exit(1);
  }
};

seedGlobalDatabase();

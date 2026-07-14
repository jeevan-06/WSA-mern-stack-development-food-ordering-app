const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true }, // Can be expanded to GeoJSON if needed
  cuisine: [{ type: String }],
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bannerImage: { type: String },
  logoImage: { type: String },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  isOpen: { type: Boolean, default: true },
  deliveryTimeRange: { type: String, default: "30-45 min" }, // e.g., '30-45 min'
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', restaurantSchema);

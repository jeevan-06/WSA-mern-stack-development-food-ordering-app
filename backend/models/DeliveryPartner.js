const mongoose = require('mongoose');

const deliveryPartnerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Links to User schema with role 'delivery-partner'
  vehicleType: { type: String },
  vehicleNumber: { type: String },
  licenseNumber: { type: String },
  currentLocation: {
    lat: { type: Number },
    lng: { type: Number }
  },
  isAvailable: { type: Boolean, default: false },
  activeOrder: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' }
}, { timestamps: true });

module.exports = mongoose.model('DeliveryPartner', deliveryPartnerSchema);

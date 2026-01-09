const mongoose = require('mongoose');

const serviceSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  duration: { type: Number }, // in minutes
  category: { type: String, required: true },
  locations: [{ type: String }], // List of cities/areas
  isActive: { type: Boolean, default: true },
  inclusions: [{ type: String }],
  exclusions: [{ type: String }],
  warranty: { type: String },
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' }, // Creator (Admin)
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);

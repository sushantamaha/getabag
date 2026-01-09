const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  service: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Service' },
  staff: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'], 
    default: 'pending' 
  },
  address: { type: String, required: true },
  city: { type: String, required: true },
  totalPrice: { type: Number, required: true },
  notes: { type: String },
  rating: { type: Number },
  review: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);

const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: {
    type: String,
    required: true,
    enum: ['food', 'clothing', 'electronics', 'furniture', 'books', 'medical', 'education', 'toys', 'tools', 'other'],
  },
  type: {
    type: String,
    required: true,
    enum: ['donate', 'lend', 'exchange', 'service', 'skill'],
  },
  condition: {
    type: String,
    enum: ['new', 'like_new', 'good', 'fair', 'poor'],
    default: 'good',
  },
  images: [{ type: String }],
  quantity: { type: Number, default: 1 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] },
    address: { type: String },
  },
  status: {
    type: String,
    enum: ['available', 'reserved', 'donated', 'borrowed', 'returned', 'expired'],
    default: 'available',
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'low',
  },
  tags: [{ type: String }],
  expiryDate: { type: Date },
  pickupDetails: {
    availableFrom: { type: Date },
    availableTo: { type: Date },
    instructions: { type: String },
  },
  carbonSaved: { type: Number, default: 0 },
  sdgContribution: [{ type: Number }],
  views: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },
  isFlagged: { type: Boolean, default: false },
}, { timestamps: true });

resourceSchema.index({ location: '2dsphere' });
resourceSchema.index({ category: 1, status: 1 });
resourceSchema.index({ '$**': 'text' });

module.exports = mongoose.model('Resource', resourceSchema);

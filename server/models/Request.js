const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: {
    type: String,
    required: true,
    enum: ['food', 'clothing', 'electronics', 'furniture', 'books', 'medical', 'education', 'toys', 'tools', 'other'],
  },
  requester: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  quantity: { type: Number, default: 1 },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium',
  },
  status: {
    type: String,
    enum: ['open', 'matched', 'fulfilled', 'cancelled', 'expired'],
    default: 'open',
  },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] },
    address: { type: String },
  },
  matchedResource: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource' },
  matchedDonor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  matchScore: { type: Number, default: 0 },
  familySize: { type: Number, default: 1 },
  monthlyIncome: { type: Number },
  needVerified: { type: Boolean, default: false },
  isDuplicate: { type: Boolean, default: false },
  duplicateOf: { type: mongoose.Schema.Types.ObjectId, ref: 'Request' },
  notes: { type: String },
  fulfilledAt: { type: Date },
}, { timestamps: true });

requestSchema.index({ location: '2dsphere' });
requestSchema.index({ category: 1, status: 1, urgency: 1 });

module.exports = mongoose.model('Request', requestSchema);

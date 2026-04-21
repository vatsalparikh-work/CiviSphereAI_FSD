const mongoose = require('mongoose');

const disasterEventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: {
    type: String,
    required: true,
    enum: ['flood', 'fire', 'earthquake', 'food_shortage', 'medical_emergency', 'education_crisis', 'pandemic', 'other'],
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium',
  },
  status: {
    type: String,
    enum: ['declared', 'active', 'responding', 'recovering', 'resolved'],
    default: 'declared',
  },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] },
    address: { type: String },
    affectedRadius: { type: Number, default: 5 },
  },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  affectedPeople: { type: Number, default: 0 },
  resourcesNeeded: [{
    category: String,
    quantity: Number,
    urgency: { type: String, enum: ['low', 'medium', 'high', 'critical'] },
    fulfilled: { type: Number, default: 0 },
  }],
  volunteersAssigned: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  ngosInvolved: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  updates: [{
    message: String,
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    timestamp: { type: Date, default: Date.now },
  }],
  images: [{ type: String }],
  resolvedAt: { type: Date },
}, { timestamps: true });

disasterEventSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('DisasterEvent', disasterEventSchema);
